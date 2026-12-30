import { lireNumero, numeroEleve } from "@/lib/account/numero";
import { figerParcours, lireParcours, memeParcours, type Parcours } from "@/lib/account/parcours";
import { isProfile } from "@/lib/sync/merge";
import type { Store } from "@/lib/server/store";
import { niveauADesSeries } from "@/lib/types";

/**
 * Changement de classe d'un élève, réservé à l'administrateur (erreur à
 * l'inscription, passage en classe supérieure). L'élève, lui, ne peut pas
 * changer son niveau (voir `lib/account/parcours.ts`).
 *
 * Beaucoup d'élèves portent le même nom : la fiche réunit ce qui les
 * distingue. Tout vient de ce que le compte contient déjà ; rien de plus n'est
 * demandé aux élèves, souvent mineurs, et rien ne s'affiche sans recherche.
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
  connexion: string;
  inscritLe: string | null;
  vuLe: string | null;
  premiumJusquAu: string | null;
  /** `null` : l'élève n'a pas encore choisi son niveau. */
  parcours: Parcours | null;
}

export class EleveError extends Error {}

export interface Recherche {
  eleves: Eleve[];
  /** D'autres élèves correspondent : la recherche doit être précisée. */
  incomplete: boolean;
}

interface Compte {
  id: string;
  email?: string;
  phone?: string;
  created_at?: string;
  last_sign_in_at?: string;
  app_metadata?: { provider?: string };
  user_metadata?: { full_name?: unknown; name?: unknown };
}

const MAX = 20;
const CONNEXIONS: Record<string, string> = { google: "Google", apple: "Apple" };

function texte(...valeurs: unknown[]): string {
  const trouve = valeurs.find((v) => typeof v === "string" && v.trim());
  return typeof trouve === "string" ? trouve.trim().slice(0, 120) : "";
}

type Config = { url: string; serviceKey: string };
type Fiches = Pick<Store, "getProfil" | "getSubscriptionEnd">;

async function lire<T>(chemin: string, config: Config, fetcher: typeof fetch): Promise<T | null> {
  const response = await fetcher(`${config.url}${chemin}`, {
    headers: {
      apikey: config.serviceKey,
      ...(config.serviceKey.startsWith("eyJ") ? { Authorization: `Bearer ${config.serviceKey}` } : {}),
    },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (response.status === 404) return null;
  if (!response.ok) {
    console.warn(JSON.stringify({ scope: "admin", etape: "recherche", status: response.status }));
    throw new EleveError("Recherche impossible pour le moment. Réessaie dans un instant.");
  }
  return (await response.json()) as T;
}

async function ficheEleve(compte: Compte, store: Fiches): Promise<Eleve> {
  const [profil, premiumJusquAu] = await Promise.all([
    store.getProfil(compte.id),
    store.getSubscriptionEnd(compte.id),
  ]);
  return {
    id: compte.id,
    numero: numeroEleve(compte.id),
    nom: texte(compte.user_metadata?.full_name, compte.user_metadata?.name),
    prenom: isProfile(profil) ? texte(profil.prenom) : "",
    email: texte(compte.email, compte.phone),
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

/** Élèves trouvés par nom, adresse e-mail (même incomplète) ou numéro d'élève. */
export async function chercherEleves(
  saisie: string,
  config: Config,
  store: Fiches,
  fetcher: typeof fetch = fetch,
): Promise<Recherche> {
  const demande = saisie.trim();
  if (demande.length < 3) throw new EleveError("Écris au moins 3 caractères.");

  let comptes: Compte[];
  const numero = lireNumero(demande);
  if (numero) {
    const lignes = await lire<{ id: string }[]>(
      `/rest/v1/profiles?select=id&limit=${MAX}` +
        `&id=gte.${numero}-0000-0000-0000-000000000000&id=lte.${numero}-ffff-ffff-ffff-ffffffffffff`,
      config,
      fetcher,
    );
    const trouves = await Promise.all(
      (lignes ?? []).map((ligne) => lire<Compte>(`/auth/v1/admin/users/${ligne.id}`, config, fetcher)),
    );
    comptes = trouves.filter((compte) => compte !== null);
  } else {
    // Les adresses sont enregistrées en minuscules ; les noms se cherchent
    // sans tenir compte des majuscules.
    const reponse = await lire<{ users?: Compte[] }>(
      `/auth/v1/admin/users?per_page=${MAX + 1}&filter=${encodeURIComponent(demande.toLowerCase())}`,
      config,
      fetcher,
    );
    comptes = reponse?.users ?? [];
  }

  const eleves = await Promise.all(comptes.slice(0, MAX).map((compte) => ficheEleve(compte, store)));
  return { eleves, incomplete: comptes.length > MAX };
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
    throw new EleveError("La classe de cet élève vient de changer. Relance la recherche.");
  }
  if (memeParcours(actuel, apres)) throw new EleveError("L'élève est déjà dans cette classe.");

  await store.putUserData(demande.id, "profile", figerParcours(profil, apres));
  return apres;
}
