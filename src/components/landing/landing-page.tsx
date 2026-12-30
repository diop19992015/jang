"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight, Check, Settings, ShieldCheck } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { Reveal } from "@/components/effects/reveal";
import { Etoile } from "@/components/dashboard/etudiants";
import { LiensLegaux } from "@/components/legal/liens-legaux";
import { useAccount } from "@/components/providers/account-provider";
import { useUi } from "@/components/providers/ui-provider";
import { BoutonInstaller } from "@/components/ui/bouton-installer";
import { GlassCard } from "@/components/ui/glass-card";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/primitives";
import { fr } from "@/lib/i18n/fr";
import { cn } from "@/lib/utils";

/* Les niveaux, présentés comme le sommaire d'un cahier — chacun sur sa
   couleur Kayjang, comme les fiches du tableau de bord. */
const SOMMAIRE = [
  { label: fr.niveaux["3eme"], exam: "BFEM", couleur: "carte-jaune" },
  { label: "Seconde · Première", exam: "", couleur: "carte-menthe" },
  { label: `${fr.niveaux.terminale}\u00a0S`, exam: "BAC", couleur: "carte-violet" },
  { label: `${fr.niveaux.terminale}\u00a0L`, exam: "BAC", couleur: "carte-corail" },
];

export function LandingPage() {
  const { etat: compte } = useAccount();
  const { setIntroDone } = useUi();
  // Le haut de page s'affiche d'emblée (plus d'introduction minutée) : sur un
  // téléphone lent, le titre ne doit pas attendre la fin d'une animation.
  useEffect(() => {
    setIntroDone(true);
  }, [setIntroDone]);

  const nombre = (valeur: number) => valeur.toLocaleString("fr-FR").replace(/\s/g, " ");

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
        <div className="wrap @container/entete">
          <div className="flex h-16 items-center gap-2 sm:gap-4">
            <Logo />
            {/* Réglages d'apparence, accessibles sans parcours, toujours à portée
                de pouce (en-tête collant). Styles hors de `.btn` et couleur sur le
                span : la règle globale `.btn` l'emporterait sur les utilitaires.
                Sur téléphone, « Réglages » se réduit à son icône : le mot
                dépassait du bord de l'écran. */}
            <div className="ml-auto flex items-center gap-2">
              <BoutonInstaller toujours className="py-2 sm:px-4 sm:text-[0.84rem]" />
              <Link
                href="/apparence"
                aria-label={fr.nav.reglages}
                title={fr.nav.reglages}
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] transition-colors hover:border-[var(--accent)] sm:min-h-0 sm:px-4 sm:py-2"
              >
                <span className="inline-flex items-center gap-2 text-[0.9rem] font-semibold text-[var(--accent)]">
                  <Settings size={16} aria-hidden="true" />
                  <span className="hidden sm:inline">{fr.nav.reglages}</span>
                </span>
              </Link>
            </div>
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
              <h1 className="mt-3 max-w-[13ch] font-display text-[clamp(min(2.4rem,10.6vw),1.5rem+3.2vw,4.25rem)] font-black leading-[1.02] tracking-[-0.025em] text-ink">
                {fr.accueil.title} <span className="surligne">{fr.accueil.titleAccent}</span>
              </h1>

              <div className="mt-8">
                <ButtonLink href="/commencer" size="lg" magnetic className="btn-violet">
                  {fr.accueil.cta}
                  <ArrowRight size={17} aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>

            {/* Les niveaux, en fiches colorées. */}
            <section aria-labelledby="titre-sommaire" className="lg:max-w-md">
              <h2
                id="titre-sommaire"
                className="note-main text-[2.1rem] text-[var(--stylo)]"
              >
                {fr.accueil.sommaire}
              </h2>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {SOMMAIRE.map((ligne) => (
                  <li
                    key={ligne.label}
                    className={cn(
                      "carte-aplat flex items-center justify-between gap-3 px-4 py-3.5 transition-transform hover:-translate-y-0.5",
                      ligne.couleur,
                    )}
                  >
                    <span className="font-display text-[1.02rem] font-extrabold leading-tight">
                      {ligne.label}
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      {ligne.exam && (
                        <span className="text-[0.66rem] font-black uppercase tracking-[0.12em] opacity-65">
                          {ligne.exam}
                        </span>
                      )}
                      <Etoile className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </section>

      {/* Un seul appel « Commencer », en haut. Les offres ne gardent que le
          bouton Premium. */}
      {compte.paywall && offreMensuelle && (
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
                      <Check size={16} className="mt-0.5 shrink-0 text-[var(--ia-violet)]" aria-hidden="true" />
                      {ligne}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/compte" variant="primary" className="btn-violet mt-7 justify-center">
                  {fr.accueil.tarifPremiumCta}
                  <ArrowRight size={15} aria-hidden="true" />
                </ButtonLink>
              </GlassCard>
            </Reveal>
          </div>
        </section>
      )}

      <footer className="border-t border-line">
        <div className="wrap flex flex-col gap-6 py-10 sm:flex-row sm:items-start sm:justify-between">
          <Logo />
          <LiensLegaux className="text-[0.8rem] text-ink-muted" />
        </div>
        <div className="wrap flex flex-col gap-2 border-t border-line py-5 text-[0.78rem] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} Kayjang — {fr.accueil.footer}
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
