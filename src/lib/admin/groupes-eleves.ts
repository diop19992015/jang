import { lireNumero } from "@/lib/account/numero";
import { FAMILLES_SERIES } from "@/lib/admin/organisation";
import { NIVEAUX, niveauADesSeries, type NiveauId, type SerieId } from "@/lib/types";

/**
 * Liste des élèves de l'espace administrateur : recherche, filtres, groupes
 * par niveau puis par série. Module pur : le serveur l'applique à tous les
 * comptes, le navigateur ne reçoit que les lignes affichées et les totaux.
 */

/** Niveau pas encore choisi, ou lycéen dont la série reste à préciser. */
export const SANS = "sans";
export type FiltreNiveau = NiveauId | typeof SANS;
export type FiltreSerie = SerieId | typeof SANS;

/** Élèves montrés par groupe à l'ouverture, puis ajoutés par « voir plus ». */
export const PAR_GROUPE = 10;
export const PAR_SUITE = 50;

export interface LigneEleve {
  id: string;
  numero: string;
  email: string;
  telephone: string;
  /** Nom complet donné par Google ou Apple. */
  nom: string;
  /** Prénom écrit dans l'application. */
  prenom: string;
  premium: boolean;
  niveau: NiveauId | null;
  /** `null` : 3ème, série à préciser ou niveau pas encore choisi. */
  serie: SerieId | null;
}

export interface DemandeListe {
  recherche: string;
  niveau: FiltreNiveau | null;
  serie: FiltreSerie | null;
  /** Nombre d'élèves à montrer dans les groupes déjà dépliés. */
  limites: Record<string, number>;
}

export interface GroupeEleves {
  cle: string;
  niveau: NiveauId | null;
  serie: SerieId | null;
  /** Tous les élèves du groupe, y compris ceux qui ne sont pas affichés. */
  nombre: number;
  eleves: LigneEleve[];
}

export interface ListeEleves {
  /** Tous les comptes, sans recherche ni filtre. */
  total: number;
  /** Élèves qui correspondent à la recherche et aux filtres. */
  trouves: number;
  /** Totaux des boutons de filtre ; ils tiennent compte de la recherche. */
  tousNiveaux: number;
  niveaux: { id: FiltreNiveau; nombre: number }[];
  /** Séries présentes dans le niveau choisi (ou dans tous). */
  series: { id: FiltreSerie; nombre: number }[];
  groupes: GroupeEleves[];
}

export const DEMANDE_VIDE: DemandeListe = { recherche: "", niveau: null, serie: null, limites: {} };

const ORDRE_SERIES: readonly SerieId[] = FAMILLES_SERIES.flatMap((famille) => [...famille.series]);

/** Demande reçue du navigateur : tout ce qui est inconnu est ignoré. */
export function lireDemande(value: unknown): DemandeListe {
  const brut = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  const niveau = [...NIVEAUX, SANS].find((id) => id === brut.niveau) ?? null;
  const serie = [...ORDRE_SERIES, SANS].find((id) => id === brut.serie) ?? null;
  const limites = Object.entries(brut.limites && typeof brut.limites === "object" ? brut.limites : {})
    .slice(0, 100)
    .filter((entree): entree is [string, number] => Number.isSafeInteger(entree[1]) && Number(entree[1]) > 0);
  return {
    recherche: typeof brut.recherche === "string" ? brut.recherche.trim().slice(0, 100) : "",
    niveau: niveau as FiltreNiveau | null,
    serie: serie as FiltreSerie | null,
    limites: Object.fromEntries(limites),
  };
}

/** Sans accents ni majuscules. */
function simplifier(texte: string): string {
  return texte.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

/** Recherche par nom, prénom, adresse e-mail, téléphone ou numéro d'élève. */
export function correspond(eleve: LigneEleve, recherche: string): boolean {
  const mots = simplifier(recherche).split(/\s+/).filter(Boolean);
  if (mots.length === 0) return true;

  const numero = lireNumero(recherche);
  if (numero && simplifier(eleve.numero).replace("-", "") === numero) return true;
  const chiffres = recherche.replace(/[\s.+-]/g, "");
  if (/^\d{4,}$/.test(chiffres) && eleve.telephone.replace(/\D/g, "").includes(chiffres)) return true;

  const fiche = simplifier([eleve.nom, eleve.prenom, eleve.email, eleve.telephone, eleve.numero].join(" "));
  return mots.every((mot) => fiche.includes(mot));
}

function serieAPreciser(eleve: LigneEleve): boolean {
  return eleve.niveau !== null && niveauADesSeries(eleve.niveau) && eleve.serie === null;
}

function dansNiveau(eleve: LigneEleve, niveau: FiltreNiveau | null): boolean {
  return niveau === null || (eleve.niveau ?? SANS) === niveau;
}

function dansSerie(eleve: LigneEleve, serie: FiltreSerie | null): boolean {
  if (serie === null) return true;
  return serie === SANS ? serieAPreciser(eleve) : eleve.serie === serie;
}

const COMPARER = new Intl.Collator("fr", { sensitivity: "base", numeric: true });

/** Par nom ; les élèves sans nom viennent après, par adresse. */
function parNom(a: LigneEleve, b: LigneEleve): number {
  const nomA = a.nom || a.prenom;
  const nomB = b.nom || b.prenom;
  if (!nomA !== !nomB) return nomA ? -1 : 1;
  return (
    COMPARER.compare(nomA, nomB) ||
    COMPARER.compare(a.email || a.telephone, b.email || b.telephone) ||
    a.id.localeCompare(b.id)
  );
}

function grouper(eleves: LigneEleve[], limites: Record<string, number>): GroupeEleves[] {
  const groupe = (cle: string, niveau: NiveauId | null, serie: SerieId | null): GroupeEleves => {
    const membres = eleves.filter((eleve) => eleve.niveau === niveau && eleve.serie === serie).sort(parNom);
    return {
      cle,
      niveau,
      serie,
      nombre: membres.length,
      eleves: membres.slice(0, limites[cle] ?? PAR_GROUPE),
    };
  };
  return [
    ...NIVEAUX.flatMap((niveau) =>
      niveauADesSeries(niveau)
        ? [...ORDRE_SERIES, null].map((serie) => groupe(`${niveau}-${serie ?? SANS}`, niveau, serie))
        : [groupe(niveau, niveau, null)],
    ),
    groupe(SANS, null, null),
  ].filter(({ nombre }) => nombre > 0);
}

export function organiserEleves(eleves: LigneEleve[], demande: DemandeListe): ListeEleves {
  const cherches = eleves.filter((eleve) => correspond(eleve, demande.recherche));
  const duNiveau = cherches.filter((eleve) => dansNiveau(eleve, demande.niveau));
  const trouves = duNiveau.filter((eleve) => dansSerie(eleve, demande.serie));
  return {
    total: eleves.length,
    trouves: trouves.length,
    tousNiveaux: cherches.length,
    niveaux: [...NIVEAUX, SANS as typeof SANS].map((id) => ({
      id,
      nombre: cherches.filter((eleve) => dansNiveau(eleve, id)).length,
    })),
    series: [...ORDRE_SERIES, SANS as typeof SANS]
      .map((id) => ({ id, nombre: duNiveau.filter((eleve) => dansSerie(eleve, id)).length }))
      .filter(({ id, nombre }) => nombre > 0 || id === demande.serie),
    groupes: grouper(trouves, demande.limites),
  };
}
