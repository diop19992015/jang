"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type {
  ChapterMeta,
  ContentIndex,
  ExerciceMeta,
  MatiereId,
  NiveauId,
  Profile,
  SerieId,
} from "@/lib/types";

interface ContentContextValue {
  /** L'index est chargé : avant, les listes sont vides. */
  pret: boolean;
  chapitres: ChapterMeta[];
  exercices: ExerciceMeta[];
  getChapitre: (id: string | null) => ChapterMeta | null;
  getExercice: (id: string | null) => ExerciceMeta | null;
  chapitresPour: (options: {
    niveau?: NiveauId | null;
    serie?: SerieId | null;
    matiere?: MatiereId | null;
  }) => ChapterMeta[];
  chapitresProfil: (profile: Profile | null) => ChapterMeta[];
  exercicesPourProfil: (profile: Profile | null) => ExerciceMeta[];
}

const ContentContext = createContext<ContentContextValue | null>(null);

function matchesSerie(chapitre: ChapterMeta, serie?: SerieId | null) {
  if (!serie) return true;
  if (!chapitre.series.length) return true;
  return chapitre.series.includes(serie);
}

const VIDE: ContentIndex = { chapitres: [], exercices: [] };

/** Un seul téléchargement par adresse, partagé entre les composants. */
const chargements = new Map<string, Promise<ContentIndex>>();

function charger(source: string): Promise<ContentIndex> {
  const existant = chargements.get(source);
  if (existant) return existant;
  const promesse = fetch(source)
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json() as Promise<ContentIndex>;
    })
    .catch((error: unknown) => {
      chargements.delete(source);
      throw error;
    });
  chargements.set(source, promesse);
  return promesse;
}

/**
 * Fournit l'index des contenus. Il n'est plus inclus dans le HTML de chaque
 * page (1,2 Mo) : il est téléchargé une fois depuis `source`, adresse
 * versionnée que le navigateur garde en cache. Sur l'accueil, qui n'en a pas
 * besoin pour s'afficher, on attend que le navigateur soit libre.
 */
export function ContentProvider({
  source,
  children,
}: {
  source: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [index, setIndex] = useState<ContentIndex | null>(null);
  const differer = pathname === "/";

  useEffect(() => {
    if (index) return;
    let annule = false;
    let essai = 0;
    let minuteur: ReturnType<typeof setTimeout> | undefined;
    let ralenti: number | undefined;

    const lancer = () => {
      charger(source)
        .then((resultat) => {
          if (!annule) setIndex(resultat);
        })
        .catch(() => {
          if (annule) return;
          // Connexion coupée ou serveur indisponible : on réessaie plus tard.
          const delais = [2000, 5000, 15000, 30000];
          minuteur = setTimeout(lancer, delais[Math.min(essai, delais.length - 1)]);
          essai += 1;
        });
    };

    const relancer = () => {
      if (minuteur) clearTimeout(minuteur);
      lancer();
    };

    if (differer && "requestIdleCallback" in window) {
      ralenti = window.requestIdleCallback(lancer, { timeout: 2500 });
    } else {
      lancer();
    }
    window.addEventListener("online", relancer);

    return () => {
      annule = true;
      if (minuteur) clearTimeout(minuteur);
      if (ralenti !== undefined) window.cancelIdleCallback(ralenti);
      window.removeEventListener("online", relancer);
    };
  }, [source, index, differer]);

  const value = useMemo<ContentContextValue>(() => {
    const { chapitres, exercices } = index ?? VIDE;

    const chapitresPour: ContentContextValue["chapitresPour"] = ({
      niveau,
      serie,
      matiere,
    }) =>
      chapitres
        .filter((chapitre) => {
          if (niveau && chapitre.niveau !== niveau) return false;
          if (matiere && chapitre.matiere !== matiere) return false;
          if (!matchesSerie(chapitre, serie)) return false;
          return true;
        })
        .sort((a, b) => a.ordre - b.ordre);

    return {
      pret: index !== null,
      chapitres,
      exercices,
      getChapitre: (id) => chapitres.find((chapitre) => chapitre.id === id) ?? null,
      getExercice: (id) => exercices.find((exercice) => exercice.id === id) ?? null,
      chapitresPour,
      chapitresProfil: (profile) =>
        profile
          ? chapitresPour({
              niveau: profile.niveau,
              serie: profile.serie,
              matiere: null,
            })
          : [],
      exercicesPourProfil: (profile) => {
        if (!profile) return [];
        const ids = new Set(
          chapitresPour({ niveau: profile.niveau, serie: profile.serie }).map(
            (chapitre) => chapitre.id,
          ),
        );
        return exercices.filter((exercice) => ids.has(exercice.chapitreId));
      },
    };
  }, [index]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("useContent doit être utilisé dans <ContentProvider>");
  }
  return context;
}
