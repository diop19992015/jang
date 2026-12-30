"use client";

import Link from "next/link";
import { Check, Info } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { fr } from "@/lib/i18n/fr";
import { matiereHref } from "@/lib/routes";
import { EPREUVES_BAC_L, SERIE_DETAIL } from "@/lib/series";
import { SERIE_LABELS, type Profile } from "@/lib/types";

/** Invitation à préciser la série, pour les profils créés avec l'ancienne série « L ». */
export function SerieAPreciser({ profile }: { profile: Profile }) {
  if (!profile.serieAPreciser) return null;
  return (
    <GlassCard className="flex flex-wrap items-center justify-between gap-3 border-[var(--border-accent)] p-4">
      <p className="flex max-w-2xl items-start gap-2 text-[0.84rem] leading-relaxed text-ink-soft">
        <Info size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
        {fr.tableau.serieAPreciser}
      </p>
      <ButtonLink href="/commencer" size="sm">
        {fr.tableau.serieAPreciserAction}
      </ButtonLink>
    </GlassCard>
  );
}

/**
 * Épreuves du BAC de la série littéraire de l'élève : coefficients, matières
 * dominantes, et ce que Kayjang couvre ou non (latin, grec, arabe, LV2…).
 */
export function SerieBac({ profile }: { profile: Profile }) {
  if (!profile.serie || (profile.niveau !== "terminale" && profile.niveau !== "premiere")) {
    return null;
  }
  const epreuves = EPREUVES_BAC_L[profile.serie];
  if (!epreuves) return null;
  const total = epreuves.reduce((somme, epreuve) => somme + epreuve.coefficient + (epreuve.oral ?? 0), 0);

  return (
    <GlassCard className="p-5 sm:p-6">
      <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
        {fr.tableau.epreuvesBac} · {SERIE_LABELS[profile.serie]}
      </p>
      <p className="mt-1 text-[0.82rem] leading-relaxed text-ink-muted">
        {SERIE_DETAIL[profile.serie]}
      </p>
      <ul className="mt-4 divide-y divide-[var(--line)]">
        {epreuves.map((epreuve) => (
          <li key={epreuve.libelle} className="flex items-center gap-3 py-2">
            <span
              className={
                epreuve.dominante
                  ? "grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[0.82rem] font-semibold text-[var(--accent)]"
                  : "grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line text-[0.82rem] font-semibold text-ink-soft"
              }
              title={`${fr.tableau.coefficient} ${epreuve.coefficient}`}
            >
              {epreuve.coefficient}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.86rem] font-medium text-ink">
                {epreuve.matiere ? (
                  <Link href={matiereHref(profile.niveau, epreuve.matiere)} className="hover:underline">
                    {epreuve.libelle}
                  </Link>
                ) : (
                  epreuve.libelle
                )}
              </span>
              {(epreuve.dominante || epreuve.note) && (
                <span className="block text-[0.72rem] text-ink-muted">
                  {[epreuve.dominante ? fr.tableau.dominante : null, epreuve.note]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              )}
            </span>
            {epreuve.matiere ? (
              <span className="flex shrink-0 items-center gap-1 text-[0.7rem] text-ink-muted">
                <Check size={12} aria-hidden="true" />
                {fr.tableau.surJang}
              </span>
            ) : (
              <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[0.68rem] text-ink-muted">
                {fr.tableau.pasEncoreSurJang}
              </span>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[0.7rem] leading-relaxed text-ink-muted">
        {fr.tableau.epreuvesBacNote.replace("{total}", String(total * 20))}
      </p>
    </GlassCard>
  );
}
