"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import {
  BookOpen,
  ChevronLeft,
  FileText,
  LayoutDashboard,
  ListChecks,
  Loader2,
  Moon,
  NotebookPen,
  Search,
  Settings,
  Sun,
  UserRound,
  WifiOff,
  Zap,
} from "lucide-react";

import { useAccount } from "@/components/providers/account-provider";
import { useContent } from "@/components/providers/content-provider";
import { BoutonInstaller } from "@/components/ui/bouton-installer";
import { useProfile } from "@/components/providers/profile-provider";
import { useProgress } from "@/components/providers/progress-provider";
import { useSettings } from "@/components/providers/settings-provider";
import { useUi } from "@/components/providers/ui-provider";
import { Logo } from "@/components/brand/logo";
import { MOBILE_NAV, NAV_ITEMS } from "@/lib/navigation";
import { fr } from "@/lib/i18n/fr";
import { matiereHref } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { matiereAccent, matieresDuNiveau } from "@/lib/subjects";

const ICONS = {
  dashboard: LayoutDashboard,
  book: BookOpen,
  file: FileText,
  exercices: ListChecks,
  dumbbell: ListChecks,
  note: NotebookPen,
  settings: Settings,
  user: UserRound,
} as const;

function NavIcon({ name, size = 17 }: { name: keyof typeof ICONS; size?: number }) {
  const Icon = ICONS[name] ?? LayoutDashboard;
  return <Icon size={size} aria-hidden="true" />;
}

export function useActiveHref() {
  const pathname = usePathname();
  return (href: string) => {
    if (href === "/tableau-de-bord") return pathname === href;
    if (href === "/cours") {
      return (
        pathname.startsWith("/cours") ||
        pathname.startsWith("/matiere") ||
        pathname.startsWith("/chapitre")
      );
    }
    return pathname.startsWith(href);
  };
}

function ProfileCard() {
  const { profile, ready } = useProfile();
  const { pret, chapitresProfil } = useContent();
  const { mastery } = useProgress();

  if (!ready || !pret) {
    return <div className="skeleton h-[76px] rounded-2xl" />;
  }
  if (!profile) return null;

  const chapitres = chapitresProfil(profile);
  const value = mastery(chapitres);

  return (
    <Link
      href="/compte"
      className="glass glass-hover block rounded-2xl p-3"
      aria-label="Voir mon profil"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ia-violet)] text-xs font-bold text-[var(--ia-violet-ink)]">
          {(profile.prenom || "É").slice(0, 1).toUpperCase()}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[0.8rem] font-medium text-ink">
            {profile.prenom || "Mon parcours"}
          </span>
          <span className="block truncate text-[0.68rem] text-ink-muted">
            {fr.niveaux[profile.niveau]}
            {profile.serie ? ` · ${profile.serie}` : ""}
          </span>
        </span>
        <span className="text-sm font-semibold tabular-nums text-[var(--accent)]">{value}%</span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-[var(--surface-hover)]">
        <div
          className="h-full rounded-full bg-[var(--accent-strong)] transition-[width] duration-700"
          style={{ width: `${value}%` }}
        />
      </div>
    </Link>
  );
}

function SidebarSubjects() {
  const { profile, ready } = useProfile();
  const { pret, chapitres } = useContent();
  if (!ready || !pret || !profile) return null;

  const matieres = matieresDuNiveau(profile.niveau);
  return (
    <div className="mt-6">
      <p className="mb-2 px-3 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">
        {fr.commun.matieres}
      </p>
      <ul className="space-y-0.5">
        {matieres.map((matiere) => {
          const count = chapitres.filter(
            (chapitre) =>
              chapitre.niveau === profile.niveau &&
              chapitre.matiere === matiere &&
              (profile.serie
                ? !chapitre.series.length || chapitre.series.includes(profile.serie)
                : true),
          ).length;
          // Une matière sans chapitre pour ce niveau/série n'a rien à proposer.
          if (count === 0) return null;
          return (
            <li key={matiere}>
              <Link
                href={matiereHref(profile.niveau, matiere)}
                className={cn(
                  "group flex items-center gap-2.5 rounded-full px-3 py-2 text-[0.82rem] text-ink-muted transition-colors hover:bg-[var(--surface)] hover:text-ink",
                  matiereAccent(matiere),
                )}
              >
                <span className="h-2 w-2 rounded-full bg-[var(--accent-strong)] shadow-[0_0_0_3px_var(--accent-soft)]" />
                <span className="flex-1 truncate">
                  {fr.matieres[`${matiere}Court` as const]}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Sidebar() {
  const active = useActiveHref();
  const { lite } = useSettings();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[16.5rem] flex-col border-r border-line bg-[var(--bg)]/70 px-3 py-5 backdrop-blur-xl lg:flex">
      <div className="shrink-0 px-2">
        <Logo />
      </div>

      <Link
        href="/tableau-de-bord"
        className="mt-5 flex shrink-0 items-center gap-2.5 rounded-xl border border-line bg-[var(--surface)] px-3 py-2.5 text-[0.78rem] text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
      >
        <Search size={15} aria-hidden="true" />
        <span className="flex-1">{fr.nav.raccourci}</span>
        <kbd className="kbd">Ctrl K</kbd>
      </Link>

      <div className="-mx-3 mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-6 [mask-image:linear-gradient(to_bottom,#000_calc(100%-1.5rem),transparent)]">
        <nav aria-label="Navigation principale">
          <ul className="space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = active(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative flex items-center gap-3 rounded-full px-3 py-2.5 text-[0.86rem] font-semibold transition-colors",
                      isActive
                        ? "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[var(--shadow-sm)]"
                        : "text-ink-muted hover:bg-[var(--surface)] hover:text-ink",
                    )}
                  >
                    <NavIcon name={item.icon} />
                    {fr.nav[item.key]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <SidebarSubjects />
      </div>

      <div className="shrink-0 space-y-2 border-t border-line pt-3">
        {lite && (
          <p className="flex items-center gap-1.5 px-3 text-[0.65rem] text-ink-muted">
            <Zap size={11} aria-hidden="true" />
            {fr.reglages.modeLeger} {fr.reglages.modeLegerActif.toLowerCase()}
          </p>
        )}
        <ProfileCard />
      </div>
    </aside>
  );
}

export function TopBar() {
  const { profile, ready } = useProfile();
  const { setPaletteOpen, setNotesOpen } = useUi();
  const { settings, setSetting, lite } = useSettings();
  const active = useActiveHref();
  const pathname = usePathname();
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  const current = NAV_ITEMS.find((item) => active(item.href));
  const label =
    current?.key === "tableau" && pathname === "/tableau-de-bord"
      ? fr.nav.tableau
      : current
        ? fr.nav[current.key]
        : "";

  const isLight =
    settings.theme === "clair" ||
    (settings.theme === "systeme" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: light)").matches);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-[var(--bg)]/70 backdrop-blur-xl">
      <div className="wrap flex h-14 items-center gap-3">
        <div className="lg:hidden">
          <Logo compact />
        </div>
        <span className="hidden text-[0.82rem] font-medium text-ink-muted lg:block">
          {label}
        </span>

        <div className="ml-auto flex items-center gap-1.5">
          {offline && (
            <span className="hidden items-center gap-1.5 rounded-full border bord-jaune bg-[var(--ia-jaune-soft)] px-2.5 py-1 text-[0.68rem] text-[var(--ia-jaune-fort)] sm:flex">
              <WifiOff size={12} aria-hidden="true" />
              {fr.commun.horsLigne}
            </span>
          )}
          {lite && (
            <span
              className="hidden items-center gap-1 rounded-full border border-line px-2.5 py-1 text-[0.68rem] text-ink-muted sm:flex"
              title={fr.reglages.modeLegerAide}
            >
              <Zap size={12} aria-hidden="true" />
              {fr.reglages.modeLegerActif}
            </span>
          )}

          <BoutonInstaller />

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="icon-btn"
            aria-label={fr.nav.raccourci}
            title={fr.nav.raccourci}
          >
            <Search size={16} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setSetting("theme", isLight ? "sombre" : "clair")}
            className="icon-btn"
            aria-label={isLight ? "Activer le thème sombre" : "Activer le thème clair"}
            title={isLight ? "Thème sombre" : "Thème clair"}
          >
            {isLight ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
          </button>

          <Link
            href="/compte"
            className="ml-1 flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-line bg-[var(--surface)] p-1 text-[0.72rem] text-ink-soft transition-colors hover:border-line-strong sm:min-h-0 sm:min-w-0 sm:justify-start sm:py-1 sm:pl-1 sm:pr-3"
            aria-label="Mon profil et mon compte"
            title="Mon profil"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[0.78rem] font-semibold text-[var(--accent)] sm:h-6 sm:w-6 sm:text-[0.62rem]">
              {ready && profile ? (profile.prenom || "É").slice(0, 1).toUpperCase() : "·"}
            </span>
            <span className="hidden max-w-[8rem] flex-col leading-tight sm:flex">
              <span className="truncate text-[0.7rem] font-medium text-ink">
                {ready && profile ? profile.prenom || "Mon profil" : fr.commun.chargement}
              </span>
              <span className="truncate text-[0.6rem] text-ink-muted">
                {ready && profile
                  ? `${fr.niveaux[profile.niveau]}${profile.serie ? ` ${profile.serie}` : ""}`
                  : ""}
              </span>
            </span>
          </Link>

          <Link
            href="/reglages"
            className="flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-line bg-[var(--surface)] px-2.5 py-1.5 text-[0.72rem] text-ink-soft transition-colors hover:border-line-strong hover:text-ink sm:min-h-0 sm:min-w-0"
            aria-label="Réglages"
            title="Réglages"
          >
            <Settings size={15} aria-hidden="true" />
            <span className="hidden lg:inline">{fr.nav.reglages}</span>
          </Link>

          <button
            type="button"
            onClick={() => setNotesOpen(true)}
            className="hidden items-center gap-1.5 rounded-full border border-line bg-[var(--surface)] px-3 py-1.5 text-[0.72rem] text-ink-soft transition-colors hover:border-line-strong hover:text-ink md:flex"
          >
            <NotebookPen size={13} aria-hidden="true" />
            {fr.nav.notes}
          </button>
        </div>
      </div>
    </header>
  );
}

export function MobileNav() {
  const active = useActiveHref();
  return (
    <nav
      className="fixed inset-x-3 bottom-3 z-50 rounded-[1.4rem] border border-line bg-[var(--bg)]/92 pb-[env(safe-area-inset-bottom)] shadow-[var(--shadow-md)] backdrop-blur-xl lg:hidden"
      aria-label="Navigation mobile"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-between px-2 py-1.5">
        {MOBILE_NAV.map((item) => {
          const isActive = active(item.href);
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[min(0.8rem,3.5vw)] font-medium leading-tight transition-colors",
                  isActive ? "text-[var(--accent)]" : "text-ink-muted hover:text-ink",
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
                    isActive && "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[var(--shadow-sm)]",
                  )}
                >
                  <NavIcon name={item.icon} size={17} />
                </span>
                {fr.nav[item.key]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function ProfileGate({ children }: { children: ReactNode }) {
  const { profile, ready } = useProfile();
  const { etat } = useAccount();
  const router = useRouter();
  const pathname = usePathname();
  // Pas de mode invité : sans connexion, seule la page Compte s'ouvre (on peut
  // s'y connecter, et un paiement y revient). On n'attend pas la réponse du
  // serveur pour afficher la page : les contenus, eux, sont retirés côté serveur.
  const compteManquant = etat.compteRequis && !pathname.startsWith("/compte");
  // Sans profil sur l'appareil, on attend la réponse du compte : un élève déjà
  // inscrit ne doit pas se voir reproposer le choix du niveau.
  const aOuvrir =
    compteManquant ||
    etat.parcoursRequis ||
    (!profile && !etat.chargement && !(etat.connecte && etat.profil));

  useEffect(() => {
    if (!ready) return;
    if (aOuvrir && !pathname.startsWith("/admin")) {
      router.replace("/commencer");
    }
  }, [ready, aOuvrir, pathname, router]);

  if (!ready) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 size={22} className="animate-spin text-ink-muted" aria-hidden="true" />
        <span className="sr-only">{fr.commun.chargement}</span>
      </div>
    );
  }

  if (!profile || aOuvrir) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 size={22} className="animate-spin text-ink-muted" aria-hidden="true" />
        <span className="sr-only">{fr.commun.chargement}</span>
      </div>
    );
  }

  return <>{children}</>;
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh">
      <Sidebar />
      <div className="lg:pl-[16.5rem]">
        <TopBar />
        <ProfileGate>
          <main id="contenu" className="wrap pb-28 pt-4 sm:pt-6 md:pb-14">
            {children}
          </main>
        </ProfileGate>
      </div>
      <MobileNav />
    </div>
  );
}

export function Breadcrumb({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  // Sur téléphone, le chemin complet prenait jusqu'à deux lignes : on ne garde
  // que le retour vers la page du dessus.
  const parent = items.filter((item) => item.href).pop();
  return (
    <nav aria-label="Fil d'Ariane" className="mb-1 sm:mb-4">
      {parent?.href && (
        <Link
          href={parent.href}
          className="-ml-1.5 inline-flex min-h-10 items-center gap-1 rounded-full pr-3 text-[0.8rem] font-semibold text-[var(--accent)] sm:hidden"
        >
          <ChevronLeft size={16} aria-hidden="true" />
          {parent.label}
        </Link>
      )}
      <ol className="hidden flex-wrap items-center sm:flex gap-1.5 text-[0.7rem] text-ink-muted">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link
                href={item.href}
                className="inline-block rounded transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-ink-soft">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  breadcrumb,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  breadcrumb?: { label: string; href?: string }[];
}) {
  return (
    <header className="mb-6">
      {breadcrumb && <Breadcrumb items={breadcrumb} />}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          {eyebrow && (
            <p className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-strong)]"
                aria-hidden="true"
              />
              {eyebrow}
            </p>
          )}
          <h1 className="text-balance font-display text-[clamp(1.65rem,1.25rem+1.7vw,2.55rem)] font-black leading-[1.04] tracking-[-0.02em] text-ink">
            {title}
          </h1>
          {description && (
            <p className="mt-2.5 max-w-xl text-[0.9rem] leading-relaxed text-ink-muted">
              {description}
            </p>
          )}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </header>
  );
}
