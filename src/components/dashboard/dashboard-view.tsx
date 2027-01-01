"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Clock,
  Flame,
  NotebookPen,
  Plus,
  Sparkles,
  Sun,
  Target,
  TrendingUp,
} from "lucide-react";
import { useMemo } from "react";

import { LienAvis, ReponseAvis } from "@/components/avis/reponse-avis";
import { RappelPremium } from "@/components/billing/rappel-premium";
import { Etoile, Etudiant, Etudiante, EtudianteBravo } from "@/components/dashboard/etudiants";
import { QuizDuJour } from "@/components/dashboard/quiz-du-jour";
import { SerieAPreciser, SerieBac } from "@/components/dashboard/serie-bac";
import { Counter } from "@/components/effects/reveal";
import { useContent } from "@/components/providers/content-provider";
import { ChargementContenu } from "@/components/ui/chargement-contenu";
import { useNotes } from "@/components/providers/notes-provider";
import { useProfile } from "@/components/providers/profile-provider";
import { useProgress } from "@/components/providers/progress-provider";
import { useUi } from "@/components/providers/ui-provider";
import { GlassCard } from "@/components/ui/glass-card";
import { fr } from "@/lib/i18n/fr";
import { chapitreHref, matiereHref } from "@/lib/routes";
import { MATIERES_META, ORDRE_MATIERES, matiereAccent } from "@/lib/subjects";
import { SERIE_LABELS } from "@/lib/types";
import { cn, daysUntil, formatRelative, todayKey, truncate } from "@/lib/utils";

export function DashboardView() {
  const { profile } = useProfile();
  const { pret, chapitresProfil } = useContent();
  const { progress, ready, streak, week, mastery, setStatut } = useProgress();
  const { notes, createNote, setActiveId } = useNotes();
  const { setNotesOpen, setAiOpen, toast } = useUi();

  const chapitresDuProfil = useMemo(
    () => (profile ? chapitresProfil(profile) : []),
    [profile, chapitresProfil],
  );
  const restants = profile ? daysUntil(profile.dateExamen) : null;
  const global = mastery(chapitresDuProfil);

  const maitrises = chapitresDuProfil.filter(
    (chapitre) => progress.statuts[chapitre.id] === "maitrise",
  ).length;

  const prochain = useMemo(() => {
    const nonMaitrises = [...chapitresDuProfil]
      .filter((chapitre) => progress.statuts[chapitre.id] !== "maitrise")
      .sort((a, b) => {
        const aVisite = progress.visites[a.id] ? 1 : 0;
        const bVisite = progress.visites[b.id] ? 1 : 0;
        if (aVisite !== bVisite) return bVisite - aVisite;
        return a.ordre - b.ordre;
      });
    return nonMaitrises[0] ?? chapitresDuProfil[0] ?? null;
  }, [chapitresDuProfil, progress.statuts, progress.visites]);

  const notesRecentes = useMemo(
    () => [...notes].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 3),
    [notes],
  );

  const parMatiere = ORDRE_MATIERES.map((matiere) => {
    const liste = chapitresDuProfil.filter((chapitre) => chapitre.matiere === matiere);
    return {
      matiere,
      total: liste.length,
      valeur: mastery(liste),
      maitrises: liste.filter((chapitre) => progress.statuts[chapitre.id] === "maitrise").length,
    };
  }).filter((item) => item.total > 0);

  if (!pret) return <ChargementContenu />;
  return (
    <div className="space-y-6">
      {/* En-tête */}
      <section className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[0.64rem] font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
            {profile?.examen ?? "Révisions"} · {fr.niveaux[profile?.niveau ?? "terminale"]}
            {profile?.serie ? ` ${SERIE_LABELS[profile.serie]}` : ""}
          </p>
          <h1 className="mt-1.5 font-display text-[clamp(1.8rem,1.3rem+2.2vw,2.6rem)] font-black leading-[1.05] text-ink">
            {fr.tableau.bonjour}
            {profile?.prenom ? (
              <>
                , <span className="surligne">{profile.prenom}</span>
              </>
            ) : null}{" "}
            <span aria-hidden="true">👋</span>
          </h1>
          <p className="mt-2 max-w-xl text-[0.86rem] text-ink-muted">{fr.tableau.sousTitre}</p>
        </div>

        <Link
          href="/compte"
          className="relative hidden h-12 w-12 shrink-0 place-items-center rounded-full border-[3px] border-[var(--ia-jaune)] bg-[var(--ia-violet)] font-display text-lg font-black text-[var(--ia-violet-ink)] shadow-[var(--shadow-md)] transition-transform hover:-translate-y-0.5 sm:grid"
          aria-label="Mon profil et mon compte"
          title="Mon profil"
        >
          {(profile?.prenom || "É").slice(0, 1).toUpperCase()}
          <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg)] bg-[var(--ia-menthe)]" />
        </Link>
      </section>

      <RappelPremium />
      <ReponseAvis />
      {profile && <SerieAPreciser profile={profile} />}

      {/* Mosaïque du jour */}
      <div className="grid gap-3 sm:gap-4 lg:grid-cols-[1.35fr_1fr]">
        {/* Fiche jaune : compte à rebours + prochain chapitre */}
        <section className="carte-aplat carte-jaune flex flex-col p-4 sm:min-h-[21rem] sm:p-6">
          <div className="relative z-10 sm:max-w-[58%]">
            <p className="carte-eyebrow">
              <Sun size={12} aria-hidden="true" />
              {fr.tableau.aujourdhui}
            </p>

            {restants === null ? (
              <p className="mt-3 max-w-[54%] text-[0.82rem] font-semibold leading-snug opacity-80 sm:max-w-none">
                {fr.tableau.ajouterDate}{" "}
                <Link href="/compte" className="underline decoration-2 underline-offset-2">
                  {fr.tableau.ajouterDateLien}
                </Link>
              </p>
            ) : restants > 0 ? (
              <p className="mt-2 flex flex-wrap items-end gap-x-2 gap-y-1">
                <span className="font-display text-[2.9rem] font-black leading-[0.8] sm:text-[3.6rem] tracking-[-0.05em]">
                  J-<Counter value={restants} />
                </span>
                <span className="pb-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] opacity-70">
                  {fr.tableau.avantExamen.replace("{examen}", profile?.examen ?? "examen")}
                </span>
              </p>
            ) : restants === 0 ? (
              <p className="mt-2 font-display text-[1.9rem] font-black leading-tight">
                {fr.tableau.jourJ}
              </p>
            ) : (
              <p className="mt-2 font-display text-[1.5rem] font-black leading-tight opacity-80">
                {fr.tableau.examenPasse}
              </p>
            )}
          </div>

          <div className="relative z-10 mt-auto max-w-[49%] pt-4 sm:max-w-[44%] sm:pt-6">
            {prochain ? (
              <>
                <p className="text-[0.58rem] font-bold uppercase tracking-[0.06em] opacity-60 sm:tracking-[0.14em]">
                  {fr.tableau.prochain}
                </p>
                <h2 className="mt-1 line-clamp-4 font-display text-[1.1rem] font-extrabold leading-tight sm:line-clamp-none sm:text-[1.3rem]">
                  {prochain.titre}
                </h2>
                <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[0.7rem] sm:gap-x-2 font-semibold opacity-75">
                  <span className="sm:hidden">{fr.matieres[`${prochain.matiere}Court` as const]}</span>
                  <span className="hidden sm:inline">{fr.matieres[prochain.matiere]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <Clock size={11} aria-hidden="true" />
                    {fr.chapitre.minutes.replace("{n}", String(prochain.duree))}
                  </span>
                </p>
                <div className="mt-3 flex items-center gap-1.5 sm:gap-2">
                  <Link href={chapitreHref(prochain)} className="bouton-encre">
                    {progress.statuts[prochain.id] ? fr.actions.reprendre : fr.actions.demarrer}
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      const avant = progress.statuts[prochain.id] ?? "a-faire";
                      setStatut(prochain.id, "maitrise");
                      toast(fr.chapitre.bravo, "success", {
                        label: fr.actions.annuler,
                        onClick: () => setStatut(prochain.id, avant),
                      });
                    }}
                    className="bouton-contour inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors"
                    aria-label={fr.chapitre.marquerMaitrise}
                    title={fr.chapitre.marquerMaitrise}
                  >
                    <Check size={15} aria-hidden="true" />
                  </button>
                </div>
              </>
            ) : (
              <p className="text-[0.82rem] font-semibold opacity-80">{fr.tableau.aucunChapitre}</p>
            )}
          </div>

          <Etudiante className="pointer-events-none absolute bottom-0 right-1 h-auto w-[40%] sm:right-8 sm:h-[92%] sm:w-auto" />
          <Etoile className="absolute right-[44%] top-6 h-5 w-5 opacity-60" />
          <span className="note-main pointer-events-none absolute right-[9%] top-7 rotate-6 text-[0.95rem] opacity-60">
            {fr.tableau.encouragement}
          </span>
        </section>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-1">
          {/* Fiche menthe : série d'étude */}
          <section className="carte-aplat carte-menthe flex min-h-[8.5rem] flex-col justify-between p-4 sm:min-h-[11rem] sm:p-5">
            <div className="relative z-10 max-w-[56%]">
              <p className="carte-eyebrow">
                <Flame size={12} aria-hidden="true" />
                {fr.tableau.serieEtude}
              </p>
              <p className="mt-1 font-display text-[1.15rem] font-black leading-tight sm:mt-1.5 sm:text-[1.4rem]">
                {streak > 0
                  ? (streak === 1 ? fr.tableau.serieEtudeJour : fr.tableau.serieEtudeJours).replace(
                      "{n}",
                      String(streak),
                    )
                  : fr.tableau.serieEtudeAucune}
              </p>
            </div>

            <div className="relative z-10 mt-2.5 sm:mt-3 sm:max-w-[64%]">
              <div className="flex gap-1">
                {week.map((day) => (
                  <span
                    key={day.date}
                    className="pastille-jour"
                    data-active={day.active ? "true" : undefined}
                    data-today={day.today ? "true" : undefined}
                    title={day.date}
                  >
                    {day.label}
                  </span>
                ))}
              </div>
              <p className="mt-1.5 hidden text-[0.56rem] font-bold uppercase tracking-[0.14em] opacity-60 sm:block">
                {fr.tableau.activite}
              </p>
            </div>

            <Etudiant className="pointer-events-none absolute bottom-0 right-0 h-full w-auto" />
          </section>

          {/* Fiche corail : progression globale */}
          <section className="carte-aplat carte-corail flex min-h-[8.5rem] flex-col justify-between p-4 sm:min-h-[11rem] sm:p-5">
            <div className="relative z-10 max-w-[64%]">
              <p className="carte-eyebrow">
                <TrendingUp size={12} aria-hidden="true" />
                {fr.tableau.progressionGlobale}
              </p>
              <p className="mt-0.5 font-display text-[2rem] font-black leading-none tracking-[-0.04em] sm:text-[2.7rem]">
                {global}%
              </p>
              <p className="mt-1 text-[0.68rem] font-bold uppercase tracking-[0.02em] opacity-70 sm:tracking-[0.08em]">
                {maitrises} {maitrises > 1 ? fr.tableau.chapitresMaitrises : fr.tableau.chapitreMaitrise}
              </p>
            </div>

            {profile?.objectif && (
              <p className="relative z-10 mt-2 inline-flex max-w-[64%] items-center gap-1 truncate text-[0.62rem] font-semibold opacity-75">
                <Target size={11} aria-hidden="true" />
                {fr.tableau.objectif} : {profile.objectif}
              </p>
            )}

            <EtudianteBravo className="pointer-events-none absolute bottom-0 right-0 h-full w-auto" />
          </section>
        </div>
      </div>

      {/* La clé change à minuit : un nouveau quiz est alors tiré. */}
      {ready && profile && (
        <QuizDuJour
          key={`${todayKey()}-${profile.niveau}-${profile.serie}`}
          date={todayKey()}
          chapitres={chapitresDuProfil}
        />
      )}

      {/* Progression par matière */}
      <section>
        <div className="mb-3 flex items-end justify-between gap-3">
          <h2 className="font-display text-lg font-black text-ink">
            {fr.tableau.progression}
          </h2>
          <Link
            href="/cours"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[0.72rem] font-semibold text-[var(--accent)]"
          >
            <span className="hidden sm:inline">{fr.tableau.voirTout}</span>
            <span className="sm:hidden">{fr.actions.toutVoir}</span>
            <ChevronRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <GlassCard className="p-4 sm:p-5">
          <div className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
            {parMatiere.map((entry) => {
              const meta = MATIERES_META[entry.matiere];
              return (
                <Link
                  key={entry.matiere}
                  href={matiereHref(profile!.niveau, entry.matiere)}
                  className={cn(
                    "group flex items-center gap-3 rounded-lg py-0.5 transition-colors",
                    matiereAccent(entry.matiere),
                  )}
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent-strong)]"
                    aria-hidden="true"
                  />
                  <span className="w-32 shrink-0 truncate text-[0.76rem] font-medium text-ink sm:w-28">
                    {meta.label}
                  </span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--surface-hover)]">
                    <span
                      className="block h-full rounded-full bg-[var(--accent-strong)] transition-[width] duration-700"
                      style={{ width: `${entry.valeur}%` }}
                    />
                  </span>
                  <span className="w-9 shrink-0 text-right text-[0.68rem] font-semibold tabular-nums text-ink-muted">
                    {entry.valeur}%
                  </span>
                </Link>
              );
            })}
          </div>
        </GlassCard>
      </section>

      {/* Épreuves du BAC de la série (séries littéraires) */}
      {profile && <SerieBac profile={profile} />}

      {/* Notes et raccourcis */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <GlassCard className="flex flex-col p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 font-display text-[1rem] font-black text-ink">
              <NotebookPen size={16} className="text-[var(--accent)]" aria-hidden="true" />
              {fr.tableau.notesRecentes}
            </h2>
            <Link
              href="/notes"
              className="-my-2 inline-flex min-h-10 items-center gap-0.5 px-1 text-[0.72rem] font-semibold text-[var(--accent)] sm:my-0 sm:min-h-0"
            >
              {fr.actions.toutVoir}
              <ChevronRight size={13} aria-hidden="true" />
            </Link>
          </div>

          {notesRecentes.length === 0 ? (
            <p className="mt-3 text-[0.8rem] text-ink-muted">{fr.tableau.aucuneNote}</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {notesRecentes.map((note) => (
                <li key={note.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveId(note.id);
                      setNotesOpen(true);
                    }}
                    className="group flex w-full items-start gap-3 rounded-2xl border border-line bg-[var(--surface)] p-3 text-left transition-colors hover:border-line-strong"
                  >
                    <span
                      className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent-strong)]"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.8rem] font-semibold text-ink">
                        {note.titre || fr.notes.nouvelle}
                      </span>
                      <span className="mt-0.5 block truncate text-[0.68rem] text-ink-muted">
                        {truncate(note.contenu, 80) || fr.notes.vide}
                      </span>
                    </span>
                    <span className="shrink-0 text-[0.6rem] text-ink-muted">
                      {formatRelative(note.updatedAt)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div aria-hidden="true" className="notes-page mt-4 hidden flex-1 lg:block" />

          <div className="mt-auto pt-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-line-strong bg-[var(--surface-hover)]/40 px-3.5 py-3">
              <p className="note-main text-[0.95rem] leading-snug text-ink-muted">
                {fr.tableau.astuceNote}
              </p>
              <button
                type="button"
                onClick={() => {
                  createNote();
                  setNotesOpen(true);
                }}
                className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-3 py-1.5 text-[0.7rem] font-bold text-[var(--accent-contrast)] transition-transform hover:-translate-y-0.5"
              >
                <Plus size={13} aria-hidden="true" />
                {fr.notes.nouvelle}
              </button>
            </div>
          </div>
        </GlassCard>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <button
            type="button"
            onClick={() => setAiOpen(true)}
            className="carte-aplat carte-violet group flex min-h-[8.5rem] flex-col justify-between p-5 text-left transition-transform hover:-translate-y-0.5"
          >
            <span className="flex items-start justify-between gap-3">
              <span>
                <span className="carte-eyebrow">Assistant</span>
                <span className="mt-1 block font-display text-[1.3rem] font-black leading-tight">
                  {fr.ai.title}
                </span>
              </span>
              <Sparkles size={26} className="shrink-0 opacity-70" aria-hidden="true" />
            </span>
            <span className="mt-2 block max-w-[85%] text-[0.72rem] font-medium leading-snug opacity-75">
              {fr.ai.subtitle}
            </span>
            <span className="mt-3 inline-flex items-center gap-1 text-[0.72rem] font-bold">
              {fr.actions.continuer}
              <ArrowRight size={13} aria-hidden="true" />
            </span>
          </button>

          <Link
            href="/resumes"
            className="glass glass-hover flex min-h-[7rem] flex-col justify-between p-5"
          >
            <span className="flex items-center gap-2 font-display text-[1.02rem] font-black text-ink">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-[var(--ia-menthe-soft)] text-[var(--ia-menthe-fort)]">
                <BookOpen size={16} aria-hidden="true" />
              </span>
              {fr.nav.resumes}
            </span>
            <span className="mt-2 text-[0.72rem] leading-snug text-ink-muted">
              {fr.resumes.subtitle}
            </span>
            <span className="mt-3 inline-flex items-center gap-1 text-[0.72rem] font-semibold text-[var(--accent)]">
              {fr.actions.toutVoir}
              <ArrowRight size={13} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      <LienAvis />
    </div>
  );
}
