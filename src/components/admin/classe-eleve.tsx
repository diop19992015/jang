"use client";

import { useState, useTransition, type FormEvent } from "react";
import { ArrowRight, Check, Loader2, Search } from "lucide-react";

import { changerClasseAction, chercherElevesAction } from "@/app/admin/actions";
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

function nomClasse({ niveau, serie }: Parcours): string {
  return serie ? `${NIVEAU_LABELS[niveau]} · Série ${SERIE_LABELS[serie]}` : NIVEAU_LABELS[niveau];
}

const DATE = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "Africa/Dakar" });

function nomEleve(eleve: Eleve): string {
  return eleve.nom || eleve.prenom || t.sansNom;
}

/** Ce qui distingue deux élèves du même nom. */
function Identite({ eleve }: { eleve: Eleve }) {
  const date = (iso: string | null) => (iso ? DATE.format(new Date(iso)) : t.aucun);
  const lignes = [
    [t.numero, eleve.numero],
    [t.email, eleve.email || t.aucun],
    [t.prenomApp, eleve.prenom || t.aucun],
    [t.connexion, eleve.connexion],
    [t.inscrit, date(eleve.inscritLe)],
    [t.vu, date(eleve.vuLe)],
    [t.premium, date(eleve.premiumJusquAu)],
  ];
  return (
    <dl className="mt-2 grid gap-x-4 gap-y-1.5 text-[0.8rem] sm:grid-cols-2">
      {lignes.map(([libelle, valeur]) => (
        <div key={libelle}>
          <dt className="text-[0.7rem] text-ink-muted">{libelle}</dt>
          <dd className={`break-all text-ink ${libelle === t.numero ? "font-mono tracking-wider" : ""}`}>
            {valeur}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Recherche d'un élève, vérification de son identité, changement de sa classe. */
export function ClasseEleve() {
  const [saisie, setSaisie] = useState("");
  const [trouves, setTrouves] = useState<{ eleves: Eleve[]; incomplete: boolean } | null>(null);
  const [eleve, setEleve] = useState<Eleve | null>(null);
  const [niveau, setNiveau] = useState<NiveauId | "">("");
  const [serie, setSerie] = useState<SerieId | "">("");
  const [confirmation, setConfirmation] = useState(false);
  const [retour, setRetour] = useState<{ ok: boolean; message: string } | null>(null);
  const [enCours, demarrer] = useTransition();

  const choix: Parcours | null =
    niveau === ""
      ? null
      : !niveauADesSeries(niveau)
        ? { niveau, serie: null }
        : serie === ""
          ? null
          : { niveau, serie };
  const actuel = eleve?.parcours ?? null;
  const inchange =
    choix !== null && actuel?.niveau === choix.niveau && actuel.serie === choix.serie;

  const afficher = (trouve: Eleve | null) => {
    setEleve(trouve);
    setNiveau(trouve?.parcours?.niveau ?? "");
    setSerie(trouve?.parcours?.serie ?? "");
  };

  const chercher = (event: FormEvent) => {
    event.preventDefault();
    setRetour(null);
    demarrer(async () => {
      const resultat = await chercherElevesAction(saisie).catch(() => null);
      const eleves = resultat?.eleves ?? [];
      setTrouves({ eleves, incomplete: Boolean(resultat?.incomplete) });
      afficher(eleves.length === 1 ? eleves[0] : null);
      if (!resultat?.ok) setRetour({ ok: false, message: resultat?.message ?? t.erreur });
    });
  };

  const changer = () => {
    if (!eleve || !actuel || !choix) return;
    demarrer(async () => {
      const resultat = await changerClasseAction({
        id: eleve.id,
        avant: actuel,
        niveau: choix.niveau,
        serie: choix.serie,
      }).catch(() => null);
      setConfirmation(false);
      setRetour({ ok: Boolean(resultat?.ok), message: resultat?.message ?? t.erreur });
      if (resultat?.ok) {
        const change = { ...eleve, parcours: choix };
        afficher(change);
        setTrouves((avant) =>
          avant && {
            ...avant,
            eleves: avant.eleves.map((item) => (item.id === change.id ? change : item)),
          },
        );
      }
    });
  };

  return (
    <div className="space-y-4">
      <form onSubmit={chercher} className="glass rounded-2xl p-4">
        <label className="block">
          <span className="mb-1 block text-[0.74rem] text-ink-muted">{t.recherche}</span>
          <input
            type="search"
            required
            minLength={3}
            autoComplete="off"
            value={saisie}
            onChange={(event) => setSaisie(event.target.value)}
            className="input"
          />
        </label>
        <p className="mt-1.5 text-[0.72rem] leading-relaxed text-ink-muted">{t.rechercheAide}</p>
        <Button type="submit" size="sm" className="mt-3" disabled={enCours}>
          {enCours ? (
            <Loader2 size={13} className="animate-spin" aria-hidden="true" />
          ) : (
            <Search size={13} aria-hidden="true" />
          )}
          {t.chercher}
        </Button>
      </form>

      {retour && (
        <p
          role="status"
          className={`text-[0.82rem] ${retour.ok ? "text-[var(--ia-menthe-fort)]" : "text-[var(--ia-corail-fort)]"}`}
        >
          {retour.message}
        </p>
      )}

      {trouves && trouves.eleves.length > 1 && (
        <section className="glass rounded-2xl p-4">
          <p className="text-[0.82rem] font-semibold text-ink">
            {trouves.incomplete
              ? t.incomplete
              : t.plusieurs.replace("{n}", String(trouves.eleves.length))}
          </p>
          <ul className="mt-2 space-y-1.5">
            {trouves.eleves.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={eleve?.id === item.id}
                  onClick={() => {
                    setRetour(null);
                    afficher(item);
                  }}
                  className={`w-full rounded-xl border px-3 py-2 text-left ${
                    eleve?.id === item.id
                      ? "border-[var(--border-accent)] bg-[var(--accent-soft)]"
                      : "border-line hover:border-line-strong"
                  }`}
                >
                  <span className="flex flex-wrap items-baseline justify-between gap-x-3 text-[0.84rem] font-semibold text-ink">
                    {nomEleve(item)}
                    <span className="font-mono text-[0.76rem] tracking-wider">{item.numero}</span>
                  </span>
                  <span className="block break-all text-[0.74rem] text-ink-muted">
                    {item.email}
                    {item.parcours ? ` · ${nomClasse(item.parcours)}` : ""}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {eleve && (
        <section className="glass space-y-4 rounded-2xl p-4" aria-label={eleve.email}>
          <div>
            <p className="break-all text-[0.92rem] font-semibold text-ink">
              {nomEleve(eleve)}
            </p>
            <Identite eleve={eleve} />
            <p className="mt-2 text-[0.82rem] text-ink-soft">
              {actuel ? (
                <>
                  {t.classeActuelle} <strong className="text-ink">{nomClasse(actuel)}</strong>
                </>
              ) : (
                t.pasEncore
              )}
            </p>
          </div>

          {actuel && (
            <>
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
                {niveau !== "" && niveauADesSeries(niveau) && (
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
            </>
          )}
        </section>
      )}

      <Modal
        open={confirmation && Boolean(eleve && actuel && choix)}
        onClose={() => !enCours && setConfirmation(false)}
        title={t.confirmerTitre}
        size="sm"
      >
        {eleve && actuel && choix && (
          <>
            <p className="break-all text-[0.9rem] font-semibold text-ink">{nomEleve(eleve)}</p>
            <p className="break-all text-[0.78rem] text-ink-muted">
              <span className="font-mono tracking-wider text-ink">{eleve.numero}</span> · {eleve.email}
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
