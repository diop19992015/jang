"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ChevronRight, Loader2, Search } from "lucide-react";

import { listerElevesAction } from "@/app/admin/actions";
import { contactEleve, nomEleve } from "@/components/admin/identite-eleve";
import { Button } from "@/components/ui/button";
import {
  DEMANDE_VIDE,
  PAR_SUITE,
  SANS,
  type DemandeListe,
  type FiltreNiveau,
  type FiltreSerie,
  type GroupeEleves,
  type LigneEleve,
  type ListeEleves as Liste,
} from "@/lib/admin/groupes-eleves";
import { fr } from "@/lib/i18n/fr";
import { NIVEAU_LABELS, SERIE_LABELS, niveauADesSeries } from "@/lib/types";

const t = fr.admin.eleves;
const nombre = new Intl.NumberFormat("fr-FR");

const libelleNiveau = (id: FiltreNiveau) => (id === SANS ? t.sansNiveau : NIVEAU_LABELS[id]);
const libelleSerie = (id: FiltreSerie) => (id === SANS ? t.sansSerie : SERIE_LABELS[id]);

/**
 * Dernière liste affichée, pour la retrouver en revenant d'une fiche (mêmes
 * filtres, même recherche, même endroit). Gardée dans l'onglet seulement,
 * jamais enregistrée ; écrite uniquement par le navigateur.
 */
let derniereVue: { demande: DemandeListe; liste: Liste } | null = null;

/** Tous les élèves, par niveau puis par série, avec recherche et filtres. */
export function ListeEleves({ initiale }: { initiale: Liste | null }) {
  const [demande, setDemande] = useState<DemandeListe>(() => derniereVue?.demande ?? DEMANDE_VIDE);
  const [liste, setListe] = useState<Liste | null>(() => derniereVue?.liste ?? initiale);
  const [erreur, setErreur] = useState<string | null>(initiale || derniereVue ? null : t.listeIndisponible);
  const [enCours, setEnCours] = useState(false);
  const numero = useRef(0);
  const attente = useRef<number | undefined>(undefined);

  const charger = useCallback(async (suivante: DemandeListe, relire = false) => {
    const appel = ++numero.current;
    setEnCours(true);
    const resultat = await listerElevesAction(suivante, relire).catch(() => null);
    // Une réponse arrivée après une demande plus récente est ignorée.
    if (appel !== numero.current) return;
    setEnCours(false);
    if (resultat?.ok) {
      derniereVue = { demande: suivante, liste: resultat.liste };
      setListe(resultat.liste);
      setErreur(null);
    } else {
      setErreur(resultat?.message ?? t.listeIndisponible);
    }
  }, []);

  // De retour d'une fiche : la vue gardée s'affiche tout de suite, puis se met à jour.
  useEffect(() => {
    const vue = derniereVue;
    const minuterie = vue ? window.setTimeout(() => void charger(vue.demande, true), 0) : undefined;
    return () => {
      window.clearTimeout(minuterie);
      window.clearTimeout(attente.current);
    };
  }, [charger]);

  const demander = (changement: Partial<DemandeListe>, delai = 0) => {
    const suivante = { ...demande, ...changement };
    setDemande(suivante);
    window.clearTimeout(attente.current);
    attente.current = window.setTimeout(() => void charger(suivante), delai);
  };

  const chercher = (event: FormEvent) => {
    event.preventDefault();
    demander({});
  };

  const filtre = Boolean(demande.recherche.trim() || demande.niveau || demande.serie);

  return (
    <div className="space-y-4">
      <form role="search" onSubmit={chercher} className="glass space-y-3.5 rounded-2xl p-4">
        <label className="block">
          <span className="mb-1 block text-[0.74rem] text-ink-muted">{t.recherche}</span>
          <span className="relative block">
            <input
              type="search"
              autoComplete="off"
              enterKeyHint="search"
              maxLength={100}
              value={demande.recherche}
              onChange={(event) => demander({ recherche: event.target.value, limites: {} }, 350)}
              className="input pr-10"
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-ink-muted">
              {enCours ? (
                <Loader2 size={15} className="animate-spin" aria-hidden="true" />
              ) : (
                <Search size={15} aria-hidden="true" />
              )}
            </span>
          </span>
        </label>
        {liste && (
          <>
            <Filtres
              titre={t.filtreNiveau}
              tous={{ libelle: t.tousNiveaux, nombre: liste.tousNiveaux }}
              choix={liste.niveaux.map(({ id, nombre }) => ({ id, nombre, libelle: libelleNiveau(id) }))}
              actif={demande.niveau}
              choisir={(niveau) => demander({ niveau, serie: null })}
            />
            {(liste.series.length > 0 || demande.serie) && (
              <Filtres
                titre={t.filtreSerie}
                tous={{ libelle: t.toutesSeries }}
                choix={liste.series.map(({ id, nombre }) => ({ id, nombre, libelle: libelleSerie(id) }))}
                actif={demande.serie}
                choisir={(serie) => demander({ serie })}
              />
            )}
          </>
        )}
      </form>

      {erreur && (
        <div role="alert" className="glass rounded-2xl p-4 text-[0.84rem] text-ink-soft">
          <p>{erreur}</p>
          <Button size="sm" variant="ghost" className="mt-3" disabled={enCours} onClick={() => void charger(demande, true)}>
            {t.reessayer}
          </Button>
        </div>
      )}

      {liste && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[0.84rem]">
            <p role="status" className="font-semibold text-ink">
              {filtre
                ? t.trouves
                    .replace("{n}", nombre.format(liste.trouves))
                    .replace("{total}", nombre.format(liste.total))
                : liste.total === 1
                  ? t.totalUn
                  : t.total.replace("{n}", nombre.format(liste.total))}
            </p>
            {filtre && (
              <button
                type="button"
                onClick={() => demander(DEMANDE_VIDE)}
                className="py-1 text-[0.78rem] text-[var(--accent)] underline underline-offset-2"
              >
                {t.effacerFiltres}
              </button>
            )}
          </div>
          {liste.trouves === 0 && (
            <p className="glass rounded-2xl p-4 text-[0.84rem] text-ink-soft">
              {liste.total === 0 ? t.personne : t.introuvable}
            </p>
          )}
          {parNiveau(liste.groupes).map(({ niveau, groupes }) => {
            const total = groupes.reduce((somme, groupe) => somme + groupe.nombre, 0);
            return (
              <section key={niveau} className="glass rounded-2xl p-4" aria-labelledby={`niveau-${niveau}`}>
                <h2
                  id={`niveau-${niveau}`}
                  className="flex items-baseline justify-between gap-3 font-display text-[1.1rem] font-semibold text-ink"
                >
                  {libelleNiveau(niveau)}
                  <Compte nombre={total} />
                </h2>
                {groupes.map((groupe) => (
                  <Groupe
                    key={groupe.cle}
                    groupe={groupe}
                    enCours={enCours}
                    voirPlus={() =>
                      demander({
                        limites: { ...demande.limites, [groupe.cle]: groupe.eleves.length + PAR_SUITE },
                      })
                    }
                  />
                ))}
              </section>
            );
          })}
        </>
      )}
    </div>
  );
}

function parNiveau(groupes: GroupeEleves[]): { niveau: FiltreNiveau; groupes: GroupeEleves[] }[] {
  const sections: { niveau: FiltreNiveau; groupes: GroupeEleves[] }[] = [];
  for (const groupe of groupes) {
    const niveau = groupe.niveau ?? SANS;
    const section = sections.find((item) => item.niveau === niveau);
    if (section) section.groupes.push(groupe);
    else sections.push({ niveau, groupes: [groupe] });
  }
  return sections;
}

function Compte({ nombre: valeur }: { nombre: number }) {
  return (
    <span className="shrink-0 font-sans text-[0.76rem] font-normal text-ink-muted">
      {nombre.format(valeur)} {valeur > 1 ? "élèves" : "élève"}
    </span>
  );
}

function Filtres<Id extends string>({
  titre,
  tous,
  choix,
  actif,
  choisir,
}: {
  titre: string;
  tous: { libelle: string; nombre?: number };
  choix: { id: Id; libelle: string; nombre: number }[];
  actif: Id | null;
  choisir: (id: Id | null) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-[0.74rem] text-ink-muted">{titre}</legend>
      <div className="flex flex-wrap gap-1.5">
        {[{ id: null, ...tous }, ...choix].map((option) => (
          <button
            key={option.id ?? "tous"}
            type="button"
            className="chip min-h-10"
            data-active={actif === option.id}
            aria-pressed={actif === option.id}
            onClick={() => choisir(option.id)}
          >
            {option.libelle}
            {option.nombre !== undefined && (
              <span className="font-normal tabular-nums">{nombre.format(option.nombre)}</span>
            )}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Groupe({
  groupe,
  enCours,
  voirPlus,
}: {
  groupe: GroupeEleves;
  enCours: boolean;
  voirPlus: () => void;
}) {
  const { niveau, serie, eleves } = groupe;
  const reste = groupe.nombre - eleves.length;
  return (
    <div className="mt-3">
      {niveau && niveauADesSeries(niveau) && (
        <h3 className="flex items-baseline justify-between gap-3 border-b border-line pb-1.5 text-[0.84rem] font-semibold text-ink-soft">
          {serie ? `Série ${SERIE_LABELS[serie]}` : t.sansSerie}
          <Compte nombre={groupe.nombre} />
        </h3>
      )}
      <ul className="divide-y divide-[var(--border)]">
        {eleves.map((eleve) => (
          <li key={eleve.id}>
            <LigneListe eleve={eleve} />
          </li>
        ))}
      </ul>
      {reste > 0 && (
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <Button size="sm" variant="ghost" disabled={enCours} onClick={voirPlus}>
            {t.voirPlus.replace("{n}", String(Math.min(PAR_SUITE, reste)))}
          </Button>
          <span className="text-[0.72rem] text-ink-muted">
            {t.affiches
              .replace("{n}", nombre.format(eleves.length))
              .replace("{total}", nombre.format(groupe.nombre))}
          </span>
        </div>
      )}
    </div>
  );
}

function LigneListe({ eleve }: { eleve: LigneEleve }) {
  return (
    // Sans préchargement : une fiche n'est lue que si l'administrateur l'ouvre.
    <Link
      href={`/admin/eleves/${eleve.id}`}
      prefetch={false}
      className="group flex items-center gap-3 py-2.5"
    >
      <span className="min-w-0 flex-1">
        <span className="block wrap-anywhere text-[0.86rem] font-semibold text-[var(--accent)] underline decoration-[var(--border-accent)] underline-offset-2 group-hover:decoration-current">
          {contactEleve(eleve)}
        </span>
        <span className="mt-0.5 flex flex-wrap items-baseline gap-x-2 text-[0.76rem] text-ink-muted">
          <span className="text-ink-soft">{nomEleve(eleve)}</span>
          <span className="font-mono tracking-wider">{eleve.numero}</span>
          {eleve.premium && (
            <span className="font-semibold text-[var(--ia-menthe-fort)]">{t.premiumActif}</span>
          )}
        </span>
      </span>
      <ChevronRight size={16} className="shrink-0 text-ink-muted" aria-hidden="true" />
    </Link>
  );
}
