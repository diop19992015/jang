"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import {
  ArrowRight,
  Atom,
  BookOpen,
  CalendarClock,
  Check,
  ChevronRight,
  FileText,
  GraduationCap,
  ShieldCheck,
  Sigma,
  Sparkles,
  Zap,
} from "lucide-react";

import { Counter, Reveal } from "@/components/effects/reveal";
import { Markdown } from "@/components/markdown/markdown";
import { useAccount } from "@/components/providers/account-provider";
import { useProfile } from "@/components/providers/profile-provider";
import { useSettings } from "@/components/providers/settings-provider";
import { useMounted, useUi } from "@/components/providers/ui-provider";
import { GlassCard } from "@/components/ui/glass-card";
import { ButtonLink } from "@/components/ui/button";
import { Badge, SectionHeading } from "@/components/ui/primitives";
import type { StatsAccueil } from "@/lib/content/loader";
import { SESSIONS_EXAMENS } from "@/lib/examens";
import { fr } from "@/lib/i18n/fr";
import { matiereHref } from "@/lib/routes";
import { examenDuNiveau } from "@/lib/types";
import { cn, daysUntil, plural } from "@/lib/utils";

/* Symboles décoratifs, placés dans les marges et les espaces libres du haut de
   page (au-dessus, entre les deux colonnes, sous le contenu) pour ne jamais
   passer derrière le texte ni la maquette. Affichés à partir de 1280 px. */
const SYMBOLS = [
  { char: "∫", x: 40, y: 3, depth: 0.8, size: "text-6xl", opacity: "opacity-20" },
  { char: "Δ", x: 94, y: 2, depth: 0.6, size: "text-5xl", opacity: "opacity-20" },
  { char: "H₂O", x: 62, y: 3, depth: 0.9, size: "text-3xl", opacity: "opacity-[0.16]" },
  { char: "Ω", x: 52, y: 22, depth: 0.4, size: "text-5xl", opacity: "opacity-[0.14]" },
  { char: "π", x: 52, y: 52, depth: 0.4, size: "text-6xl", opacity: "opacity-[0.14]" },
  { char: "λ", x: 95.5, y: 46, depth: 1.1, size: "text-5xl", opacity: "opacity-[0.12]" },
  { char: "Σ", x: 8, y: 88, depth: 0.6, size: "text-5xl", opacity: "opacity-20" },
  { char: "∞", x: 30, y: 89, depth: 0.9, size: "text-5xl", opacity: "opacity-[0.12]" },
  { char: "ADN", x: 47, y: 92, depth: 1.2, size: "text-3xl", opacity: "opacity-[0.12]" },
  { char: "√x", x: 75, y: 91, depth: 0.8, size: "text-4xl", opacity: "opacity-15" },
];

type CarteNiveau = {
  cle: string;
  label: string;
  exam: string;
  description: string;
  accent: string;
  href: string;
};

const LEVELS: CarteNiveau[] = [
  {
    cle: "3eme",
    label: fr.niveaux["3eme"],
    exam: "BFEM",
    description: fr.accueil.niveau3eme,
    accent: "accent-svt",
    href: "/commencer?niveau=3eme",
  },
  {
    cle: "seconde-premiere",
    label: "Seconde · Première",
    exam: "BAC",
    description: fr.accueil.niveauSecondePremiere,
    accent: "accent-pc",
    href: "/commencer?niveau=seconde",
  },
  {
    cle: "terminale-s",
    label: `${fr.niveaux.terminale} S`,
    exam: "BAC",
    description: fr.accueil.niveauTerminaleS,
    accent: "accent-maths",
    href: "/commencer?niveau=terminale&serie=S1",
  },
  {
    cle: "terminale-l",
    label: `${fr.niveaux.terminale} L`,
    exam: "BAC",
    description: fr.accueil.niveauTerminaleL,
    accent: "accent-francais",
    href: "/commencer?niveau=terminale&serie=L2",
  },
];

export function LandingPage({ stats }: { stats: StatsAccueil }) {
  const { profile } = useProfile();
  const { etat: compte } = useAccount();
  const { setIntroDone } = useUi();
  const { lite } = useSettings();
  const ready = useMounted();
  const heroRef = useRef<HTMLElement | null>(null);
  const symbolsRef = useRef<HTMLDivElement | null>(null);
  // Le haut de page s'affiche d'emblée (plus d'introduction minutée) : sur un
  // téléphone lent, le titre ne doit pas attendre la fin d'une animation.
  useEffect(() => {
    setIntroDone(true);
  }, [setIntroDone]);

  useEffect(() => {
    if (lite) return;
    const element = symbolsRef.current;
    if (!element) return;
    const onMove = (event: PointerEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      element.style.setProperty("--px", String(x));
      element.style.setProperty("--py", String(y));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [lite]);

  useEffect(() => {
    if (lite) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let cleanup: (() => void) | undefined;
    (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          gsap.to(".js-hero-glow", {
            yPercent: 18,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        });
        cleanup = () => context.revert();
      } catch {
        /* sans GSAP, les animations Motion restent actives */
      }
    })();

    return () => cleanup?.();
  }, [lite]);

  const { annalesBac, annalesBfem, anneesAnnales } = stats;
  const nombre = (valeur: number) => valeur.toLocaleString("fr-FR").replace(/\s/g, " ");
  const chiffres = [
    { valeur: stats.chapitres, libelle: fr.accueil.statChapitres },
    { valeur: stats.exercices, libelle: fr.accueil.statExercices },
    { valeur: stats.annales, libelle: fr.accueil.statAnnales },
  ].filter((chiffre) => chiffre.valeur > 0);

  /* Compte à rebours : celui de l'élève s'il a saisi sa date, sinon celui de
     la session nationale quand ses dates officielles sont publiées. Calculé
     après le montage seulement (il dépend du jour et du stockage local). */
  const compteur = (() => {
    if (!ready) return null;
    const duree = (jours: number) => `${jours} ${plural(jours, "jour")}`;
    const examenProfil = profile ? examenDuNiveau(profile.niveau) : null;
    const joursProfil = profile ? daysUntil(profile.dateExamen) : null;
    if (joursProfil !== null && joursProfil >= 0) {
      return {
        texte:
          joursProfil === 0
            ? fr.accueil.compteurAujourdhui
            : fr.accueil.compteurProfil
                .replace("{examen}", examenProfil ?? "examen")
                .replace("{duree}", duree(joursProfil)),
        href: "/tableau-de-bord",
      };
    }
    const examen = examenProfil ?? "BAC";
    const session = SESSIONS_EXAMENS[examen];
    const joursSession = daysUntil(session.debut);
    if (joursSession !== null && joursSession > 0) {
      return {
        texte: fr.accueil.compteurSession
          .replace("{examen}", examen)
          .replace("{annee}", String(session.annee))
          .replace("{duree}", duree(joursSession)),
        href: profile ? "/tableau-de-bord" : "/commencer",
      };
    }
    return null;
  })();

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
        className="sticky top-0 z-40 border-b border-line/60 bg-[var(--bg)]/65 backdrop-blur-xl"
        style={{ viewTransitionName: "landing-header" }}
      >
        <div className="wrap flex h-16 items-center gap-4">
          <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Jàng">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line-strong bg-[var(--accent-soft)] font-display text-lg font-bold text-[var(--accent)]">
              J
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.05rem] font-semibold text-ink">Jàng</span>
              <span className="mt-1 text-[0.55rem] uppercase tracking-[0.22em] text-ink-muted">
                BAC · BFEM
              </span>
            </span>
          </Link>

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

      {/* --------------------------------------------------------------- HERO */}
      <section ref={heroRef} id="contenu-accueil" className="relative isolate overflow-hidden">
        <div
          ref={symbolsRef}
          className="pointer-events-none absolute inset-0 z-0 hidden xl:block"
          aria-hidden="true"
        >
          {/* Positions relatives au conteneur centré, comme le contenu. */}
          <div className="wrap relative h-full">
            {SYMBOLS.map((symbol, index) => (
              <div
                key={symbol.char}
                className="absolute"
                style={{
                  left: `${symbol.x}%`,
                  top: `${symbol.y}%`,
                  "--depth": symbol.depth,
                  transform:
                    "translate3d(calc(var(--px, 0) * var(--depth) * 42px), calc(var(--py, 0) * var(--depth) * 30px), 0)",
                  transition: "transform 0.6s cubic-bezier(0.22,1,0.36,1)",
                } as CSSProperties}
              >
                <span
                  className={cn(
                    "animate-float block select-none font-display font-medium text-ink",
                    symbol.size,
                    symbol.opacity,
                  )}
                  style={{ animationDelay: `${index * -1.7}s`, animationDuration: `${9 + index}s` }}
                >
                  {symbol.char}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="js-hero-glow pointer-events-none absolute -top-40 left-1/2 z-0 h-[38rem] w-[52rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--accent-glow),transparent)] opacity-60 blur-3xl" />

        <div className="wrap relative z-10 grid items-center gap-12 pb-16 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-24 lg:pt-20">
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-[var(--surface)] px-3 py-1.5 text-[0.78rem] font-medium text-ink-soft">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                {fr.accueil.eyebrow}
              </span>
              {compteur && (
                <Link
                  href={compteur.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3 py-1.5 text-[0.8rem] font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--surface-hover)]"
                >
                  <CalendarClock size={13} aria-hidden="true" />
                  {compteur.texte}
                  <ArrowRight size={12} aria-hidden="true" />
                </Link>
              )}
            </div>

            <h1 className="font-display text-[clamp(2.3rem,1.2rem+3.4vw,3.7rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
              <span className="block">{fr.accueil.title}</span>
              <span className="mt-1 block bg-gradient-to-br from-[var(--accent)] via-[var(--accent)] to-[var(--accent-strong)] bg-clip-text pb-[0.08em] text-transparent">
                {fr.accueil.titleAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-ink-soft sm:text-[1.08rem]">
              {fr.accueil.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/commencer" size="lg" magnetic>
                {fr.accueil.cta}
                <ArrowRight size={17} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/cours" size="lg" variant="ghost">
                <BookOpen size={16} aria-hidden="true" />
                {fr.accueil.ctaSecondaire}
              </ButtonLink>
            </div>

            {/* Les chiffres clés, une seule fois sur la page. */}
            <ul className="mt-9 flex flex-wrap items-baseline gap-x-6 gap-y-2 text-[0.85rem] text-ink-muted">
              {chiffres.map(({ valeur, libelle }) => (
                <li key={libelle}>
                  <span className="font-display text-[1.1rem] font-semibold text-ink">
                    {nombre(valeur)}
                  </span>{" "}
                  {libelle}
                </li>
              ))}
            </ul>
          </div>

          {/* Carte de démonstration */}
          <div className="relative animate-fade-up" style={{ animationDelay: "120ms" }}>
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(closest-side,var(--accent-glow),transparent)] opacity-40 blur-2xl" />
            <GlassCard strong spotlight tilt className="mx-auto w-full max-w-md p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Sigma size={16} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[0.72rem] text-ink-muted">
                      {fr.niveaux.terminale} · {fr.series.S1}
                    </p>
                    <p className="font-display text-[0.95rem] font-semibold text-ink">Dérivation</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-soft)] px-4 py-3">
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  {fr.chapitre.formules}
                </p>
                <div className="mt-1.5 text-ink">
                  <Markdown
                    compact
                    className="text-center [&_.katex-display]:my-0 [&_.katex]:text-[1rem]"
                  >
                    {"\n$$\nf'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}\n$$\n"}
                  </Markdown>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {[
                  { label: "Résumé", done: true },
                  { label: "Cours complet", done: true },
                  { label: "Exercices corrigés", done: false },
                  { label: "Quiz", done: false },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-xl border border-line bg-[var(--surface)] px-3 py-2"
                  >
                    <span
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full border",
                        item.done
                          ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-300"
                          : "border-line text-ink-muted",
                      )}
                    >
                      {item.done ? (
                        <Check size={11} />
                      ) : (
                        <span className="h-1 w-1 rounded-full bg-current" />
                      )}
                    </span>
                    <span className="flex-1 text-[0.78rem] text-ink-soft">{item.label}</span>
                    <ChevronRight size={13} className="text-ink-muted" aria-hidden="true" />
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2">
                <div className="flex flex-1 items-center gap-1.5 rounded-xl border border-line bg-[var(--surface)] px-3 py-2 text-[0.7rem] text-ink-muted">
                  <Sparkles size={12} className="text-[var(--accent)]" aria-hidden="true" />
                  {fr.ai.title}
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-strong)] text-[var(--accent-contrast)]">
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </div>
            </GlassCard>
          </div>
        </div>

      </section>

      {/* ------------------------------------------------------------- NIVEAUX */}
      <section className="wrap scroll-mt-24 py-16 sm:py-20">
        <Reveal>
          <SectionHeading title={fr.accueil.levelsTitle} />
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {LEVELS.map((level, index) => {
            const count = stats.niveaux[level.cle] ?? 0;
            return (
              <Reveal key={level.cle} delay={index * 0.08} className="h-full">
                {/* Toute la carte est le lien : pas de « Choisir » répété quatre fois. */}
                <Link
                  href={level.href}
                  className="group block h-full rounded-[var(--radius-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <GlassCard spotlight className={cn("h-full p-6", level.accent)} as="article">
                    <div className="flex items-start justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        <GraduationCap size={20} aria-hidden="true" />
                      </span>
                      <Badge tone="accent">{level.exam}</Badge>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                      {level.label}
                    </h3>
                    <p className="mt-1.5 text-[0.92rem] leading-relaxed text-ink-muted">
                      {level.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                      <span className="text-[0.85rem] text-ink-muted">
                        {count} {fr.accueil.statChapitres}
                      </span>
                      <ArrowRight
                        size={17}
                        className="text-[var(--accent)] transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </GlassCard>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------ ANNALES */}
      {stats.annales > 0 && (
        <section className="wrap py-8 sm:py-12">
          <Reveal>
            <GlassCard spotlight className="overflow-hidden p-6 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
                <div>
                  <h2 className="text-2xl font-semibold text-ink sm:text-3xl">
                    {fr.accueil.annalesTitle}
                  </h2>
                  <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-ink-muted">
                    {fr.accueil.annalesText
                      .replace("{debut}", String(Math.min(...anneesAnnales)))
                      .replace("{fin}", String(Math.max(...anneesAnnales)))}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <ButtonLink href={matiereHref("terminale", "annales")} variant="primary">
                      <FileText size={15} aria-hidden="true" />
                      {fr.accueil.annalesVoirBac}
                    </ButtonLink>
                    <ButtonLink href={matiereHref("3eme", "annales")} variant="ghost">
                      {fr.accueil.annalesVoirBfem}
                      <ArrowRight size={15} aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-line bg-[var(--surface)] p-4">
                    <p className="font-display text-3xl font-semibold text-ink">
                      <Counter value={annalesBac} />
                    </p>
                    <p className="mt-1 text-[0.85rem] text-ink-muted">{fr.accueil.annalesBac}</p>
                  </div>
                  <div className="rounded-2xl border border-line bg-[var(--surface)] p-4">
                    <p className="font-display text-3xl font-semibold text-ink">
                      <Counter value={annalesBfem} />
                    </p>
                    <p className="mt-1 text-[0.85rem] text-ink-muted">{fr.accueil.annalesBfem}</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </section>
      )}

      {/* ---------------------------------------------------------------- BENTO */}
      <section className="wrap py-8 sm:py-14">
        <Reveal>
          <SectionHeading title={fr.accueil.featuresTitle} />
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-6">
          <Reveal className="md:col-span-4" delay={0.02}>
            <GlassCard spotlight className="h-full overflow-hidden p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-400/10 text-indigo-300">
                  <BookOpen size={19} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {fr.accueil.featureFiches}
                  </h3>
                  <p className="mt-1.5 max-w-md text-[0.92rem] leading-relaxed text-ink-muted">
                    {fr.accueil.featureFichesText}
                  </p>
                </div>
              </div>
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-[var(--surface)] p-3">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Dérivée d&apos;un produit
                  </p>
                  <p className="mt-1 font-display text-[1.05rem] text-ink">(uv)′ = u′v + uv′</p>
                </div>
                <div className="rounded-xl border border-line bg-[var(--surface)] p-3">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Équation chimique
                  </p>
                  <p className="mt-1 font-display text-[1.05rem] text-ink">
                    CH₄ + 2 O₂ → CO₂ + 2 H₂O
                  </p>
                </div>
              </div>
            </GlassCard>
          </Reveal>

          <Reveal className="md:col-span-2" delay={0.06}>
            <GlassCard spotlight className="h-full p-6 accent-pc">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300">
                <Atom size={19} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                {fr.accueil.featureExercices}
              </h3>
              <p className="mt-1.5 text-[0.92rem] leading-relaxed text-ink-muted">
                {fr.accueil.featureExercicesText}
              </p>
              <div className="mt-5 rounded-xl border border-line bg-[var(--surface)] p-3">
                <p className="text-[0.62rem] uppercase tracking-[0.12em] text-ink-muted">
                  {fr.typesExercice.bac} · {fr.difficultes[2]}
                </p>
                <p className="mt-1.5 text-[0.8rem] text-ink-soft">
                  Étudier la dérivabilité de f en a…
                </p>
                <div className="mt-2 inline-flex items-center gap-1 text-[0.68rem] text-[var(--accent)]">
                  <Sparkles size={11} aria-hidden="true" />
                  {fr.actions.demanderIndice}
                </div>
              </div>
            </GlassCard>
          </Reveal>

          <Reveal className="md:col-span-2" delay={0.02}>
            <GlassCard spotlight className="h-full p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-400/10 text-lime-300">
                <Zap size={19} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                {fr.accueil.featureLeger}
              </h3>
              <p className="mt-1.5 text-[0.92rem] leading-relaxed text-ink-muted">
                {fr.accueil.featureLegerText}
              </p>
              <div className="mt-5 flex items-center justify-between rounded-xl border border-line bg-[var(--surface)] px-3.5 py-3">
                <span className="text-[0.8rem] text-ink-soft">{fr.reglages.modeLeger}</span>
                <span className="flex items-center gap-2">
                  <span className="text-[0.66rem] text-ink-muted">{fr.reglages.modeAuto}</span>
                  <span className="relative h-5 w-9 rounded-full bg-[var(--accent-strong)]">
                    <span className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow" />
                  </span>
                </span>
              </div>
            </GlassCard>
          </Reveal>

          <Reveal className="md:col-span-4" delay={0.06}>
            <GlassCard spotlight className="h-full p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Sparkles size={19} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">{fr.accueil.featureIa}</h3>
                  <p className="mt-1.5 max-w-lg text-[0.92rem] leading-relaxed text-ink-muted">
                    {fr.accueil.featureIaText}
                  </p>
                </div>
              </div>
              <div className="mt-5 space-y-2">
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[var(--accent-strong)] px-3.5 py-2 text-[0.78rem] text-[var(--accent-contrast)]">
                  Explique-moi la dérivée d&apos;une fonction composée.
                </div>
                <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-line bg-[var(--surface)] px-3.5 py-2 text-[0.78rem] text-ink-soft">
                  Retiens la formule <strong className="text-ink">(v∘u)′ = u′ × v′∘u</strong>. On
                  dérive d&apos;abord l&apos;extérieur, puis l&apos;intérieur…
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------- TARIFS */}
      {/* La section des offres sert d'appel final quand elle existe ; sinon,
          un appel court. Jamais les deux à la suite. */}
      {compte.paywall && offreMensuelle ? (
        <section className="wrap pb-20 pt-8 sm:pt-12">
          <Reveal>
            <SectionHeading title={fr.accueil.tarifsTitle} description={fr.accueil.tarifsText} />
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Reveal delay={0.02}>
              <GlassCard className="flex h-full flex-col p-6 sm:p-7">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {fr.accueil.tarifGratuit}
                </h3>
                <p className="mt-3 whitespace-nowrap font-display text-4xl font-semibold text-ink">
                  {fr.accueil.tarifGratuitPrix}
                </p>
                <p className="mt-1 text-[0.85rem] text-ink-muted">{fr.accueil.tarifGratuitSous}</p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {fr.accueil.tarifGratuitInclus.map((ligne) => (
                    <li key={ligne} className="flex gap-2.5 text-[0.9rem] leading-snug text-ink-soft">
                      <Check size={16} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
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
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                  <Sparkles size={17} className="text-[var(--accent)]" aria-hidden="true" />
                  {fr.accueil.tarifPremium}
                </h3>
                <p className="mt-3 whitespace-nowrap font-display text-4xl font-semibold text-ink">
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
                  {fr.compte.inclus.map((ligne) => (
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
            <div className="glass-strong relative overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-12 sm:py-16">
              <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--accent-glow),transparent)] opacity-70 blur-2xl" />
              <h2 className="relative mx-auto mt-5 max-w-2xl font-display text-[clamp(1.7rem,1.2rem+2.4vw,2.8rem)] font-semibold leading-[1.08] text-ink">
                {fr.accueil.ctaTitle}
              </h2>
              <p className="relative mx-auto mt-3 max-w-xl text-[0.98rem] text-ink-muted">
                {fr.accueil.ctaText}
              </p>
              <div className="relative mt-7 flex justify-center">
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
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-[var(--accent-soft)] font-display text-sm font-bold text-[var(--accent)]">
                J
              </span>
              <span className="font-display font-semibold text-ink">Jàng</span>
            </div>
            <p className="mt-3 max-w-sm text-[0.85rem] leading-relaxed text-ink-muted">
              {fr.app.demoNotice}
            </p>
          </div>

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
