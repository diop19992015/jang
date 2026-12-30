"use client";

import { memo, useMemo, useState } from "react";
import {
  ChevronDown,
  Eye,
  EyeOff,
  Lightbulb,
  ListChecks,
  Sparkles,
} from "lucide-react";

import { ContenuFerme } from "@/components/billing/contenu-ferme";
import { PremiumLock } from "@/components/billing/premium-lock";
import { Markdown } from "@/components/markdown/markdown";
import { useAiContexte } from "@/components/providers/ai-provider";
import { useUi } from "@/components/providers/ui-provider";
import { Badge } from "@/components/ui/primitives";
import { GradeBadge } from "@/components/chapter/difficulty";
import { fr } from "@/lib/i18n/fr";
import { matiereAccent } from "@/lib/subjects";
import { cn } from "@/lib/utils";
import type { Exercice } from "@/lib/types";

export const ExerciseCard = memo(function ExerciseCard({
  exercice,
  chapitreTitre,
  index,
}: {
  exercice: Exercice;
  chapitreTitre?: string;
  index?: number;
}) {
  const [solutionVisible, setSolutionVisible] = useState(false);
  const [indicesVisibles, setIndicesVisibles] = useState(0);
  const { setContext } = useAiContexte();
  const { setAiOpen } = useUi();

  // L'énoncé est le plus gros bloc Markdown : on ne le re-analyse pas quand
  // l'élève ouvre le corrigé ou un indice.
  const enonce = useMemo(
    () => <Markdown compact>{exercice.enonce}</Markdown>,
    [exercice.enonce],
  );

  const poserQuestion = (hintOnly: boolean) => {
    setContext({
      niveau: exercice.niveau,
      serie: exercice.series[0] ?? null,
      matiere: exercice.matiere,
      chapitreId: exercice.chapitreId,
      chapitreTitre: chapitreTitre ?? exercice.chapitreSlug,
    });
    setAiOpen(true);
    if (hintOnly) {
      setIndicesVisibles((current) => Math.min(exercice.indices.length, current + 1));
    }
  };

  return (
    <article className={cn("glass fiche-matiere overflow-hidden", matiereAccent(exercice.matiere))}>
      <header className="flex flex-wrap items-start justify-between gap-2 border-b border-line px-4 py-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            {typeof index === "number" && (
              <span className="font-mono text-[0.68rem] text-ink-muted">
                {fr.commun.exercice} {index + 1}
              </span>
            )}
            <h3 className="font-display text-[0.98rem] font-semibold text-ink">{exercice.titre}</h3>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            {exercice.type === "bac" || exercice.type === "bfem" ? (
              <span className="tampon tampon-corail mr-1">{fr.typesExercice[exercice.type]}</span>
            ) : (
              <Badge>{fr.typesExercice[exercice.type]}</Badge>
            )}
            <GradeBadge difficulte={exercice.difficulte} />
            {exercice.annee && <Badge>{fr.exercices.annee.replace("{annee}", String(exercice.annee))}</Badge>}
          </div>
        </div>
        <ListChecks size={16} className="mt-1 shrink-0 text-ink-muted" aria-hidden="true" />
      </header>

      {exercice.exerciceVerrouille ? (
        <div className="px-4 py-3">
          <ContenuFerme verrou={exercice.exerciceVerrouille} />
        </div>
      ) : (
      <>
      <div className="px-4 py-3">
        <p className="mb-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
          {fr.exercices.enonce}
        </p>
        {enonce}
      </div>

      {exercice.indices.length > 0 && (
        <div className="border-t border-line px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIndicesVisibles((current) => Math.min(exercice.indices.length, current + 1))}
              disabled={indicesVisibles >= exercice.indices.length}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-3 py-1 text-[0.7rem] sm:min-h-0 sm:px-2.5 text-ink-soft transition-colors hover:border-line-strong hover:text-ink disabled:opacity-40"
            >
              <Lightbulb size={12} aria-hidden="true" />
              {fr.actions.demanderIndice}
              {indicesVisibles > 0 && (
                <span className="text-ink-muted">
                  {indicesVisibles}/{exercice.indices.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => poserQuestion(true)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-3 py-1 text-[0.7rem] sm:min-h-0 sm:px-2.5 text-[var(--accent)] transition-colors hover:border-[var(--border-accent)]"
            >
              <Sparkles size={12} aria-hidden="true" />
              {fr.exercices.correctionIa}
            </button>
          </div>

          {indicesVisibles > 0 && (
            <ol className="mt-2 space-y-1.5">
              {exercice.indices.slice(0, indicesVisibles).map((indice, position) => (
                <li
                  key={indice}
                  className="rounded-xl border bord-jaune bg-[var(--ia-jaune-soft)] px-3 py-2"
                >
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-[var(--ia-jaune-fort)]">
                    {fr.exercices.indiceUn} {position + 1}
                  </p>
                  <Markdown compact>{indice}</Markdown>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}

      <div className="border-t border-line px-4 py-2.5">
        <button
          type="button"
          onClick={() => setSolutionVisible((current) => !current)}
          aria-expanded={solutionVisible}
          className={cn(
            "inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.74rem] font-medium transition-colors sm:min-h-0 sm:px-3",
            solutionVisible
              ? "border border-line text-ink-soft hover:text-ink"
              : "bg-[var(--accent)] text-[var(--accent-contrast)]",
          )}
        >
          {solutionVisible ? <EyeOff size={12} aria-hidden="true" /> : <Eye size={12} aria-hidden="true" />}
          {solutionVisible ? fr.exercices.masquerSolution : fr.exercices.afficherSolution}
          {!solutionVisible && <ChevronDown size={12} aria-hidden="true" />}
        </button>

        {solutionVisible && exercice.solutionVerrouillee && (
          <PremiumLock
            className="mt-3"
            titre={fr.premium.corrige}
            texte={fr.premium.corrigeTexte}
          />
        )}

        {solutionVisible && !exercice.solutionVerrouillee && (
          <div className="mt-3 rounded-xl border bord-menthe bg-[var(--ia-menthe-soft)] px-3.5 py-2.5">
            <p className="mb-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[var(--ia-menthe-fort)]">
              {fr.exercices.solution}
            </p>
            {exercice.solution ? (
              <Markdown compact>{exercice.solution}</Markdown>
            ) : (
              <p className="text-[0.78rem] text-ink-muted">{fr.commun.aucuneDonnee}</p>
            )}
          </div>
        )}
      </div>
      </>
      )}
    </article>
  );
});
