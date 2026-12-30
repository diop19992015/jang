import { lireParcours, dansParcours, type Parcours } from "@/lib/account/parcours";
import { elevesParId, touteLaTable, type Config, type Eleve } from "@/lib/admin/eleves";
import { clesCompte } from "@/lib/ai/quota";
import { mesAvis } from "@/lib/avis/avis";
import type { Avis } from "@/lib/avis/types";
import { isProfile, normalizeNotes, normalizeProgress } from "@/lib/sync/merge";
import type { PaymentStatus, Store } from "@/lib/server/store";
import type { ChapterMeta, NiveauId, StatutChapitre } from "@/lib/types";

/**
 * Tout ce que l'application sait d'un élève, pour l'administrateur. Serveur
 * uniquement. Jamais de jeton, de code ni de référence de paiement ; du
 * bloc-notes, personnel, on ne montre que le nombre de notes.
 */
export interface FicheEleve {
  eleve: Eleve;
  profil: ProfilFiche | null;
  /** `null` dans une rubrique : lecture impossible pour le moment. */
  paiements: PaiementFiche[] | null;
  travail: TravailFiche | null;
  assistant: { jour: number; mois: number } | null;
  avis: Avis[] | null;
}

export interface ProfilFiche {
  /** Connu même quand la série du lycéen reste à préciser. */
  niveau: NiveauId;
  examen: string | null;
  dateExamen: string | null;
  objectif: string | null;
  choisiLe: string | null;
}

export interface PaiementFiche {
  id: string;
  offre: string;
  montant: number;
  devise: string;
  jours: number;
  fournisseur: string;
  statut: PaymentStatus;
  creeLe: string;
  payeLe: string | null;
}

export interface ChapitreFiche {
  id: string;
  titre: string;
  statut: StatutChapitre;
  revise: boolean;
  quiz: { score: number; total: number } | null;
  /** Dernière visite ou dernier quiz. */
  vuLe: string | null;
}

export interface TravailFiche {
  synchroniseLe: string | null;
  maitrises: number;
  enCours: number;
  revises: number;
  /** Chapitres maîtrisés du programme de sa classe ; `null` : classe à choisir. */
  programme: { maitrises: number; total: number } | null;
  joursEtude: number;
  dernierJour: string | null;
  quiz: number;
  /** Moyenne des derniers quiz, sur 100. */
  moyenneQuiz: number | null;
  /** Chapitres ouverts, du plus récent au plus ancien. */
  chapitres: ChapitreFiche[];
  notes: number;
}

type Chapitre = Pick<ChapterMeta, "id" | "titre" | "niveau" | "series">;

export function resumerTravail(
  donnees: Awaited<ReturnType<Store["getUserData"]>>,
  parcours: Parcours | null,
  chapitres: Chapitre[],
): TravailFiche {
  const progression = normalizeProgress(donnees.progress?.valeur);
  const titres = new Map(chapitres.map((chapitre) => [chapitre.id, chapitre.titre]));
  const programme = parcours && chapitres.filter((chapitre) => dansParcours(chapitre, parcours));
  const statuts = Object.values(progression.statuts);
  const notesQuiz = Object.values(progression.quiz).filter((quiz) => quiz.total > 0);
  const jours = [...progression.jours].sort();
  const ids = new Set([
    ...Object.keys(progression.statuts).filter((id) => progression.statuts[id] !== "a-faire"),
    ...Object.keys(progression.visites),
    ...Object.keys(progression.quiz),
    ...progression.revisions,
  ]);

  return {
    synchroniseLe: donnees.progress?.updatedAt ?? null,
    maitrises: statuts.filter((statut) => statut === "maitrise").length,
    enCours: statuts.filter((statut) => statut === "en-cours").length,
    revises: progression.revisions.length,
    programme: programme && {
      maitrises: programme.filter(({ id }) => progression.statuts[id] === "maitrise").length,
      total: programme.length,
    },
    joursEtude: jours.length,
    dernierJour: jours.at(-1) ?? null,
    quiz: notesQuiz.length,
    moyenneQuiz: notesQuiz.length
      ? Math.round((notesQuiz.reduce((somme, { score, total }) => somme + score / total, 0) / notesQuiz.length) * 100)
      : null,
    chapitres: [...ids]
      .map((id) => {
        const quiz = progression.quiz[id];
        return {
          id,
          titre: titres.get(id) ?? id,
          statut: progression.statuts[id] ?? "a-faire",
          revise: progression.revisions.includes(id),
          quiz: quiz ? { score: quiz.score, total: quiz.total } : null,
          vuLe: [progression.visites[id], quiz?.at].filter(Boolean).sort().at(-1) ?? null,
        };
      })
      .sort((a, b) => (b.vuLe ?? "").localeCompare(a.vuLe ?? "") || a.titre.localeCompare(b.titre, "fr")),
    notes: normalizeNotes(donnees.notes?.valeur).notes.length,
  };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

interface LignePaiement {
  id: string;
  offre: string;
  montant: number;
  devise: string;
  jours: number;
  fournisseur: string;
  statut: PaymentStatus;
  created_at: string;
  paye_le: string | null;
}

/** Fiche complète, ou `null` si le compte n'existe pas (ou plus). */
export async function lireFiche(
  id: string,
  config: Config,
  store: Pick<Store, "getProfil" | "getSubscriptionEnd" | "getUserData">,
  chapitres: Chapitre[],
  fetcher: typeof fetch = fetch,
  maintenant = new Date(),
): Promise<FicheEleve | null> {
  if (!UUID.test(id)) return null;
  const [eleve] = (await elevesParId([id], config, store, fetcher)).values();
  if (!eleve) return null;

  // Une rubrique en panne n'empêche pas de lire les autres.
  const ouNull = <T>(lecture: Promise<T>): Promise<T | null> => lecture.catch(() => null);
  const cles = clesCompte(id, maintenant);
  const [donnees, paiements, compteurs, avis] = await Promise.all([
    ouNull(store.getUserData(id)),
    ouNull(
      touteLaTable<LignePaiement>(
        "payments?select=id,offre,montant,devise,jours,fournisseur,statut,created_at,paye_le" +
          `&user_id=eq.${id}&order=created_at.desc,id`,
        (ligne) => ligne.id,
        config,
        fetcher,
      ),
    ),
    ouNull(
      touteLaTable<{ cle: string; compte: number }>(
        `ai_quota?select=cle,compte&cle=in.(${encodeURIComponent(`"${cles.jour}","${cles.mois}"`)})&order=cle`,
        (ligne) => ligne.cle,
        config,
        fetcher,
      ),
    ),
    ouNull(mesAvis(id, config, fetcher)),
  ]);
  const profil = donnees?.profile?.valeur;
  const compteur = (cle: string) => compteurs?.find((ligne) => ligne.cle === cle)?.compte ?? 0;

  return {
    eleve,
    profil: isProfile(profil)
      ? {
          niveau: profil.niveau,
          examen: profil.examen ?? null,
          dateExamen: profil.dateExamen ?? null,
          objectif: profil.objectif ?? null,
          choisiLe: profil.createdAt ?? null,
        }
      : null,
    paiements:
      paiements?.map((ligne) => ({
        id: ligne.id,
        offre: ligne.offre,
        montant: ligne.montant,
        devise: ligne.devise,
        jours: ligne.jours,
        fournisseur: ligne.fournisseur,
        statut: ligne.statut,
        creeLe: ligne.created_at,
        payeLe: ligne.paye_le,
      })) ?? null,
    travail: donnees && resumerTravail(donnees, lireParcours(profil), chapitres),
    assistant: compteurs && { jour: compteur(cles.jour), mois: compteur(cles.mois) },
    avis,
  };
}
