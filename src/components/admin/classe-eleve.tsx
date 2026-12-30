"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

import { changerClasseAction } from "@/app/admin/actions";
import { contactEleve, nomClasse, nomEleve } from "@/components/admin/identite-eleve";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import type { Parcours } from "@/lib/account/parcours";
import type { Eleve } from "@/lib/admin/eleves";
import { FAMILLES_SERIES } from "@/lib/admin/organisation";
import { fr } from "@/lib/i18n/fr";
import {
  NIVEAUX,
  NIVEAU_LABELS,
  SERIE_LABELS,
  niveauADesSeries,
  type NiveauId,
  type SerieId,
} from "@/lib/types";

const t = fr.admin.eleves;

/** Changement de la classe d'un élève, après vérification de son identité. */
export function ClasseEleve({ eleve, actuel }: { eleve: Eleve; actuel: Parcours }) {
  const router = useRouter();
  const [niveau, setNiveau] = useState<NiveauId>(actuel.niveau);
  const [serie, setSerie] = useState<SerieId | "">(actuel.serie ?? "");
  const [confirmation, setConfirmation] = useState(false);
  const [retour, setRetour] = useState<{ ok: boolean; message: string } | null>(null);
  const [enCours, demarrer] = useTransition();

  const choix: Parcours | null = !niveauADesSeries(niveau)
    ? { niveau, serie: null }
    : serie === ""
      ? null
      : { niveau, serie };
  const inchange = choix !== null && actuel.niveau === choix.niveau && actuel.serie === choix.serie;

  const changer = () => {
    if (!choix) return;
    demarrer(async () => {
      const resultat = await changerClasseAction({
        id: eleve.id,
        avant: actuel,
        niveau: choix.niveau,
        serie: choix.serie,
      }).catch(() => null);
      setConfirmation(false);
      setRetour({ ok: Boolean(resultat?.ok), message: resultat?.message ?? t.erreur });
      if (resultat?.ok) router.refresh();
    });
  };

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-[0.74rem] text-ink-muted">{t.niveau}</span>
          <select
            value={niveau}
            onChange={(event) => setNiveau(event.target.value as NiveauId)}
            className="input"
          >
            {NIVEAUX.map((id) => (
              <option key={id} value={id}>
                {NIVEAU_LABELS[id]}
              </option>
            ))}
          </select>
        </label>
        {niveauADesSeries(niveau) && (
          <label className="block">
            <span className="mb-1 block text-[0.74rem] text-ink-muted">{t.serie}</span>
            <select
              value={serie}
              onChange={(event) => setSerie(event.target.value as SerieId)}
              className="input"
            >
              <option value="" disabled>
                {t.choisirSerie}
              </option>
              {FAMILLES_SERIES.map((famille) => (
                <optgroup key={famille.libelle} label={famille.libelle}>
                  {famille.series.map((id) => (
                    <option key={id} value={id}>
                      {SERIE_LABELS[id]}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
        )}
      </div>
      <Button
        size="sm"
        disabled={enCours || !choix || inchange}
        onClick={() => {
          setRetour(null);
          setConfirmation(true);
        }}
      >
        {t.changer}
      </Button>
      {retour && (
        <p
          role={retour.ok ? "status" : "alert"}
          className={`text-[0.82rem] ${retour.ok ? "text-[var(--ia-menthe-fort)]" : "text-[var(--ia-corail-fort)]"}`}
        >
          {retour.message}
        </p>
      )}

      <Modal
        open={confirmation && choix !== null}
        onClose={() => !enCours && setConfirmation(false)}
        title={t.confirmerTitre}
        size="sm"
      >
        {choix && (
          <>
            <p className="break-all text-[0.9rem] font-semibold text-ink">{nomEleve(eleve)}</p>
            <p className="break-all text-[0.78rem] text-ink-muted">
              <span className="font-mono tracking-wider text-ink">{eleve.numero}</span> · {contactEleve(eleve)}
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-[0.95rem] font-semibold text-ink">
              {nomClasse(actuel)}
              <ArrowRight size={15} aria-label="devient" />
              {nomClasse(choix)}
            </p>
            <p className="mt-2 text-[0.78rem] font-medium leading-relaxed text-ink-soft">{t.verifier}</p>
            <p className="mt-1.5 text-[0.78rem] leading-relaxed text-ink-muted">{t.confirmerTexte}</p>
            <div className="mt-4 grid gap-2">
              <Button className="w-full justify-center" disabled={enCours} onClick={changer}>
                {enCours ? (
                  <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                ) : (
                  <Check size={14} aria-hidden="true" />
                )}
                {t.confirmer}
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-center"
                disabled={enCours}
                data-autofocus
                onClick={() => setConfirmation(false)}
              >
                {t.annuler}
              </Button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
