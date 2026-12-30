import { numeroEleve } from "@/lib/account/numero";
import { figerParcours, lireParcours, memeParcours, type Parcours } from "@/lib/account/parcours";
import type { LigneEleve } from "@/lib/admin/groupes-eleves";
import { isProfile } from "@/lib/sync/merge";
import type { Store } from "@/lib/server/store";
import { niveauADesSeries } from "@/lib/types";

/**
 * Comptes des élèves, réservés à l'administrateur : liste complète, identité
 * et changement de classe (erreur à l'inscription, passage en classe
 * supérieure). L'élève, lui, ne peut pas changer son niveau (voir
 * `lib/account/parcours.ts`).
 *
 * Beaucoup d'élèves portent le même nom : la fiche réunit ce qui les
 * distingue. Tout vient de ce que le compte contient déjà ; rien de plus n'est
 * demandé aux élèves, souvent mineurs. Serveur uniquement : chaque page ou
 * action qui s'en sert vérifie d'abord la session de l'administrateur.
 */
export interface Eleve {
  id: string;
  /** Voir `numeroEleve` : le même que dans la page Compte de l'élève. */
  numero: string;
  /** Nom complet donné par Google ou Apple. */
  nom: string;
  /** Prénom écrit par l'élève dans l'application. */
  prenom: string;
  email: string;
  telephone: string;
  /** L'adresse ou le numéro a été vérifié (code reçu, Google ou Apple). */
  confirme: boolean;
  connexion: string;
  inscritLe: string | null;
  vuLe: string | null;
  premiumJusquAu: string | null;
  /** `null` : l'élève n'a pas encore choisi son niveau. */
  parcours: Parcours | null;
}

export class EleveError extends Error {}

interface Compte {
  id: string;
  email?: string;
  phone?: string;
  created_at?: string;
  last_sign_in_at?: string;
  email_confirmed_at?: string | null;
  phone_confirmed_at?: string | null;
  app_metadata?: { provider?: string };
  user_metadata?: { full_name?: unknown; name?: unknown };
}

const CONNEXIONS: Record<string, string> = { google: "Google", apple: "Apple" };

function texte(...valeurs: unknown[]): string {
  const trouve = valeurs.find((v) => typeof v === "string" && v.trim());
  return typeof trouve === "string" ? trouve.trim().slice(0, 120) : "";
}

export type Config = { url: string; serviceKey: string };
type Fiches = Pick<Store, "getProfil" | "getSubscriptionEnd">;

async function appeler(
  chemin: string,
  config: Config,
  fetcher: typeof fetch,
  entetes: Record<string, string> = {},
): Promise<Response> {
  const response = await fetcher(`${config.url}${chemin}`, {
    headers: {
      apikey: config.serviceKey,
      ...(config.serviceKey.startsWith("eyJ") ? { Authorization: `Bearer ${config.serviceKey}` } : {}),
      ...entetes,
    },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok && response.status !== 404) {
    console.warn(JSON.stringify({ scope: "admin", etape: "eleves", status: response.status }));
    throw new EleveError("Élèves indisponibles pour le moment. Réessaie dans un instant.");
  }
  return response;
}

async function lire<T>(chemin: string, config: Config, fetcher: typeof fetch): Promise<T | null> {
  const response = await appeler(chemin, config, fetcher);
  return response.status === 404 ? null : ((await response.json()) as T);
}

/** Lignes demandées par requête : Supabase peut en renvoyer moins. */
const LOT = 1000;
const REQUETES_A_LA_FOIS = 5;

/**
 * Lit toutes les pages. Supabase limite le nombre de lignes par réponse : la
 * taille réelle est celle de la première page, et la lecture continue jusqu'au
 * total annoncé. Une ligne reçue deux fois (inscription pendant la lecture)
 * n'est comptée qu'une fois.
 */
async function toutLire<T>(
  lirePage: (numero: number, taille: number) => Promise<{ lignes: T[]; total: number | null }>,
  cle: (ligne: T) => string,
): Promise<T[]> {
  const lues = new Map<string, T>();
  const ajouter = (lignes: T[]) => lignes.forEach((ligne) => lues.set(cle(ligne), ligne));

  const premiere = await lirePage(0, LOT);
  ajouter(premiere.lignes);
  const taille = premiere.lignes.length;
  if (taille === 0) return [];

  let numero = 1;
  const pages = Math.ceil((premiere.total ?? 0) / taille);
  while (numero < pages) {
    const numeros = Array.from({ length: Math.min(REQUETES_A_LA_FOIS, pages - numero) }, (_, i) => numero + i);
    const lot = await Promise.all(numeros.map((n) => lirePage(n, taille)));
    lot.forEach((page) => ajouter(page.lignes));
    numero += numeros.length;
  }
  while (lues.size < (premiere.total ?? Number.POSITIVE_INFINITY)) {
    const avant = lues.size;
    ajouter((await lirePage(numero, taille)).lignes);
    numero += 1;
    if (lues.size === avant) break;
  }
  return [...lues.values()];
}

/** Toutes les lignes d'une table ; `requete` fixe les colonnes, le filtre et l'ordre. */
export function touteLaTable<T>(
  requete: string,
  cle: (ligne: T) => string,
  config: Config,
  fetcher: typeof fetch = fetch,
): Promise<T[]> {
  return toutLire<T>(async (numero, taille) => {
    const response = await appeler(
      `/rest/v1/${requete}&limit=${taille}&offset=${numero * taille}`,
      config,
      fetcher,
      { Prefer: "count=exact" },
    );
    if (response.status === 404) throw new EleveError("Élèves indisponibles pour le moment.");
    // « 0-999/3456 » : le total est après la barre.
    const total = Number(response.headers.get("content-range")?.split("/")[1] || Number.NaN);
    return { lignes: (await response.json()) as T[], total: Number.isFinite(total) ? total : null };
  }, cle);
}

function tousLesComptes(config: Config, fetcher: typeof fetch): Promise<Compte[]> {
  return toutLire<Compte>(
    async (numero, taille) => {
      const response = await appeler(
        `/auth/v1/admin/users?page=${numero + 1}&per_page=${taille}`,
        config,
        fetcher,
      );
      if (response.status === 404) throw new EleveError("Élèves indisponibles pour le moment.");
      const total = Number(response.headers.get("x-total-count") || Number.NaN);
      const corps = (await response.json()) as { users?: Compte[] };
      return { lignes: corps.users ?? [], total: Number.isFinite(total) ? total : null };
    },
    (compte) => compte.id,
  );
}

/** Tous les élèves inscrits, y compris sans niveau, sans série ou sans e-mail. */
export async function tousLesEleves(
  config: Config,
  fetcher: typeof fetch = fetch,
  maintenant = Date.now(),
): Promise<LigneEleve[]> {
  const [comptes, profils, abonnements] = await Promise.all([
    tousLesComptes(config, fetcher),
    touteLaTable<{ user_id: string; valeur: unknown }>(
      "user_data?select=user_id,valeur&cle=eq.profile&order=user_id",
      (ligne) => ligne.user_id,
      config,
      fetcher,
    ),
    touteLaTable<{ user_id: string; actif_jusqu_au: string }>(
      "subscriptions?select=user_id,actif_jusqu_au&order=user_id",
      (ligne) => ligne.user_id,
      config,
      fetcher,
    ),
  ]);
  const profilDe = new Map(profils.map((ligne) => [ligne.user_id, ligne.valeur]));
  const finDe = new Map(abonnements.map((ligne) => [ligne.user_id, Date.parse(ligne.actif_jusqu_au)]));
  return comptes.map((compte) => {
    const profil = profilDe.get(compte.id);
    return {
      id: compte.id,
      numero: numeroEleve(compte.id),
      ...coordonnees(compte),
      prenom: isProfile(profil) ? texte(profil.prenom) : "",
      premium: (finDe.get(compte.id) ?? 0) > maintenant,
      niveau: isProfile(profil) ? profil.niveau : null,
      serie: lireParcours(profil)?.serie ?? null,
    };
  });
}

/** La recherche et les filtres réutilisent la même lecture pendant ce temps. */
const DUREE_LISTE = 60_000;
let derniereListe: { luLe: number; eleves: Promise<LigneEleve[]> } | null = null;

export function listeEnMemoire(config: Config, relire: boolean): Promise<LigneEleve[]> {
  if (!relire && derniereListe && Date.now() - derniereListe.luLe < DUREE_LISTE) return derniereListe.eleves;
  const lecture = { luLe: Date.now(), eleves: tousLesEleves(config) };
  derniereListe = lecture;
  // Une lecture en panne n'est pas gardée.
  lecture.eleves.catch(() => {
    if (derniereListe === lecture) derniereListe = null;
  });
  return lecture.eleves;
}

/** Après un changement de classe, la prochaine liste est relue. */
export function oublierListe(): void {
  derniereListe = null;
}

function coordonnees(compte: Compte): Pick<Eleve, "nom" | "email" | "telephone"> {
  return {
    nom: texte(compte.user_metadata?.full_name, compte.user_metadata?.name),
    email: texte(compte.email),
    telephone: texte(compte.phone),
  };
}

async function ficheEleve(compte: Compte, store: Fiches): Promise<Eleve> {
  const [profil, premiumJusquAu] = await Promise.all([
    store.getProfil(compte.id),
    store.getSubscriptionEnd(compte.id),
  ]);
  return {
    id: compte.id,
    numero: numeroEleve(compte.id),
    ...coordonnees(compte),
    prenom: isProfile(profil) ? texte(profil.prenom) : "",
    confirme: Boolean(compte.email_confirmed_at || compte.phone_confirmed_at),
    connexion: CONNEXIONS[compte.app_metadata?.provider ?? ""] ?? "Code",
    inscritLe: compte.created_at ?? null,
    vuLe: compte.last_sign_in_at ?? null,
    premiumJusquAu,
    parcours: lireParcours(profil),
  };
}

/** Fiches des élèves demandés ; un compte supprimé est simplement absent. */
export async function elevesParId(
  ids: string[],
  config: Config,
  store: Fiches,
  fetcher: typeof fetch = fetch,
): Promise<Map<string, Eleve>> {
  const fiches = await Promise.all(
    [...new Set(ids)].map(async (id) => {
      const compte = await lire<Compte>(`/auth/v1/admin/users/${encodeURIComponent(id)}`, config, fetcher);
      return compte ? ficheEleve(compte, store) : null;
    }),
  );
  return new Map(fiches.filter((fiche) => fiche !== null).map((fiche) => [fiche.id, fiche]));
}

/** Enregistre la nouvelle classe ; tout le reste du profil est gardé. */
export async function changerClasse(
  demande: { id: string; avant: Parcours; niveau: unknown; serie: unknown },
  store: Pick<Store, "getProfil" | "putUserData">,
): Promise<Parcours> {
  const apres = lireParcours({ niveau: demande.niveau, serie: demande.serie });
  if (!apres) {
    throw new EleveError(
      typeof demande.niveau === "string" && niveauADesSeries(demande.niveau as Parcours["niveau"])
        ? "Choisis aussi la série."
        : "Choisis un niveau.",
    );
  }

  const profil = await store.getProfil(demande.id);
  const actuel = lireParcours(profil);
  if (!actuel || !isProfile(profil)) {
    throw new EleveError("Cet élève n'a pas encore choisi son niveau : il le fera lui-même.");
  }
  if (!memeParcours(actuel, demande.avant)) {
    throw new EleveError("La classe de cet élève vient de changer. Recharge la page.");
  }
  if (memeParcours(actuel, apres)) throw new EleveError("L'élève est déjà dans cette classe.");

  await store.putUserData(demande.id, "profile", figerParcours(profil, apres));
  return apres;
}
