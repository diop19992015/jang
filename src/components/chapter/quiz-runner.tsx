"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  CircleCheck,
  CircleAlert,
  FileText,
  RotateCcw,
  X,
} from "lucide-react";

import { EleveFete, FilleOrdinateur, GarconLivre } from "@/components/dashboard/etudiants";
import { Markdown } from "@/components/markdown/markdown";
import { useProgress } from "@/components/providers/progress-provider";
import { Button } from "@/components/ui/button";
import { melangerQuestion } from "@/lib/content/quiz";
import { fr } from "@/lib/i18n/fr";
import { cn, formatScore } from "@/lib/utils";
import type { QuizQuestion } from "@/lib/types";

const CONFETTI_PIECES = Array.from({ length: 26 }, (_, index) => {
  const value = (multiplier: number, offset = 0) =>
    ((index * multiplier + offset) % 101) / 100;

  return {
    id: index,
    left: value(37) * 100,
    delay: value(61, 11) * 0.6,
    duration: 1.6 + value(73, 29) * 1.4,
    rotate: value(47, 7) * 360,
    color: [
      "var(--ia-violet-fort)",
      "var(--ia-jaune-fort)",
      "var(--ia-corail-fort)",
      "var(--ia-menthe-fort)",
    ][index % 4],
    size: 5 + value(89, 17) * 5,
  };
});

function Confetti() {

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {CONFETTI_PIECES.map((piece) => (
        <span
          key={piece.id}
          className="confetti-piece absolute top-0 block rounded-[2px]"
          style={{
            left: `${piece.left}%`,
            width: piece.size,
            height: piece.size * 1.6,
            background: piece.color,
            transform: `rotate(${piece.rotate}deg)`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

export function QuizRunner({
  chapitreId,
  questions,
  onRelire,
  suivantHref,
}: {
  chapitreId: string;
  questions: QuizQuestion[];
  /** Ouvre le résumé du chapitre, proposé après un quiz raté. */
  onRelire?: () => void;
  /** Chapitre suivant du programme, proposé après un quiz réussi. */
  suivantHref?: string;
}) {
  const { recordQuiz, progress } = useProgress();
  const [index, setIndex] = useState(0);
  const [choix, setChoix] = useState<number | null>(null);
  const [valide, setValide] = useState(false);
  /** Juste ou faux, question par question. */
  const [reponses, setReponses] = useState<boolean[]>([]);
  const score = reponses.filter(Boolean).length;
  const [termine, setTermine] = useState(false);

  // Autre ordre des choix à chaque nouvel essai.
  const [essai, setEssai] = useState(0);
  const melangees = useMemo(
    () => questions.map((item) => melangerQuestion(item, essai)),
    [questions, essai],
  );
  const question = melangees[index];
  const record = progress.quiz[chapitreId];
  const reussi = questions.length > 0 && score / questions.length >= 0.75;

  if (!questions.length) {
    return <p className="text-[0.84rem] text-ink-muted">{fr.commun.aucuneDonnee}</p>;
  }

  const valider = () => {
    if (choix === null) return;
    setValide(true);
    setReponses((current) => [...current, choix === question.bonneReponse]);
  };

  const suivant = () => {
    if (index + 1 >= questions.length) {
      recordQuiz(chapitreId, score, questions.length);
      setTermine(true);
      return;
    }
    setIndex((current) => current + 1);
    setChoix(null);
    setValide(false);
  };

  const recommencer = () => {
    setEssai((current) => current + 1);
    setIndex(0);
    setChoix(null);
    setValide(false);
    setReponses([]);
    setTermine(false);
  };

  if (termine) {
    const moyen = !reussi && score / questions.length >= 0.5;
    const Dessin = moyen ? FilleOrdinateur : GarconLivre;
    const dessinClasse =
      "pointer-events-none absolute bottom-0 right-0 h-auto w-[50%] sm:h-[94%] sm:w-auto";
    return (
      <div
        className={cn(
          "carte-aplat flex min-h-[22rem] flex-col p-5 sm:min-h-[19rem] sm:p-7",
          reussi ? "carte-menthe" : moyen ? "carte-jaune" : "carte-violet",
        )}
      >
        {reussi && <Confetti />}
        <div className="relative z-10" role="status">
          <p className="carte-eyebrow">{fr.commun.resultatQuiz}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="font-display text-[3.2rem] font-black leading-none sm:text-[4rem]">
              {score}
              <span className="text-[0.5em] opacity-60">/{questions.length}</span>
            </p>
            {reussi && <span className="tampon">{fr.statuts.maitrise}</span>}
          </div>
          <p className="mt-2 font-display text-[1.35rem] font-black leading-tight">
            {reussi ? fr.commun.reussite : moyen ? fr.commun.partiel : fr.commun.echec}
          </p>
          <p className="mt-1.5 max-w-sm text-[0.84rem] font-medium leading-relaxed sm:max-w-[52%]">
            {reussi
              ? fr.commun.reussiteTexte
              : moyen
                ? fr.commun.partielTexte
                : fr.commun.echecTexte}
          </p>
        </div>

        <ol className="relative z-10 mt-4 flex max-w-[46%] flex-wrap gap-1.5 sm:max-w-[52%]">
          {reponses.map((juste, position) => (
            <li
              key={position}
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded-full border-2 border-[var(--carte-ink)]",
                juste && "bg-[var(--carte-ink)] text-[var(--carte-bg)]",
              )}
            >
              {juste ? (
                <Check size={13} strokeWidth={3} aria-hidden="true" />
              ) : (
                <X size={13} strokeWidth={3} aria-hidden="true" />
              )}
              <span className="sr-only">
                {(juste ? fr.commun.questionJuste : fr.commun.questionFausse).replace(
                  "{n}",
                  String(position + 1),
                )}
              </span>
            </li>
          ))}
        </ol>

        <div className="relative z-10 mt-auto flex max-w-[46%] flex-col items-start gap-2 pt-5 sm:max-w-[52%] sm:flex-row sm:flex-wrap">
          {reussi && suivantHref && (
            <Link href={suivantHref} className="bouton-encre min-h-10 whitespace-nowrap">
              {fr.commun.chapitreSuivant}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}
          {!reussi && onRelire && (
            <button type="button" onClick={onRelire} className="bouton-encre min-h-10 whitespace-nowrap">
              <FileText size={14} aria-hidden="true" />
              {fr.commun.relireResume}
            </button>
          )}
          <button
            type="button"
            onClick={recommencer}
            className="bouton-contour inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-[0.76rem] font-bold"
          >
            <RotateCcw size={14} aria-hidden="true" />
            {fr.actions.recommencer}
          </button>
        </div>

        {reussi ? (
          <EleveFete note={Math.round((score / questions.length) * 20)} className={dessinClasse} />
        ) : (
          <Dessin className={dessinClasse} />
        )}
      </div>
    );
  }

  return (
    <div className="glass fiche-matiere overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-2.5">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
          {fr.commun.quiz} · {index + 1} / {questions.length}
        </p>
        {/* Barre continue : les quiz vont jusqu'à 20 questions, des pastilles
            déborderaient sur téléphone. */}
        <div
          className="h-1.5 w-24 shrink-0 overflow-hidden rounded-full bg-line-strong sm:w-32"
          aria-hidden="true"
        >
          <span
            className="block h-full rounded-full bg-[var(--accent)] transition-[width] duration-300"
            style={{ width: `${((index + (valide ? 1 : 0)) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="px-4 py-4">
        <Markdown compact>{question.enonce}</Markdown>

        <div className="mt-3 space-y-1.5" role="radiogroup" aria-label={fr.commun.quiz}>
          {question.options.map((option, position) => {
            const selectionne = choix === position;
            const bonne = valide && position === question.bonneReponse;
            const mauvaise = valide && selectionne && position !== question.bonneReponse;
            return (
              <button
                key={position}
                type="button"
                role="radio"
                aria-checked={selectionne}
                disabled={valide}
                onClick={() => setChoix(position)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left text-[0.82rem] transition-colors",
                  bonne && "border-[var(--ia-menthe)] bg-[var(--ia-menthe-soft)] text-ink",
                  mauvaise && "border-[var(--ia-corail)] bg-[var(--ia-corail-soft)] text-ink",
                  !valide && selectionne && "border-[var(--border-accent)] bg-[var(--accent-soft)]",
                  !valide && !selectionne && "border-line bg-[var(--surface)] hover:border-line-strong",
                  valide && !bonne && !mauvaise && "border-line opacity-60",
                )}
              >
                <span
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[0.6rem] font-semibold",
                    bonne
                      ? "border-[var(--ia-menthe)] bg-[var(--ia-menthe-soft)] text-[var(--ia-menthe-fort)]"
                      : mauvaise
                        ? "border-[var(--ia-corail)] bg-[var(--ia-corail-soft)] text-[var(--ia-corail-fort)]"
                        : selectionne
                          ? "border-[var(--border-accent)] text-[var(--accent)]"
                          : "border-line text-ink-muted",
                  )}
                >
                  {bonne ? <Check size={11} /> : mauvaise ? <X size={11} /> : String.fromCharCode(65 + position)}
                </span>
                <span className="min-w-0 flex-1">
                  <Markdown inline>{option}</Markdown>
                </span>
              </button>
            );
          })}
        </div>

        {valide && (
          <div className="mt-3 rounded-xl border border-line bg-[var(--surface)] px-3 py-2.5">
            <p className="flex items-center gap-1.5 text-[0.7rem] font-semibold text-ink">
              {choix === question.bonneReponse ? (
                <>
                  <CircleCheck size={13} className="text-[var(--ia-menthe-fort)]" aria-hidden="true" />
                  {fr.commun.bonneReponse}
                </>
              ) : (
                <>
                  <CircleAlert size={13} className="text-[var(--ia-corail-fort)]" aria-hidden="true" />
                  {fr.commun.mauvaiseReponse}
                </>
              )}
            </p>
            {question.explication && (
              <div className="mt-1">
                <Markdown compact>{question.explication}</Markdown>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-line px-4 py-3">
        <span className="text-[0.7rem] text-ink-muted">
          {fr.commun.score} : {score}/{questions.length}
        </span>
        {!valide ? (
          <Button size="sm" onClick={valider} disabled={choix === null}>
            {fr.actions.valider}
          </Button>
        ) : (
          <Button size="sm" onClick={suivant}>
            {index + 1 >= questions.length ? fr.actions.terminer : fr.actions.questionSuivante}
          </Button>
        )}
      </div>

      {record && !termine && (
        <p className="border-t border-line px-4 py-2 text-[0.66rem] text-ink-muted">
          {fr.commun.score} précédent : {formatScore(record.score, record.total)}
        </p>
      )}
    </div>
  );
}
