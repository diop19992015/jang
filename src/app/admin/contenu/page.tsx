import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ChevronRight, Search } from "lucide-react";

import { NewChapterForm } from "@/components/admin/new-chapter-form";
import {
  FAMILLES_SERIES,
  RAISONS,
  lireNiveau,
  lireSerie,
  organiserContenus,
  resumeSeries,
} from "@/lib/admin/organisation";
import { requireAdmin } from "@/lib/admin/auth";
import { getTousChapitres } from "@/lib/content/loader";
import { fr } from "@/lib/i18n/fr";
import { MATIERES_META, matiereAccent } from "@/lib/subjects";
import {
  NIVEAU_LABELS,
  NIVEAUX,
  SERIE_LABELS,
  niveauADesSeries,
  type NiveauId,
  type SerieId,
} from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contenus",
  robots: { index: false, follow: false },
};

function lien(niveau: NiveauId, serie: SerieId | null, recherche?: string): string {
  const params = new URLSearchParams({ niveau });
  if (serie) params.set("serie", serie);
  if (recherche) params.set("q", recherche);
  return `/admin/contenu?${params.toString()}`;
}

function Pastille({
  href,
  actif,
  children,
}: {
  href: string;
  actif: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={actif ? "page" : undefined}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.76rem] transition-colors",
        actif
          ? "border-transparent bg-[var(--accent-strong)] font-semibold text-[var(--accent-contrast)]"
          : "border-line text-ink-soft hover:border-line-strong hover:text-ink",
      )}
    >
      {children}
    </Link>
  );
}

export default async function AdminContentPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; niveau?: string; serie?: string }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const niveau = lireNiveau(params.niveau);
  const serie = lireSerie(params.serie, niveau);
  const recherche = (params.q ?? "").trim();

  const tous = getTousChapitres();
  const vue = organiserContenus(tous, { niveau, serie, recherche });
  const brouillons = tous.filter((c) => c.statut === "brouillon").length;
  const avecSeries = niveauADesSeries(niveau);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-[clamp(1.3rem,1.1rem+1.4vw,1.7rem)] font-semibold text-ink">
          {fr.admin.contenus}
        </h1>
        <p className="mt-1 text-[0.8rem] text-ink-muted">
          {tous.length} chapitres · {tous.length - brouillons} publiés · {brouillons} brouillon
          {brouillons > 1 ? "s" : ""}. Rangés par niveau, série puis matière, dans l&apos;ordre du
          programme.
        </p>
      </div>

      <NewChapterForm niveauInitial={niveau} />

      {/* Niveau */}
      <nav aria-label={fr.admin.niveau} className="flex flex-wrap gap-2">
        {NIVEAUX.map((n) => (
          <Pastille key={n} href={lien(n, null, recherche)} actif={n === niveau}>
            {NIVEAU_LABELS[n]}
            <span className="font-mono text-[0.66rem] opacity-75">{vue.parNiveau[n]}</span>
          </Pastille>
        ))}
      </nav>

      {/* Série */}
      {avecSeries ? (
        <section className="glass space-y-2 rounded-2xl p-4" aria-label={fr.admin.serie}>
          <div className="flex flex-wrap items-center gap-2">
            <Pastille href={lien(niveau, null, recherche)} actif={serie === null}>
              Toutes les séries
              <span className="font-mono text-[0.66rem] opacity-75">{vue.totalNiveau}</span>
            </Pastille>
          </div>
          {FAMILLES_SERIES.map((famille) => (
            <div key={famille.libelle} className="flex flex-wrap items-center gap-2">
              <span className="w-28 shrink-0 text-[0.68rem] uppercase tracking-[0.12em] text-ink-muted">
                {famille.libelle}
              </span>
              {famille.series.map((s) => (
                <Pastille key={s} href={lien(niveau, s, recherche)} actif={s === serie}>
                  {SERIE_LABELS[s]}
                  <span className="font-mono text-[0.66rem] opacity-75">{vue.parSerie[s]}</span>
                </Pastille>
              ))}
            </div>
          ))}
          <p className="pt-1 text-[0.7rem] text-ink-muted">
            Une série affiche exactement les chapitres que voient ses élèves (plus les brouillons).
          </p>
        </section>
      ) : (
        <p className="text-[0.76rem] text-ink-muted">La 3ème n&apos;a pas de série : tous les chapitres sont communs.</p>
      )}

      {/* Recherche */}
      <form method="get" className="flex flex-wrap items-center gap-2">
        <input type="hidden" name="niveau" value={niveau} />
        {serie && <input type="hidden" name="serie" value={serie} />}
        <div className="relative min-w-0 flex-1">
          <Search
            size={14}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            name="q"
            defaultValue={recherche}
            placeholder={`Rechercher en ${NIVEAU_LABELS[niveau]}${serie ? ` ${SERIE_LABELS[serie]}` : ""}…`}
            aria-label="Rechercher un chapitre"
            className="input pl-9"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-[var(--accent-strong)] px-4 py-2 text-[0.78rem] font-semibold text-[var(--accent-contrast)]"
        >
          Rechercher
        </button>
        {recherche && (
          <Link href={lien(niveau, serie)} className="text-[0.74rem] text-ink-muted underline hover:text-ink">
            Effacer
          </Link>
        )}
      </form>

      <p className="text-[0.8rem] text-ink-soft">
        <span className="font-semibold text-ink">
          {NIVEAU_LABELS[niveau]}
          {serie ? ` · ${SERIE_LABELS[serie]}` : avecSeries ? " · toutes les séries" : ""}
        </span>{" "}
        — {vue.total} chapitre{vue.total > 1 ? "s" : ""} dans {vue.groupes.length} matière
        {vue.groupes.length > 1 ? "s" : ""}
        {recherche ? ` pour « ${recherche} »` : ""}.
      </p>

      {/* Accès rapide aux matières */}
      {vue.groupes.length > 1 && (
        <nav aria-label="Matières" className="flex flex-wrap gap-1.5">
          {vue.groupes.map((groupe) => (
            <a
              key={groupe.matiere}
              href={`#matiere-${groupe.matiere}`}
              className={cn(
                "rounded-full border border-line px-2.5 py-1 text-[0.72rem] text-ink-soft hover:border-line-strong hover:text-ink",
                groupe.horsProgramme && "border-dashed",
              )}
            >
              {MATIERES_META[groupe.matiere].label}{" "}
              <span className="font-mono text-[0.64rem] text-ink-muted">{groupe.chapitres.length}</span>
            </a>
          ))}
        </nav>
      )}

      {/* À vérifier */}
      {vue.aVerifier.length > 0 && (
        <details className="glass rounded-2xl p-4">
          <summary className="flex cursor-pointer items-center gap-2 text-[0.84rem] font-medium text-ink">
            <AlertTriangle size={14} className="text-[var(--ia-corail-fort)]" aria-hidden="true" />
            À vérifier : {vue.aVerifier.length} chapitre{vue.aVerifier.length > 1 ? "s" : ""}
          </summary>
          <ul className="mt-3 space-y-1.5 text-[0.76rem]">
            {vue.aVerifier.map(({ chapitre, raisons }) => (
              <li key={chapitre.id} className="flex flex-wrap items-baseline gap-x-2">
                <Link
                  href={`/admin/contenu/${chapitre.niveau}/${chapitre.matiere}/${chapitre.slug}`}
                  className="font-medium text-ink underline-offset-2 hover:underline"
                >
                  {MATIERES_META[chapitre.matiere].label} — {chapitre.titre}
                </Link>
                <span className="text-ink-muted">{raisons.map((r) => RAISONS[r]).join(" · ")}</span>
              </li>
            ))}
          </ul>
        </details>
      )}

      {/* Matières */}
      <div className="space-y-4">
        {vue.groupes.map((groupe) => {
          const meta = MATIERES_META[groupe.matiere];
          return (
            <section
              key={groupe.matiere}
              id={`matiere-${groupe.matiere}`}
              className={cn("glass scroll-mt-4 rounded-2xl p-4", matiereAccent(groupe.matiere))}
              aria-labelledby={`titre-${groupe.matiere}`}
            >
              <header className="flex flex-wrap items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[0.78rem] text-[var(--accent)]">
                  {meta.symbol}
                </span>
                <h2 id={`titre-${groupe.matiere}`} className="font-display text-[1rem] font-semibold text-ink">
                  {meta.label}
                </h2>
                <span className="font-mono text-[0.7rem] text-ink-muted">
                  {groupe.chapitres.length} chapitre{groupe.chapitres.length > 1 ? "s" : ""}
                </span>
                {groupe.horsProgramme && (
                  <span className="badge badge-warning">Hors programme à ce niveau</span>
                )}
              </header>

              <ol className="mt-3 divide-y divide-[var(--border)]">
                {groupe.chapitres.map((chapitre) => (
                  <li key={chapitre.id}>
                    <Link
                      href={`/admin/contenu/${chapitre.niveau}/${chapitre.matiere}/${chapitre.slug}`}
                      className="group flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg px-1 py-2 hover:bg-[var(--surface)]"
                    >
                      <span className="w-7 shrink-0 text-right font-mono text-[0.68rem] text-ink-muted">
                        {chapitre.ordre}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[0.84rem] font-medium text-ink">
                          {chapitre.titre}
                        </span>
                        {avecSeries && (
                          <span className="block text-[0.68rem] text-ink-muted">
                            {resumeSeries(chapitre.series, chapitre.niveau)}
                          </span>
                        )}
                      </span>
                      <span className="flex shrink-0 flex-wrap items-center gap-1 text-[0.62rem]">
                        {chapitre.statut === "brouillon" && (
                          <span className="badge badge-warning">{fr.admin.brouillon}</span>
                        )}
                        {chapitre.enPreparation && (
                          <span className="badge badge-warning">{fr.matiere.enPreparation}</span>
                        )}
                        <span className={cn("badge", !chapitre.hasResume && "opacity-50")}>
                          {chapitre.hasResume ? "Résumé" : "Sans résumé"}
                        </span>
                        <span className={cn("badge", !chapitre.hasCours && "opacity-50")}>
                          {chapitre.hasCours ? "Cours" : "Sans cours"}
                        </span>
                        <span className="badge">{chapitre.exerciceCount} ex.</span>
                        <span className="badge">{chapitre.quiz.length} quiz</span>
                      </span>
                      <ChevronRight
                        size={14}
                        className="shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>

      {vue.total === 0 && (
        <p className="glass rounded-2xl p-6 text-center text-[0.82rem] text-ink-muted">
          {recherche
            ? `Aucun chapitre pour « ${recherche} » ici.`
            : "Aucun chapitre pour cette sélection — crée-en un ci-dessus."}
        </p>
      )}
    </div>
  );
}
