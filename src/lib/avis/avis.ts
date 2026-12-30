import {
  AVIS_MAX,
  AVIS_MIN,
  AVIS_PAR_JOUR,
  lirePageAvis,
  lireType,
  type Avis,
} from "@/lib/avis/types";

/**
 * Avis des élèves et réponses, dans la table `avis` (supabase/avis.sql).
 * Serveur uniquement : la clé service_role contourne RLS, donc chaque lecture
 * pour un élève filtre sur son identifiant.
 */
export class AvisError extends Error {
  constructor(
    message: string,
    readonly status = 503,
  ) {
    super(message);
    this.name = "AvisError";
  }
}

type Config = { url: string; serviceKey: string };

interface Ligne {
  id: number;
  user_id: string;
  type: string;
  message: string;
  page: string | null;
  cree_le: string;
  reponse: string | null;
  repondu_le: string | null;
  lue_le: string | null;
}

const COLONNES = "id,user_id,type,message,page,cree_le,reponse,repondu_le,lue_le";
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

function versAvis(ligne: Ligne): Avis {
  return {
    id: ligne.id,
    type: lireType(ligne.type) ?? "autre",
    message: ligne.message,
    page: lirePageAvis(ligne.page),
    creeLe: ligne.cree_le,
    reponse: ligne.reponse,
    reponduLe: ligne.repondu_le,
    lueLe: ligne.lue_le,
  };
}

function eleve(userId: string): string {
  if (!UUID.test(userId)) throw new AvisError("Élève invalide.", 400);
  return userId;
}

async function requete<T>(
  config: Config,
  fetcher: typeof fetch,
  parametres: string,
  init: { method?: "POST" | "PATCH"; body?: unknown } = {},
): Promise<T> {
  const response = await fetcher(`${config.url}/rest/v1/avis${parametres}`, {
    method: init.method ?? "GET",
    headers: {
      apikey: config.serviceKey,
      ...(config.serviceKey.startsWith("eyJ") ? { Authorization: `Bearer ${config.serviceKey}` } : {}),
      "Content-Type": "application/json",
      ...(init.method ? { Prefer: "return=representation" } : {}),
    },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    // Jamais le texte de l'avis dans les journaux.
    console.warn(JSON.stringify({ scope: "avis", status: response.status }));
    throw new AvisError("Service indisponible pour le moment. Réessaie dans un instant.");
  }
  return (await response.json()) as T;
}

/** Texte écrit par l'élève ou l'administrateur, borné. */
function texte(valeur: unknown, min: number): string {
  const propre = typeof valeur === "string" ? valeur.trim() : "";
  if (propre.length < min) throw new AvisError("Écris un peu plus : le message est trop court.", 400);
  if (propre.length > AVIS_MAX) throw new AvisError(`Message trop long (${AVIS_MAX} caractères maximum).`, 400);
  return propre;
}

export async function envoyerAvis(
  userId: string,
  demande: { type?: unknown; message?: unknown; page?: unknown },
  config: Config,
  fetcher: typeof fetch = fetch,
  now = Date.now(),
): Promise<Avis> {
  const type = lireType(demande.type);
  if (!type) throw new AvisError("Choisis le sujet de ton message.", 400);
  const message = texte(demande.message, AVIS_MIN);

  const depuis = new Date(now - 24 * 60 * 60 * 1000).toISOString();
  const recents = await requete<{ id: number }[]>(
    config,
    fetcher,
    `?select=id&user_id=eq.${eleve(userId)}&cree_le=gte.${depuis}&limit=${AVIS_PAR_JOUR}`,
  );
  if (recents.length >= AVIS_PAR_JOUR) {
    throw new AvisError("Tu as déjà envoyé plusieurs messages aujourd'hui. Reviens demain.", 429);
  }

  const [ligne] = await requete<Ligne[]>(config, fetcher, `?select=${COLONNES}`, {
    method: "POST",
    body: { user_id: userId, type, message, page: lirePageAvis(demande.page) },
  });
  return versAvis(ligne);
}

/** Avis d'un élève, du plus récent au plus ancien. */
export async function mesAvis(userId: string, config: Config, fetcher: typeof fetch = fetch): Promise<Avis[]> {
  const lignes = await requete<Ligne[]>(
    config,
    fetcher,
    `?select=${COLONNES}&user_id=eq.${eleve(userId)}&order=cree_le.desc&limit=50`,
  );
  return lignes.map(versAvis);
}

/** Réponses que l'élève n'a pas encore ouvertes. */
export async function reponsesNonLues(
  userId: string,
  config: Config,
  fetcher: typeof fetch = fetch,
): Promise<number> {
  const lignes = await requete<{ id: number }[]>(
    config,
    fetcher,
    `?select=id&user_id=eq.${eleve(userId)}&reponse=not.is.null&lue_le=is.null&limit=50`,
  );
  return lignes.length;
}

export async function marquerLues(userId: string, config: Config, fetcher: typeof fetch = fetch): Promise<void> {
  await requete(config, fetcher, `?select=id&user_id=eq.${eleve(userId)}&reponse=not.is.null&lue_le=is.null`, {
    method: "PATCH",
    body: { lue_le: new Date().toISOString() },
  });
}

export interface PageAvis {
  avis: (Avis & { userId: string })[];
  suite: boolean;
}

export const AVIS_PAR_PAGE = 20;

/** Avis de tous les élèves, pour l'administrateur. */
export async function tousLesAvis(
  filtre: { sansReponse: boolean; page: number },
  config: Config,
  fetcher: typeof fetch = fetch,
): Promise<PageAvis> {
  const page = Number.isSafeInteger(filtre.page) && filtre.page > 0 ? Math.min(filtre.page, 1000) : 1;
  const lignes = await requete<Ligne[]>(
    config,
    fetcher,
    `?select=${COLONNES}&order=cree_le.desc,id.desc&limit=${AVIS_PAR_PAGE + 1}&offset=${(page - 1) * AVIS_PAR_PAGE}` +
      (filtre.sansReponse ? "&reponse=is.null" : ""),
  );
  return {
    avis: lignes.slice(0, AVIS_PAR_PAGE).map((ligne) => ({ ...versAvis(ligne), userId: ligne.user_id })),
    suite: lignes.length > AVIS_PAR_PAGE,
  };
}

/** Enregistre (ou corrige) la réponse ; l'élève la verra comme nouvelle. */
export async function repondreAvis(
  id: unknown,
  reponse: unknown,
  config: Config,
  fetcher: typeof fetch = fetch,
): Promise<Avis> {
  if (!Number.isSafeInteger(id) || Number(id) <= 0) throw new AvisError("Avis invalide.", 400);
  const message = texte(reponse, 1);
  const [ligne] = await requete<Ligne[]>(config, fetcher, `?select=${COLONNES}&id=eq.${id}`, {
    method: "PATCH",
    body: { reponse: message, repondu_le: new Date().toISOString(), lue_le: null },
  });
  if (!ligne) throw new AvisError("Cet avis n'existe plus : l'élève a supprimé son compte.", 404);
  return versAvis(ligne);
}
