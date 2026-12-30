import { figerParcours, lireParcours, memeParcours, type Parcours } from "@/lib/account/parcours";
import { isProfile } from "@/lib/sync/merge";
import type { Store } from "@/lib/server/store";
import { niveauADesSeries } from "@/lib/types";

/**
 * Changement de classe d'un élève, réservé à l'administrateur (erreur à
 * l'inscription, passage en classe supérieure). L'élève, lui, ne peut pas
 * changer son niveau (voir `lib/account/parcours.ts`).
 *
 * La recherche se fait par adresse exacte : pas de liste des élèves, qui sont
 * souvent mineurs.
 */
export interface Eleve {
  id: string;
  email: string;
  prenom: string;
  /** `null` : l'élève n'a pas encore choisi son niveau. */
  parcours: Parcours | null;
}

export class EleveError extends Error {}

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i;

/** Compte ayant exactement cette adresse, ou `null`. */
export async function chercherEleve(
  adresse: string,
  config: { url: string; serviceKey: string },
  store: Pick<Store, "getProfil">,
  fetcher: typeof fetch = fetch,
): Promise<Eleve | null> {
  const email = adresse.trim().toLowerCase();
  if (!EMAIL.test(email)) throw new EleveError("Écris l'adresse e-mail complète de l'élève.");

  const response = await fetcher(
    `${config.url}/auth/v1/admin/users?per_page=50&filter=${encodeURIComponent(email)}`,
    {
      headers: {
        apikey: config.serviceKey,
        ...(config.serviceKey.startsWith("eyJ")
          ? { Authorization: `Bearer ${config.serviceKey}` }
          : {}),
      },
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    },
  );
  if (!response.ok) {
    console.warn(JSON.stringify({ scope: "admin", etape: "recherche", status: response.status }));
    throw new EleveError("Recherche impossible pour le moment. Réessaie dans un instant.");
  }
  const body = (await response.json()) as { users?: { id: string; email?: string }[] };
  // Le filtre de Supabase accepte les adresses proches : on veut la bonne.
  const compte = body.users?.find((user) => user.email?.toLowerCase() === email);
  if (!compte) return null;

  const profil = await store.getProfil(compte.id);
  return {
    id: compte.id,
    email,
    prenom: isProfile(profil) && typeof profil.prenom === "string" ? profil.prenom : "",
    parcours: lireParcours(profil),
  };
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
