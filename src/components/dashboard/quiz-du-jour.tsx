"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { FilleOrdinateur } from "@/components/dashboard/etudiants";
import { useProgress } from "@/components/providers/progress-provider";
import { fr } from "@/lib/i18n/fr";
import { choisirQuizDuJour, type TirageQuiz } from "@/lib/quiz-du-jour";
import { chapitreHref } from "@/lib/routes";
import { STORAGE_KEYS, readStorage, writeStorage } from "@/lib/storage";
import type { ChapterMeta } from "@/lib/types";
import { todayKey } from "@/lib/utils";

/**
 * Un quiz par jour, tiré dans les chapitres que l'élève a déjà ouverts.
 * À monter une fois la progression relue (elle décide du tirage).
 */
export function QuizDuJour({ date, chapitres }: { date: string; chapitres: ChapterMeta[] }) {
  const { progress } = useProgress();
  const [chapitre] = useState(() =>
    choisirQuizDuJour(
      chapitres,
      progress,
      date,
      readStorage<TirageQuiz | null>(STORAGE_KEYS.quizDuJour, null),
    ),
  );

  useEffect(() => {
    if (chapitre) writeStorage(STORAGE_KEYS.quizDuJour, { date, id: chapitre.id });
  }, [chapitre, date]);

  if (!chapitre) return null;
  const resultat = progress.quiz[chapitre.id];
  const fait = resultat && todayKey(new Date(resultat.at)) === date ? resultat : null;

  return (
    <section
      aria-labelledby="quiz-du-jour"
      className="glass relative flex items-stretch gap-5 overflow-hidden pr-4 sm:gap-6 sm:pr-6"
    >
      {/* L'élève aux tresses, cadrée sur le visage. Le fond menthe garde ses
          contours noirs visibles dans le thème sombre. */}
      <div className="carte-menthe relative w-[6.4rem] shrink-0 bg-[var(--carte-bg)] sm:w-[8.5rem]">
        <FilleOrdinateur
          viewBox="150 0 146 182"
          preserveAspectRatio="xMidYMax slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />
      </div>
      <div className="min-w-0 flex-1 py-4 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <p className="bulle-parole note-main">
            {fait ? fr.tableau.quizJourFait : fr.tableau.quizJourInvite}
          </p>
          <h2 id="quiz-du-jour" className="mt-3 text-[0.98rem] font-bold leading-snug text-ink">
            <span className="sr-only">{fr.tableau.quizJour} : </span>
            {chapitre.titre}
          </h2>
          <p className="mt-0.5 text-[0.72rem] text-ink-muted">
            {fr.tableau.quizJour} · {fr.matieres[`${chapitre.matiere}Court` as const]}
          </p>
        </div>
        <div className="mt-3 flex shrink-0 flex-wrap items-center gap-3 sm:mt-0">
          {fait && (
            <span className="tampon tampon-menthe">
              {fait.score}/{fait.total}
            </span>
          )}
          <Link
            href={`${chapitreHref(chapitre)}?onglet=quiz`}
            className={
              fait
                ? "inline-flex min-h-10 items-center gap-1 text-[0.76rem] font-semibold text-[var(--accent)]"
                : "btn btn-primary"
            }
          >
            {fait ? fr.actions.recommencer : fr.tableau.quizJourJouer}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
