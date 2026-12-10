/**
 * Sens d'écriture des blocs en arabe (cours d'arabe et de civilisation
 * arabo-islamique).
 *
 * Le site est en français, donc de gauche à droite. Un paragraphe, une puce
 * ou une cellule écrits surtout en arabe doivent pourtant se lire de droite à
 * gauche : sinon le point final et les numéros (« 5. الدراسة الفنية »)
 * partent du mauvais côté. Les lignes mixtes à dominante française
 * (« **الرفع** : sujet, attribut… ») restent de gauche à droite.
 *
 * On compte les lettres arabes et latines de chaque bloc (formules KaTeX
 * exclues) et on pose `dir="rtl"` quand l'arabe l'emporte.
 */

interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

// Les listes aussi : leurs puces et numéros passent alors à droite.
const BLOCS = new Set(["p", "li", "ul", "ol", "td", "th", "blockquote", "h2", "h3", "h4"]);

function estFormule(node: HastNode): boolean {
  const classes = node.properties?.className;
  return Array.isArray(classes) && classes.some((c) => String(c).startsWith("katex"));
}

function texte(node: HastNode): string {
  if (node.type === "text") return node.value ?? "";
  if (node.type === "element" && estFormule(node)) return "";
  return (node.children ?? []).map(texte).join("");
}

/** Plages Unicode de l'écriture arabe (de base, supplément, formes de présentation). */
const PLAGES_ARABES: ReadonlyArray<readonly [number, number]> = [
  [0x0600, 0x06ff],
  [0x0750, 0x077f],
  [0xfb50, 0xfdff],
  [0xfe70, 0xfefc],
];

function estArabe(code: number): boolean {
  return PLAGES_ARABES.some(([debut, fin]) => code >= debut && code <= fin);
}

function estLatin(code: number): boolean {
  return (
    (code >= 0x41 && code <= 0x5a) || // A-Z
    (code >= 0x61 && code <= 0x7a) || // a-z
    (code >= 0xc0 && code <= 0xff && code !== 0xd7 && code !== 0xf7) // lettres accentuées
  );
}

/** Vrai si le texte compte plus de lettres arabes que de lettres latines. */
export function majoritairementArabe(valeur: string): boolean {
  let arabe = 0;
  let latin = 0;
  for (const caractere of valeur) {
    const code = caractere.codePointAt(0) ?? 0;
    if (estArabe(code)) arabe++;
    else if (estLatin(code)) latin++;
  }
  return arabe > 0 && arabe > latin;
}

export function rehypeSensEcriture() {
  const parcourir = (node: HastNode) => {
    if (node.type === "element" && node.tagName && BLOCS.has(node.tagName)) {
      if (majoritairementArabe(texte(node))) {
        node.properties = { ...node.properties, dir: "rtl" };
      }
    }
    if (node.type === "element" && estFormule(node)) return;
    node.children?.forEach(parcourir);
  };
  return (tree: HastNode) => parcourir(tree);
}
