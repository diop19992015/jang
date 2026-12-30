import { MATIERE_LABELS, type AiMode, type StudyContext } from "@/lib/types";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatRequest {
  messages: ChatMessage[];
  mode: AiMode;
  context: StudyContext;
  image?: string;
  hintOnly: boolean;
}

const HORS_SUJET = [
  "football",
  "match",
  "film",
  "série tv",
  "musique",
  "rap",
  "instagram",
  "tiktok",
  "snapchat",
  "fortnite",
  "jeu vidéo",
  "copine",
  "copain",
  "mariage",
  "recette",
  "cuisine",
];

export function isOffTopic(message: string): boolean {
  const text = message.toLowerCase();
  const etude = [
    "exercice",
    "cours",
    "chapitre",
    "équation",
    "equation",
    "dériv",
    "deriv",
    "integr",
    "intégr",
    "fonction",
    "physique",
    "chimie",
    "svt",
    "math",
    "français",
    "francais",
    "dissertation",
    "commentaire",
    "histoire",
    "géographie",
    "geographie",
    "anglais",
    "philosophie",
    "économie",
    "economie",
    "comptabilité",
    "comptabilite",
    "latin",
    "grec",
    "arabe",
    "civilisation",
    "espagnol",
    "version",
    "bac",
    "bfem",
    "annales",
    "sujet officiel",
    "révis",
    "revis",
    "formule",
    "théorème",
    "theoreme",
    "cellule",
    "gène",
    "gene",
    "atome",
    "molécule",
    "molecule",
  ];
  if (etude.some((word) => text.includes(word))) return false;
  return HORS_SUJET.some((word) => text.includes(word));
}

/**
 * Réponse pédagogique locale (aucune clé API). Elle sert de démonstration et
 * de repli hors ligne : le contenu est volontairement générique et exact.
 */
export function mockAnswer(request: ChatRequest): string {
  const { mode, context, hintOnly, image, messages } = request;
  const question = messages.filter((message) => message.role === "user").at(-1)?.content ?? "";
  const chapitre = context.chapitreTitre ?? "ce chapitre";
  const matiere = context.matiere ? MATIERE_LABELS[context.matiere] ?? "" : "";

  if (isOffTopic(question)) {
    return `${FR_REFUS}\n\nJe peux t'aider sur **${matiere || "toutes les matières du programme"}** : pose-moi une question sur ${chapitre}, ou envoie-moi ton exercice.`;
  }

  // Réponses de démonstration : neutres, valables pour toutes les matières
  // (sciences comme séries L), et annoncées comme telles dès la première ligne.
  if (hintOnly) {
    return [
      `**Indice — ${chapitre}**`,
      "",
      AVIS_DEMO,
      "",
      "1. Relis la consigne et note ce qui est **donné** et ce qui est **demandé**.",
      "2. Retrouve dans ton cours la notion ou la méthode qui s'y rapporte.",
      "3. Écris une première idée, même incomplète.",
      "",
      "Je ne donne pas la solution : essaie ces trois étapes, puis montre-moi ton brouillon.",
    ].join("\n");
  }

  if (mode === "correction") {
    return [
      `**Correction guidée — ${chapitre}** ${image ? "📷 *(photo bien reçue)*" : ""}`.trim(),
      "",
      AVIS_DEMO,
      "",
      "**Étape 1 — La consigne**",
      "Reformule avec tes mots ce qui est demandé.",
      "",
      "**Étape 2 — Ce que dit le cours**",
      "Repère la définition, la règle ou la méthode utile.",
      "",
      "**Étape 3 — Ta réponse**",
      "Compare-la, étape par étape, avec la méthode du cours.",
      "",
      "**Étape 4 — Vérification**",
      "Relis : ta réponse répond-elle bien à la question posée ?",
    ].join("\n");
  }

  if (mode === "interroger") {
    return [
      `**Interrogation — ${chapitre}**`,
      "",
      AVIS_DEMO,
      "",
      "Question 1 : donne la **définition** de la notion principale de ce chapitre, avec un exemple.",
      "",
      "Réponds, puis je corrige et j'enchaîne avec une deuxième question.",
    ].join("\n");
  }

  if (mode === "expliquer") {
    return [
      `## ${chapitre}`,
      "",
      AVIS_DEMO,
      "",
      "**L'idée principale.** Commence par le résumé du chapitre : il tient en un écran.",
      "",
      "**À savoir par cœur**",
      "- Les définitions et les notions clés.",
      "- Les méthodes ou les exemples types du cours.",
      "- La partie « Ce qu'il faut retenir », en fin de chapitre.",
    ].join("\n");
  }

  return [
    `**${question || "Ta question"}**`,
    "",
    AVIS_DEMO,
    "",
    "**1. Ce que dit le cours**",
    `Dans ${chapitre}, repars de la définition ou de l'idée principale.`,
    "",
    "**2. La méthode**",
    "Applique la méthode vue en classe, étape par étape.",
    "",
    "**3. Vérifie**",
    "Relis ta réponse avec le résumé du chapitre.",
  ].join("\n");
}

const AVIS_DEMO =
  "> **Mode démonstration (« DÉMO »)** : l'assistant n'est pas encore branché sur ce serveur. Voici seulement la forme d'une réponse.";

const FR_REFUS =
  "Je suis Kayjang, ton assistant de révision. Je réponds aux questions sur tes cours et tes exercices.";
