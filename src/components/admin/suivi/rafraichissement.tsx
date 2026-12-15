"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";

/** Intervalle de mise à jour de la page de suivi. */
const INTERVALLE_MS = 20_000;

/**
 * Recharge les chiffres du serveur toutes les 20 secondes, tant que l'onglet
 * est visible (aucune requête pour un onglet oublié).
 */
export function Rafraichissement({ calculeLe }: { calculeLe: string }) {
  const router = useRouter();
  const [enCours, demarrer] = useTransition();
  const [maintenant, setMaintenant] = useState(() => Date.now());

  useEffect(() => {
    const actualiser = () => {
      if (document.visibilityState === "visible") demarrer(() => router.refresh());
    };
    const minuterie = window.setInterval(actualiser, INTERVALLE_MS);
    const horloge = window.setInterval(() => setMaintenant(Date.now()), 1000);
    document.addEventListener("visibilitychange", actualiser);
    return () => {
      window.clearInterval(minuterie);
      window.clearInterval(horloge);
      document.removeEventListener("visibilitychange", actualiser);
    };
  }, [router]);

  const age = Math.max(0, Math.round((maintenant - Date.parse(calculeLe)) / 1000));

  return (
    <button
      type="button"
      onClick={() => demarrer(() => router.refresh())}
      className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[0.72rem] text-ink-muted transition-colors hover:text-ink"
      aria-label="Actualiser maintenant"
    >
      <RefreshCw size={12} aria-hidden="true" className={enCours ? "animate-spin" : undefined} />
      <span aria-live="polite">
        {enCours ? "Mise à jour…" : age < 5 ? "À jour" : `Mis à jour il y a ${age} s`}
      </span>
      <span className="sr-only">(actualisation automatique toutes les 20 secondes)</span>
    </button>
  );
}
