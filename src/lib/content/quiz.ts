import type { QuizQuestion } from "@/lib/types";

/**
 * Ordre des choix d'un quiz. Dans les fichiers, la bonne réponse est en
 * deuxième position deux fois sur trois : sans mélange, elle se devine.
 *
 * Le mélange dépend de la question et du numéro d'essai : même ordre au rendu
 * serveur et dans le navigateur, autre ordre quand l'élève recommence.
 */

/** « La première option… », « la proposition 4… » : l'ordre écrit compte. */
const CITE_UNE_POSITION = new RegExp(
  [
    "(premi[èe]r|deuxi[èe]m|troisi[èe]m|quatri[èe]m|second|derni[èe]r)\\w* +(option|proposition|r[ée]ponse|choix|formule|phrase|expression)",
    "\\b(option|choix|r[ée]ponse|proposition)s? +(n° *)?([a-d]|[1-4])\\b(?! (un|une|des|le|la|les|l'))",
    "les (deux|trois) (premi|derni)",
    "\\bthe (first|second|third|fourth|last) (one|option|choice|answer|sentence)\\b",
    "\\bla (primera|segunda|tercera|[úu]ltima) (opci|respuesta|frase)",
    "ci-dessus|ci-dessous",
  ].join("|"),
  "i",
);

export function ordreFixe(question: QuizQuestion): boolean {
  return CITE_UNE_POSITION.test(
    [question.enonce, question.explication, ...question.options].join("\n"),
  );
}

function graine(texte: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < texte.length; i += 1) {
    hash = Math.imul(hash ^ texte.charCodeAt(i), 0x01000193);
  }
  return hash >>> 0;
}

/** Générateur pseudo-aléatoire « mulberry32 ». */
function aleatoire(depart: number): () => number {
  let etat = depart;
  return () => {
    etat = (etat + 0x6d2b79f5) | 0;
    let t = Math.imul(etat ^ (etat >>> 15), 1 | etat);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function melangerQuestion(question: QuizQuestion, essai: number): QuizQuestion {
  if (ordreFixe(question)) return question;
  const hasard = aleatoire(graine(`${essai}|${question.id}|${question.enonce}`));
  const ordre = question.options.map((_, index) => index);
  for (let i = ordre.length - 1; i > 0; i -= 1) {
    const j = Math.floor(hasard() * (i + 1));
    [ordre[i], ordre[j]] = [ordre[j], ordre[i]];
  }
  return {
    ...question,
    options: ordre.map((index) => question.options[index]),
    bonneReponse: ordre.indexOf(question.bonneReponse),
  };
}
