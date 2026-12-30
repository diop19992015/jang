"use client";

import { useActionState, useState } from "react";
import { Loader2, Plus } from "lucide-react";

import { createChapitreAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { FAMILLES_SERIES } from "@/lib/admin/organisation";
import { fr } from "@/lib/i18n/fr";
import { MATIERES_META, ORDRE_MATIERES } from "@/lib/subjects";
import {
  MATIERES_DU_NIVEAU,
  NIVEAU_LABELS,
  NIVEAUX,
  SERIE_LABELS,
  niveauADesSeries,
  type NiveauId,
  type SerieId,
} from "@/lib/types";

/**
 * Création d'un chapitre (brouillon). Seules les matières du programme du
 * niveau sont proposées, et une série au moins doit être cochée au lycée :
 * le serveur refuse de toute façon une création incohérente.
 */
export function NewChapterForm({ niveauInitial = "terminale" }: { niveauInitial?: NiveauId }) {
  const [state, formAction, pending] = useActionState(createChapitreAction, {
    ok: false,
    message: "",
  });
  const [niveau, setNiveau] = useState<NiveauId>(niveauInitial);
  const [series, setSeries] = useState<Set<SerieId>>(new Set());
  const matieres = ORDRE_MATIERES.filter((id) => MATIERES_DU_NIVEAU[niveau].includes(id));
  const basculer = (liste: readonly SerieId[], cocher: boolean) =>
    setSeries((actuelles) => {
      const suivantes = new Set(actuelles);
      liste.forEach((serie) => (cocher ? suivantes.add(serie) : suivantes.delete(serie)));
      return suivantes;
    });

  return (
    <details className="glass rounded-2xl p-4">
      <summary className="flex cursor-pointer items-center gap-2 text-[0.84rem] font-medium text-ink">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
          <Plus size={14} aria-hidden="true" />
        </span>
        {fr.admin.nouveauChapitre}
      </summary>

      <form action={formAction} className="mt-4 space-y-3">
        <div className="grid gap-2 sm:grid-cols-3">
          <label className="block">
            <span className="mb-1 block text-[0.7rem] text-ink-muted">
              {fr.admin.niveau}
            </span>
            <select
              name="niveau"
              value={niveau}
              onChange={(event) => setNiveau(event.target.value as NiveauId)}
              className="input py-1.5 text-[0.8rem]"
            >
              {NIVEAUX.map((id) => (
                <option key={id} value={id}>
                  {NIVEAU_LABELS[id]}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1 block text-[0.7rem] text-ink-muted">
              {fr.admin.matiere}
            </span>
            <select key={niveau} name="matiere" className="input py-1.5 text-[0.8rem]">
              {matieres.map((id) => (
                <option key={id} value={id}>
                  {MATIERES_META[id].label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1 block text-[0.7rem] text-ink-muted">
              {fr.admin.slug}
            </span>
            <input
              name="slug"
              required
              pattern="[a-z0-9][a-z0-9\-]*"
              placeholder="nombres-complexes"
              className="input py-1.5 text-[0.8rem]"
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-1 block text-[0.7rem] text-ink-muted">
            {fr.admin.titre}
          </span>
          <input name="titre" required className="input py-1.5 text-[0.8rem]" />
        </label>

        <label className="block">
          <span className="mb-1 block text-[0.7rem] text-ink-muted">
            {fr.admin.accroche}
          </span>
          <input name="accroche" className="input py-1.5 text-[0.8rem]" />
        </label>

        {niveauADesSeries(niveau) && (
          <fieldset className="space-y-1.5">
            <legend className="mb-1 block text-[0.7rem] text-ink-muted">
              {fr.admin.serie} — coche les séries dont les élèves verront ce chapitre
            </legend>
            {FAMILLES_SERIES.map((famille) => {
              const toutes = famille.series.every((serie) => series.has(serie));
              return (
                <div key={famille.libelle} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <button
                    type="button"
                    onClick={() => basculer(famille.series, !toutes)}
                    className="w-28 shrink-0 text-left text-[0.68rem] uppercase tracking-[0.12em] text-ink-muted hover:text-ink"
                    aria-label={`${toutes ? "Décocher" : "Cocher"} les séries ${famille.libelle.toLowerCase()}`}
                  >
                    {famille.libelle}
                  </button>
                  {famille.series.map((serie) => (
                    <label
                      key={serie}
                      className="inline-flex items-center gap-1.5 text-[0.78rem] text-ink-soft"
                    >
                      <input
                        type="checkbox"
                        name="series"
                        value={serie}
                        checked={series.has(serie)}
                        onChange={(event) => basculer([serie], event.target.checked)}
                      />
                      {SERIE_LABELS[serie]}
                    </label>
                  ))}
                </div>
              );
            })}
          </fieldset>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <Button type="submit" size="sm" disabled={pending}>
            {pending && <Loader2 size={13} className="animate-spin" aria-hidden="true" />}
            {fr.admin.nouveauChapitre}
          </Button>
          {state.message && (
            <p
              role="status"
              className={
                state.ok
                  ? "text-[0.74rem] text-[var(--ia-menthe-fort)]"
                  : "text-[0.74rem] text-[var(--ia-corail-fort)]"
              }
            >
              {state.message}
            </p>
          )}
        </div>
      </form>
    </details>
  );
}
