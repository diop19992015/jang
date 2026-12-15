"use client";

import { useEffect, useRef } from "react";

import { useAccount } from "@/components/providers/account-provider";

/** Intervalle du signal ; la page de suivi compte les élèves vus depuis 3 min. */
export const PRESENCE_INTERVALLE_MS = 90_000;

/**
 * Signale au serveur que l'élève a l'appli ouverte, pour le compteur
 * « connectés maintenant » de /admin/suivi. Rien n'est envoyé quand l'onglet
 * est caché : un onglet oublié ne compte pas comme un élève actif.
 */
export function PresencePing() {
  const { etat } = useAccount();
  const plan = useRef(etat.plan);
  useEffect(() => {
    plan.current = etat.plan;
  }, [etat.plan]);

  useEffect(() => {
    if (etat.chargement) return;
    let dernier = 0;

    const signaler = () => {
      if (document.visibilityState !== "visible") return;
      // Un retour sur l'onglet juste après un signal n'en renvoie pas un autre.
      if (Date.now() - dernier < PRESENCE_INTERVALLE_MS / 3) return;
      dernier = Date.now();
      fetch("/api/presence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: plan.current }),
        keepalive: true,
        cache: "no-store",
      }).catch(() => undefined);
    };

    signaler();
    const minuterie = window.setInterval(signaler, PRESENCE_INTERVALLE_MS);
    document.addEventListener("visibilitychange", signaler);
    return () => {
      window.clearInterval(minuterie);
      document.removeEventListener("visibilitychange", signaler);
    };
  }, [etat.chargement]);

  return null;
}
