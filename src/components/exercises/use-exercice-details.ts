"use client";

import { useEffect, useState } from "react";

import type { Exercice } from "@/lib/types";

/**
 * Charge à la demande les énoncés et corrigés (l'index global ne contient
 * que les métadonnées). Cache par onglet : on ne retélécharge jamais un
 * exercice déjà vu. Les corrigés premium arrivent déjà filtrés par le serveur.
 */
const cache = new Map<string, Exercice>();
const LOT = 30;

async function charger(ids: string[]): Promise<void> {
  for (let start = 0; start < ids.length; start += LOT) {
    const lot = ids.slice(start, start + LOT);
    const response = await fetch(`/api/exercices?ids=${lot.map(encodeURIComponent).join(",")}`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error(String(response.status));
    const data = (await response.json()) as { exercices: Exercice[] };
    for (const exercice of data.exercices) cache.set(exercice.id, exercice);
  }
}

/** Oublie le cache (après connexion ou achat : les corrigés changent). */
export function viderCacheExercices() {
  cache.clear();
}

export function useExerciceDetails(ids: string[]): {
  details: Map<string, Exercice>;
  erreur: boolean;
} {
  const [, setVersion] = useState(0);
  const [erreur, setErreur] = useState(false);
  const cle = ids.join(",");

  useEffect(() => {
    const manquants = cle.split(",").filter((id) => id && !cache.has(id));
    if (manquants.length === 0) return;
    let actif = true;
    charger(manquants)
      .then(() => {
        if (actif) {
          setErreur(false);
          setVersion((value) => value + 1);
        }
      })
      .catch(() => {
        if (actif) setErreur(true);
      });
    return () => {
      actif = false;
    };
  }, [cle]);

  return { details: cache, erreur };
}
