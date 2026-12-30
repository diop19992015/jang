import type { Instantane } from "@/lib/supervision/donnees";

/**
 * Santé des services et alertes, calculées à partir d'un instantané.
 * Fonctions pures : testées sans serveur ni base.
 */

export type Niveau = "ok" | "attention" | "critique";

export interface Service {
  id: "base" | "gemini" | "deepseek" | "paiements" | "serveur" | "comptes";
  nom: string;
  niveau: Niveau;
  etat: string;
  detail: string;
}

export interface Alerte {
  niveau: Exclude<Niveau, "ok">;
  message: string;
  lien?: string;
}

export interface Contexte {
  base: { ok: boolean; latenceMs: number | null; memoire: boolean };
  geminiConfigure: boolean;
  deepseekConfigure: boolean;
  paiement: "wave" | "paydunya" | "simulation" | null;
  /** Fournisseur branché sur son environnement de test (aucun vrai paiement). */
  paiementTest?: boolean;
  /** Questions par minute acceptées par Gemini (voir GEMINI_LIMITE_MINUTE). */
  geminiParMinute: number;
}

const pire = (a: Niveau, b: Niveau): Niveau =>
  a === "critique" || b === "critique"
    ? "critique"
    : a === "attention" || b === "attention"
      ? "attention"
      : "ok";

function fournisseur(
  nom: string,
  id: "gemini" | "deepseek",
  configure: boolean,
  appels: number,
  erreurs: number,
): Service {
  if (!configure) {
    return {
      id,
      nom,
      niveau: "attention",
      etat: "Non configuré",
      detail: "Clé ou réglage absent.",
    };
  }
  if (appels === 0) {
    return {
      id,
      nom,
      niveau: "ok",
      etat: "Prêt",
      detail: "Aucune question ces 15 dernières minutes.",
    };
  }
  const taux = erreurs / appels;
  const niveau: Niveau =
    taux > 0.5 ? "critique" : taux > 0.1 ? "attention" : "ok";
  return {
    id,
    nom,
    niveau,
    etat:
      niveau === "ok"
        ? "Opérationnel"
        : niveau === "attention"
          ? "Dégradé"
          : "En panne",
    detail: `${appels} question${appels > 1 ? "s" : ""} en 15 min, ${Math.round(taux * 100)} % en erreur.`,
  };
}

export function evaluer(
  instantane: Instantane,
  contexte: Contexte,
): { services: Service[]; alertes: Alerte[] } {
  const { base } = contexte;
  const services: Service[] = [];

  // Base de données
  if (!base.ok) {
    services.push({
      id: "base",
      nom: "Base de données",
      niveau: "critique",
      etat: "Injoignable",
      detail:
        "Supabase ne répond pas : comptes, quotas et paiements sont touchés.",
    });
  } else if (base.memoire) {
    services.push({
      id: "base",
      nom: "Base de données",
      niveau: "attention",
      etat: "Mémoire locale",
      detail:
        "Supabase n'est pas configuré : rien n'est conservé au redémarrage.",
    });
  } else {
    const latence = base.latenceMs ?? 0;
    const niveau: Niveau =
      latence > 1500 ? "critique" : latence > 500 ? "attention" : "ok";
    services.push({
      id: "base",
      nom: "Base de données",
      niveau,
      etat: niveau === "ok" ? "Opérationnelle" : "Lente",
      detail: `Réponse en ${latence} ms.`,
    });
  }

  const { ia } = instantane;
  services.push(
    fournisseur(
      "Gemini",
      "gemini",
      contexte.geminiConfigure,
      ia.gemini15,
      ia.geminiErreurs15,
    ),
  );
  services.push(
    fournisseur(
      "DeepSeek",
      "deepseek",
      contexte.deepseekConfigure,
      ia.deepseek15,
      ia.deepseekErreurs15,
    ),
  );

  // Paiements
  const { paiements } = instantane;
  const reel =
    (contexte.paiement === "wave" || contexte.paiement === "paydunya") &&
    !contexte.paiementTest;
  let niveauPaiement: Niveau = reel ? "ok" : "attention";
  const detailsPaiement: string[] = [];
  if (contexte.paiement === null)
    detailsPaiement.push("Aucun moyen de paiement configuré.");
  if (contexte.paiement === "simulation")
    detailsPaiement.push("Mode simulation : aucun vrai paiement.");
  if (contexte.paiementTest)
    detailsPaiement.push("Mode test du fournisseur : aucun vrai paiement.");
  if (paiements.bloques > 0) {
    niveauPaiement = pire(niveauPaiement, "attention");
    detailsPaiement.push(
      `${paiements.bloques} paiement(s) en attente depuis plus de 30 min.`,
    );
  }
  if (paiements.echouesJour >= 5) {
    niveauPaiement = pire(niveauPaiement, "attention");
    detailsPaiement.push(
      `${paiements.echouesJour} paiements échoués aujourd'hui.`,
    );
  }
  services.push({
    id: "paiements",
    nom:
      contexte.paiement === "paydunya"
        ? "Paiements PayDunya"
        : contexte.paiement === "wave"
          ? "Paiements Wave"
          : "Paiements",
    niveau: niveauPaiement,
    etat: contexte.paiementTest
      ? "Mode test"
      : reel
        ? niveauPaiement === "ok"
          ? "Opérationnel"
          : "À vérifier"
        : contexte.paiement === "simulation"
          ? "Simulation"
          : "Non configuré",
    detail:
      detailsPaiement.join(" ") ||
      `${paiements.payesJour} paiement(s) reçu(s) aujourd'hui.`,
  });

  // Erreurs serveur
  const erreurs = instantane.erreurs.heure;
  const niveauServeur: Niveau =
    erreurs >= 10 ? "critique" : erreurs > 0 ? "attention" : "ok";
  services.push({
    id: "serveur",
    nom: "Serveur",
    niveau: niveauServeur,
    etat:
      niveauServeur === "ok"
        ? "Aucune erreur"
        : `${erreurs} erreur${erreurs > 1 ? "s" : ""} / h`,
    detail: `${instantane.erreurs.jour} erreur(s) sur 24 h.`,
  });

  // Comptes
  services.push(
    base.memoire
      ? {
          id: "comptes",
          nom: "Comptes élèves",
          niveau: "attention",
          etat: "Fermés",
          detail: "Sans Supabase, la création de compte est fermée.",
        }
      : {
          id: "comptes",
          nom: "Comptes élèves",
          niveau: base.ok ? "ok" : "critique",
          etat: base.ok ? "Ouverts" : "Indisponibles",
          detail: `${instantane.comptes.total} compte(s), ${instantane.premiumActifs} Premium actif(s).`,
        },
  );

  // Alertes : chaque service qui n'est pas « ok », plus la charge de Gemini.
  const alertes: Alerte[] = services
    .filter((s) => s.niveau !== "ok")
    .map((s) => ({
      niveau: s.niveau as Alerte["niveau"],
      message: `${s.nom} — ${s.etat} : ${s.detail}`,
      lien:
        s.id === "gemini" || s.id === "deepseek" ? "/admin/suivi" : undefined,
    }));

  const geminiParMinute = ia.gemini15 / 15;
  if (
    contexte.geminiParMinute > 0 &&
    geminiParMinute >= contexte.geminiParMinute * 0.7
  ) {
    alertes.push({
      niveau:
        geminiParMinute >= contexte.geminiParMinute * 0.85
          ? "critique"
          : "attention",
      message: `Gemini reçoit ${Math.round(geminiParMinute * 10) / 10} questions/min en moyenne sur 15 min, pour une limite de ${contexte.geminiParMinute} : pensez au palier payant.`,
      lien: "/admin/suivi",
    });
  }
  if (ia.heure >= 20 && ia.erreursHeure / ia.heure > 0.1) {
    alertes.push({
      niveau: "attention",
      message: `${Math.round((ia.erreursHeure / ia.heure) * 100)} % des questions à l'IA ont échoué depuis une heure.`,
      lien: "/admin/suivi",
    });
  }

  alertes.sort((a, b) =>
    a.niveau === b.niveau ? 0 : a.niveau === "critique" ? -1 : 1,
  );
  return { services, alertes };
}
