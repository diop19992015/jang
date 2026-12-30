import type { LimitesIa, Offre } from "@/lib/billing/plans";

/**
 * Textes des pages légales. Ils décrivent ce que l'application fait vraiment :
 * toute nouvelle donnée enregistrée, tout nouveau prestataire ou tout
 * changement d'offre doit être reporté ici, avec la date.
 */
export const PAGES_LEGALES = ["mentions", "confidentialite", "conditions"] as const;
export type PageLegale = (typeof PAGES_LEGALES)[number];

export const MISE_A_JOUR = "30 décembre 2026";

export const TITRES: Record<PageLegale, string> = {
  mentions: "Mentions légales",
  confidentialite: "Confidentialité",
  conditions: "Conditions d'utilisation et de vente",
};

export interface SectionLegale {
  titre: string;
  /** Une chaîne : un paragraphe. Un tableau : une liste. */
  blocs: (string | string[])[];
}

const fcfa = (montant: number) => `${montant.toLocaleString("fr-FR")} FCFA`;

function mentions(): SectionLegale[] {
  return [
    {
      titre: "Le site",
      blocs: [
        "Kayjang aide les élèves du Sénégal, de la 3ème à la Terminale, à réviser le BFEM et le BAC. C'est un service indépendant : il n'est pas un site du ministère de l'Éducation nationale ni de l'Office du Bac.",
      ],
    },
    {
      titre: "Hébergement",
      blocs: [
        [
          "Site : Vercel Inc. (vercel.com), États-Unis.",
          "Base de données et connexion : Supabase Inc. (supabase.com).",
        ],
      ],
    },
    {
      titre: "Contenus",
      blocs: [
        "Les cours, résumés, exercices et corrigés servent à réviser. Une erreur reste possible : ton professeur et ton manuel font référence. Si tu vois une erreur, écris-nous.",
        "Tu peux lire et imprimer les fiches pour toi. Les recopier pour les vendre ou les publier ailleurs demande notre accord. Les sujets d'examen appartiennent à leurs auteurs officiels.",
      ],
    },
  ];
}

function confidentialite(): SectionLegale[] {
  return [
    {
      titre: "En bref",
      blocs: [
        [
          "Pas de publicité, pas de traceur, aucune donnée vendue.",
          "Nous demandons le moins possible : beaucoup d'élèves sont mineurs.",
          "Tu peux supprimer ton compte et tes données toi-même, à tout moment.",
        ],
      ],
    },
    {
      titre: "Ce que nous enregistrons",
      blocs: [
        [
          "Ton compte : ton adresse e-mail (ou ton numéro), et le nom et la photo que Google ou Apple transmettent si tu te connectes avec eux. La photo n'est pas utilisée.",
          "Ton profil : prénom, niveau, série, objectif et date d'examen.",
          "Ton travail : progression, résultats de quiz et notes.",
          "Tes messages dans « Ton avis » et nos réponses.",
          "Tes paiements : offre, montant, date et état. Jamais ton code secret ni ton numéro de carte.",
          "Des mesures techniques : nombre d'élèves connectés, durée des réponses de l'assistant et erreurs du site. Un code remplace ton identité.",
        ],
        "Ces données servent à te connecter, à retrouver ton travail sur un autre téléphone, à ouvrir Premium, à t'aider si tu nous écris et à réparer les pannes. Rien d'autre.",
        "Seul le responsable de Kayjang peut voir la fiche d'un élève : nom, adresse e-mail ou numéro, profil, classe, progression et résultats de quiz, Premium et paiements, nombre de messages envoyés à l'assistant, messages dans « Ton avis ». Elle sert à t'aider, par exemple à corriger une erreur de classe ou un paiement. Le texte de tes notes n'y est pas affiché.",
        "Quand tu écris dans « Ton avis », ton message n'est pas anonyme : le responsable de Kayjang le lit avec ta fiche, pour te répondre. Les autres élèves ne le voient pas.",
      ],
    },
    {
      titre: "L'assistant IA",
      blocs: [
        "Ta question, les derniers messages de la discussion, tes photos d'exercice, ta classe et un extrait du cours sont envoyés à Google (Gemini) ou à DeepSeek, qui préparent la réponse. Ton nom, ton e-mail et ton numéro d'élève ne leur sont pas envoyés.",
        "Kayjang ne garde ni tes questions, ni tes photos, ni les réponses. Google et DeepSeek les traitent selon leurs propres règles.",
        "N'écris donc rien de personnel à l'assistant, et photographie seulement l'exercice : pas de visage, pas de nom, pas de document d'identité.",
      ],
    },
    {
      titre: "Qui reçoit des données",
      blocs: [
        [
          "Supabase : garde les comptes et les données.",
          "Vercel : fait fonctionner le site.",
          "Google ou Apple : seulement si tu choisis de te connecter avec eux.",
          "Google (Gemini) et DeepSeek : les questions posées à l'assistant.",
          "PayDunya ou Wave : le paiement. Tu leur donnes toi-même ton numéro.",
        ],
        "Plusieurs de ces entreprises travaillent hors du Sénégal, notamment aux États-Unis et en Chine : tes données peuvent donc y être traitées.",
      ],
    },
    {
      titre: "Combien de temps",
      blocs: [
        "Tes données sont gardées tant que ton compte existe. Quand tu le supprimes, ton compte, ton profil, ton travail, tes messages et l'historique de tes paiements sont effacés de notre base. Des copies de sauvegarde peuvent exister encore un temps chez notre hébergeur, et le service de paiement garde ses propres traces.",
        "Les mesures techniques sans ton nom peuvent rester.",
      ],
    },
    {
      titre: "Sur ton téléphone",
      blocs: [
        "Kayjang garde sur l'appareil une copie de ton travail, tes réglages et les pages déjà ouvertes, pour fonctionner même avec peu de réseau.",
        "Les seuls cookies sont nécessaires au service : l'un te garde connecté 60 jours, un autre reconnaît l'appareil sans dire qui tu es pendant 180 jours, et d'autres, très courts, servent à la connexion avec Google ou Apple.",
        "Sur un téléphone partagé, déconnecte-toi quand tu as fini.",
      ],
    },
    {
      titre: "Tes droits",
      blocs: [
        "La loi sénégalaise n° 2008-12 du 25 janvier 2008 protège tes données. Tu peux demander à les voir, à les corriger ou à les effacer, et t'opposer à leur utilisation. Écris-nous avec ton numéro d'élève : nous répondons en un mois au plus, gratuitement.",
        "Pour tout effacer toi-même : page Compte, puis « Supprimer mon compte ».",
        "Si la réponse ne te convient pas, tu peux saisir la Commission de protection des données personnelles du Sénégal (CDP).",
      ],
    },
    {
      titre: "Élèves mineurs et parents",
      blocs: [
        "Si tu es mineur, montre cette page à un parent ou à ton tuteur avant de créer ton compte. Un parent peut nous écrire pour voir, corriger ou faire effacer les données de son enfant.",
      ],
    },
  ];
}

function conditions(offres: Offre[], gratuit: LimitesIa | null, premium: LimitesIa | null): SectionLegale[] {
  const ia = (limites: LimitesIa | null) =>
    limites ? `, avec ${limites.jour} messages par jour et ${limites.mois} par mois à l'assistant` : "";
  return [
    {
      titre: "Ton compte",
      blocs: [
        [
          "Le compte est gratuit et personnel : ne le partage pas.",
          "Un compte sert pour un seul niveau et une seule série, choisis à l'ouverture. En cas d'erreur ou de passage en classe supérieure, écris-nous : nous les changeons.",
          "Il est interdit de copier les contenus en masse, de contourner les limites ou de gêner le service.",
        ],
        "Un compte qui ne respecte pas ces règles peut être fermé, après un message d'avertissement sauf en cas grave.",
      ],
    },
    {
      titre: "Gratuit et Premium",
      blocs: [
        [
          `Gratuit : les cours, résumés, formules, quiz et énoncés de ta classe, et le corrigé du premier exercice de chaque chapitre${ia(gratuit)}. Dans les annales, le sujet est gratuit ; le corrigé et la fiche sont dans Premium.`,
          `Premium : tous les corrigés de ta classe, annales comprises${ia(premium)}.`,
        ],
        "Une photo envoyée à l'assistant compte pour plusieurs messages.",
      ],
    },
    {
      titre: "Prix et paiement",
      blocs: [
        offres.map((offre) => `${offre.libelle} : ${fcfa(offre.montant)} pour ${offre.jours} jours.`),
        "Tu paies en une fois, en francs CFA, par mobile money ou par carte selon ce que propose la page de paiement. Il n'y a aucun prélèvement automatique : à la fin, tu choisis de payer à nouveau ou non.",
        "Le montant s'affiche avant de payer. Premium s'ouvre dès que le paiement est confirmé, le plus souvent en quelques minutes ; la date de fin est écrite dans ta page Compte. Si rien ne s'ouvre, écris-nous avec ton numéro d'élève.",
        "Si tu es mineur, demande l'accord d'un parent ou de ton tuteur avant de payer.",
      ],
    },
    {
      titre: "Changer d'avis et être remboursé",
      blocs: [
        "Tu as sept jours ouvrables après l'achat pour changer d'avis, sans donner de raison. Écris-nous par WhatsApp ou par e-mail avec ton numéro d'élève. Nous te remboursons en quinze jours au plus, par le même moyen de paiement, en retirant seulement la part des jours déjà passés.",
        "Si tu as payé deux fois par erreur, ou si Premium n'a jamais fonctionné à cause de nous, nous te remboursons tout.",
        "Si tu supprimes ton compte, le Premium en cours est perdu : demande le remboursement avant.",
      ],
    },
    {
      titre: "L'assistant et les résultats",
      blocs: [
        "L'assistant IA peut se tromper : vérifie ses réponses avec ton cours ou ton professeur. Kayjang t'aide à travailler, mais ne garantit pas une note ni la réussite à l'examen.",
        "Le site peut s'arrêter un moment pour une panne ou une mise à jour. Si une panne de notre fait t'empêche d'utiliser Premium pendant plus d'un jour, nous prolongeons ton pass d'autant : écris-nous.",
      ],
    },
    {
      titre: "Changements et désaccords",
      blocs: [
        "Si ces conditions changent, la date en haut de la page change aussi. Un Premium déjà payé garde les conditions du jour de l'achat.",
        "En cas de problème, écris-nous d'abord : nous cherchons une solution ensemble. Le droit sénégalais s'applique, et les tribunaux du Sénégal sont compétents.",
      ],
    },
  ];
}

export function sectionsLegales(
  page: PageLegale,
  offre: { offres: Offre[]; gratuit: LimitesIa | null; premium: LimitesIa | null },
): SectionLegale[] {
  if (page === "mentions") return mentions();
  if (page === "confidentialite") return confidentialite();
  return conditions(offre.offres, offre.gratuit, offre.premium);
}
