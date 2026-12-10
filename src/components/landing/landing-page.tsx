"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { Reveal } from "@/components/effects/reveal";
import { useAccount } from "@/components/providers/account-provider";
import { useUi } from "@/components/providers/ui-provider";
import { GlassCard } from "@/components/ui/glass-card";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/primitives";
import type { StatsAccueil } from "@/lib/content/loader";
import { fr } from "@/lib/i18n/fr";

type LigneSommaire = {
  cle: string;
  label: string;
  exam: string;
  href: string;
};

/* Les niveaux, présentés comme le sommaire d'un cahier. */
const SOMMAIRE: LigneSommaire[] = [
  { cle: "3eme", label: fr.niveaux["3eme"], exam: "BFEM", href: "/commencer?niveau=3eme" },
  {
    cle: "seconde-premiere",
    label: "Seconde · Première",
    exam: "BAC",
    href: "/commencer?niveau=seconde",
  },
  {
    cle: "terminale-s",
    label: `${fr.niveaux.terminale} S`,
    exam: "BAC",
    href: "/commencer?niveau=terminale&serie=S1",
  },
  {
    cle: "terminale-l",
    label: `${fr.niveaux.terminale} L`,
    exam: "BAC",
    href: "/commencer?niveau=terminale&serie=L2",
  },
];

export function LandingPage({ stats }: { stats: StatsAccueil }) {
  const { etat: compte } = useAccount();
  const { setIntroDone } = useUi();
  // Le haut de page s'affiche d'emblée (plus d'introduction minutée) : sur un
  // téléphone lent, le titre ne doit pas attendre la fin d'une animation.
  useEffect(() => {
    setIntroDone(true);
  }, [setIntroDone]);

  const nombre = (valeur: number) => valeur.toLocaleString("fr-FR").replace(/\s/g, " ");
  const chiffres = [
    { valeur: stats.chapitres, libelle: fr.accueil.statChapitres },
    { valeur: stats.exercices, libelle: fr.accueil.statExercices },
  ].filter((chiffre) => chiffre.valeur > 0);

  const offreMensuelle = compte.offres.find((offre) => offre.jours === 30) ?? compte.offres[0];
  const autresOffres = compte.offres.filter((offre) => offre !== offreMensuelle);

  return (
    <div className="relative overflow-x-clip">
      <a
        href="#contenu-accueil"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--accent-strong)] focus:px-4 focus:py-2 focus:text-[var(--accent-contrast)]"
      >
        Aller au contenu
      </a>

      {/* ---------------------------------------------------------------- NAV */}
      <header
        className="sticky top-0 z-40 border-b border-line/60 bg-[var(--bg)]/80 backdrop-blur-xl"
        style={{ viewTransitionName: "landing-header" }}
      >
        <div className="wrap flex h-16 items-center gap-4">
          <Logo />

          <nav className="ml-6 hidden items-center gap-1 md:flex" aria-label="Sections">
            <Link href="/cours" className="nav-link">
              {fr.nav.cours}
            </Link>
            <Link href="/resumes" className="nav-link">
              {fr.nav.resumes}
            </Link>
            <Link href="/exercices" className="nav-link">
              {fr.nav.exercices}
            </Link>
            <Link href="/notes" className="nav-link">
              {fr.nav.notes}
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <ButtonLink href="/commencer" size="sm" variant="primary">
              {fr.actions.commencer}
              <ArrowRight size={14} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </header>

      {/* ------------------------------------------- PAGE DE CAHIER (HAUT) */}
      <section id="contenu-accueil" className="cahier-lignes">
        <div className="wrap">
          <div className="relative grid gap-12 pb-20 pl-8 pt-10 sm:pl-12 sm:pt-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16 lg:pb-28 lg:pl-16 lg:pt-24">
            <span
              className="cahier-marge pointer-events-none absolute inset-y-0 left-3 sm:left-5 lg:left-8"
              aria-hidden="true"
            />

            <div>
              <p className="note-main origin-left -rotate-2 text-[1.65rem] text-[var(--marge)] sm:text-[1.9rem]">
                {fr.accueil.noteMarge}
              </p>
              <h1 className="mt-3 max-w-[13ch] font-display text-[clamp(2.4rem,1.5rem+3.2vw,4.25rem)] font-black leading-[1.02] tracking-[-0.025em] text-ink">
                {fr.accueil.title} <span className="surligne">{fr.accueil.titleAccent}</span>
              </h1>

              <div className="mt-8">
                <ButtonLink href="/commencer" size="lg" magnetic>
                  {fr.accueil.cta}
                  <ArrowRight size={17} aria-hidden="true" />
                </ButtonLink>
              </div>

              {/* Les chiffres clés, une seule fois sur la page. */}
              <ul className="mt-7 flex flex-wrap items-baseline gap-x-6 gap-y-2 text-[0.92rem] text-ink-muted">
                {chiffres.map(({ valeur, libelle }) => (
                  <li key={libelle}>
                    <span className="font-display text-[1.2rem] font-extrabold text-[var(--stylo)]">
                      {nombre(valeur)}
                    </span>{" "}
                    {libelle}
                  </li>
                ))}
              </ul>
            </div>

            {/* Les niveaux, en sommaire : chaque ligne mène au choix du parcours. */}
            <nav aria-labelledby="titre-sommaire" className="lg:max-w-md">
              <h2
                id="titre-sommaire"
                className="note-main text-[2.1rem] text-[var(--stylo)]"
              >
                {fr.accueil.sommaire}
              </h2>
              <ul className="mt-2">
                {SOMMAIRE.map((ligne) => (
                  <li key={ligne.cle}>
                    <Link
                      href={ligne.href}
                      aria-label={`${ligne.label}, ${ligne.exam}, ${stats.niveaux[ligne.cle] ?? 0} ${fr.accueil.statChapitres}`}
                      className="group flex items-baseline gap-2.5 rounded-md py-3 focus-visible:outline-offset-4"
                    >
                      <span className="font-display text-[1.15rem] font-extrabold text-ink transition-colors group-hover:text-[var(--stylo)]">
                        {ligne.label}
                      </span>
                      <span className="pointilles min-w-6 flex-1 -translate-y-1" aria-hidden="true" />
                      <span className="text-[0.85rem] font-bold text-[var(--marge)]">
                        {ligne.exam}
                      </span>
                      <span className="w-9 text-right text-[0.9rem] tabular-nums text-ink-muted">
                        {stats.niveaux[ligne.cle] ?? 0}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-1 text-right text-[0.8rem] text-ink-muted">
                {fr.accueil.sommaireLegende}
              </p>
            </nav>
          </div>
        </div>
      </section>

      {/* La section des offres sert d'appel final quand elle existe ; sinon,
          un appel court. Jamais les deux à la suite. */}
      {compte.paywall && offreMensuelle ? (
        <section className="wrap pb-20 pt-6 sm:pt-10">
          <Reveal>
            <SectionHeading title={fr.accueil.tarifsTitle} />
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Reveal delay={0.02}>
              <GlassCard className="flex h-full flex-col p-6 sm:p-7">
                <h3 className="font-display text-lg font-bold text-ink">
                  {fr.accueil.tarifGratuit}
                </h3>
                <p className="mt-3 whitespace-nowrap font-display text-4xl font-extrabold text-ink">
                  {fr.accueil.tarifGratuitPrix}
                </p>
                <p className="mt-1 text-[0.85rem] text-ink-muted">{fr.accueil.tarifGratuitSous}</p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {fr.accueil.tarifGratuitInclus.map((ligne) => (
                    <li key={ligne} className="flex gap-2.5 text-[0.9rem] leading-snug text-ink-soft">
                      <Check size={16} className="mt-0.5 shrink-0 text-ink-muted" aria-hidden="true" />
                      {ligne}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/commencer" variant="ghost" className="mt-7 justify-center">
                  {fr.accueil.tarifGratuitCta}
                  <ArrowRight size={15} aria-hidden="true" />
                </ButtonLink>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.06}>
              <GlassCard
                strong
                className="flex h-full flex-col border-[var(--border-accent)] p-6 sm:p-7"
              >
                <h3 className="font-display text-lg font-bold text-ink">
                  <span className="surligne">{fr.accueil.tarifPremium}</span>
                </h3>
                <p className="mt-3 whitespace-nowrap font-display text-4xl font-extrabold text-ink">
                  {nombre(offreMensuelle.montant)} FCFA
                </p>
                <p className="mt-1 text-[0.85rem] text-ink-muted">
                  {fr.accueil.tarifPremiumSous.replace("{jours}", String(offreMensuelle.jours))}
                  {autresOffres.map((offre) => (
                    <span key={offre.id} className="block">
                      {fr.accueil.tarifPremiumAutre
                        .replace("{montant}", nombre(offre.montant))
                        .replace("{jours}", String(offre.jours))}
                    </span>
                  ))}
                </p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {fr.accueil.tarifPremiumInclus.map((ligne) => (
                    <li key={ligne} className="flex gap-2.5 text-[0.9rem] leading-snug text-ink-soft">
                      <Check size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                      {ligne}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/compte" variant="primary" className="mt-7 justify-center">
                  {fr.accueil.tarifPremiumCta}
                  <ArrowRight size={15} aria-hidden="true" />
                </ButtonLink>
              </GlassCard>
            </Reveal>
          </div>
        </section>
      ) : (
        <section className="wrap pb-20 pt-6">
          <Reveal>
            <div className="glass-strong rounded-[var(--radius-card)] px-6 py-12 text-center sm:px-12 sm:py-16">
              <h2 className="mx-auto max-w-2xl font-display text-[clamp(1.7rem,1.2rem+2.4vw,2.8rem)] font-extrabold leading-[1.08] text-ink">
                {fr.accueil.ctaTitle}
              </h2>
              <div className="mt-7 flex justify-center">
                <ButtonLink href="/commencer" size="lg" magnetic>
                  {fr.actions.commencer}
                  <ArrowRight size={17} aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      <footer className="border-t border-line">
        <div className="wrap flex flex-col gap-6 py-10 sm:flex-row sm:items-start sm:justify-between">
          <Logo />

          <nav
            aria-label="Pied de page"
            className="grid grid-cols-2 gap-x-10 gap-y-2 text-[0.88rem] text-ink-muted sm:grid-cols-3"
          >
            <Link href="/tableau-de-bord" className="hover:text-ink">
              {fr.nav.tableau}
            </Link>
            <Link href="/cours" className="hover:text-ink">
              {fr.nav.cours}
            </Link>
            <Link href="/resumes" className="hover:text-ink">
              {fr.nav.resumes}
            </Link>
            <Link href="/exercices" className="hover:text-ink">
              {fr.nav.exercices}
            </Link>
            <Link href="/notes" className="hover:text-ink">
              {fr.nav.notes}
            </Link>
            <Link href="/reglages" className="hover:text-ink">
              {fr.nav.reglages}
            </Link>
          </nav>
        </div>
        <div className="wrap flex flex-col gap-2 border-t border-line py-5 text-[0.78rem] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} Jàng — {fr.accueil.footer}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={12} aria-hidden="true" />
            {fr.accueil.footerPrivacy}
          </span>
        </div>
      </footer>
    </div>
  );
}
