import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ChapterView } from "@/components/chapter/chapter-view";
import { PageTransition } from "@/components/ui/page-transition";
import { getViewer } from "@/lib/account/viewer";
import { chapitrePourDroits } from "@/lib/content/access";
import { getChapitre, getChapitresPour, toMeta } from "@/lib/content/loader";
import { fr } from "@/lib/i18n/fr";
import type { MatiereId, NiveauId, SerieId } from "@/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ niveau: string; matiere: string; slug: string }>;
}): Promise<Metadata> {
  const { niveau, matiere, slug } = await params;
  const chapitre = getChapitre(niveau, matiere, slug);
  if (!chapitre) return { title: fr.commun.introuvable };
  return {
    title: chapitre.titre,
    description:
      chapitre.accroche ||
      `${chapitre.titre} — ${fr.matieres[chapitre.matiere]} ${fr.niveaux[chapitre.niveau]}. Résumé, cours, formules, exercices corrigés et quiz.`,
  };
}

export default async function ChapitrePage({
  params,
  searchParams,
}: {
  params: Promise<{ niveau: string; matiere: string; slug: string }>;
  searchParams: Promise<{ onglet?: string }>;
}) {
  const { niveau, matiere, slug } = await params;
  const { onglet } = await searchParams;
  const complet = getChapitre(niveau, matiere, slug);
  if (!complet) notFound();
  // Droits calculés côté serveur : un cours premium n'est jamais envoyé au
  // navigateur d'un non-abonné.
  const viewer = await getViewer();
  const chapitre = chapitrePourDroits(complet, viewer.droits);

  const onglets = ["resume", "cours", "formules", "exercices", "quiz"] as const;
  const initialTab = onglets.find((item) => item === onglet) ??
    // Annale sans corrigé : la fiche est fermée, on ouvre sur le sujet.
    (chapitre.corrigeVerrouille ? "cours" : "resume");

  // Précédent et suivant restent dans la série de l'élève.
  const { programme } = viewer.droits;
  const freres = getChapitresPour(
    chapitre.niveau as NiveauId,
    chapitre.matiere as MatiereId,
    typeof programme === "object"
      ? programme.serie
      : ((chapitre.series[0] as SerieId | undefined) ?? null),
  ).map(toMeta);

  const position = freres.findIndex((item) => item.id === chapitre.id);
  const precedent = position > 0 ? freres[position - 1] : null;
  const suivant = position >= 0 && position < freres.length - 1 ? freres[position + 1] : null;

  return (
    <PageTransition>
      <ChapterView
        chapitre={chapitre}
        precedent={precedent}
        suivant={suivant}
        initialTab={initialTab}
      />
    </PageTransition>
  );
}
