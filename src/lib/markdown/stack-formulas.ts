/**
 * Formules encadrées qui en enchaînent plusieurs, séparées par `\qquad`
 * (« ∫cos = sin + k, \qquad ∫sin = −cos + k, \qquad … ») : on les empile,
 * une par ligne, au lieu de les laisser côte à côte. Sur téléphone, sinon,
 * la ligne est coupée n'importe où (« (n ≠ » puis « −1) » à la ligne
 * suivante) ; empilées, chaque formule reste d'un seul tenant.
 *
 * Seuls les `\qquad` de premier niveau sont concernés : ceux qui sont entre
 * accolades, dans un environnement (`\begin…\end`) ou entre `\left…\right`
 * ne bougent pas.
 */

/** Découpe aux `\qquad` de premier niveau ; renvoie `null` s'il n'y en a pas. */
export function splitTopLevelQquad(tex: string): string[] | null {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  let i = 0;
  while (i < tex.length) {
    const c = tex[i];
    if (c === "\\") {
      const rest = tex.slice(i);
      const cmd = /^\\([a-zA-Z]+)/.exec(rest);
      if (cmd) {
        const name = cmd[1];
        if (name === "begin" || name === "left") depth++;
        else if (name === "end" || name === "right") depth--;
        else if (name === "qquad" && depth === 0) {
          parts.push(tex.slice(start, i));
          start = i + cmd[0].length;
        }
        i += cmd[0].length;
        continue;
      }
      i += 2; // \{ \} \, \\ …
      continue;
    }
    if (c === "{") depth++;
    else if (c === "}") depth--;
    i++;
  }
  if (parts.length === 0) return null;
  parts.push(tex.slice(start));
  const clean = parts.map((p) => p.trim()).filter(Boolean);
  return clean.length > 1 ? clean : null;
}

export function stackQquad(tex: string): string {
  const parts = splitTopLevelQquad(tex);
  if (!parts) return tex;
  // Retour à la ligne de premier niveau (et non un environnement) : chaque
  // ligne garde ses points de coupure, si elle est encore trop large.
  return parts.join(" \\\\[0.35em] ");
}

type MdNode = {
  type: string;
  value?: string;
  children?: MdNode[];
  data?: { hChildren?: MdNode[] };
};

/** Remplace le texte de la formule dans l'arbre HTML préparé par mdast-util-math. */
function replaceText(nodes: MdNode[] | undefined, before: string, after: string) {
  nodes?.forEach((n) => {
    if (n.type === "text" && n.value === before) n.value = after;
    replaceText(n.children, before, after);
  });
}

/** Plugin remark : applique `stackQquad` aux formules encadrées (`$$…$$`). */
export function remarkStackFormulas() {
  const walk = (node: MdNode) => {
    if (node.type === "math" && typeof node.value === "string") {
      const before = node.value;
      const after = stackQquad(before);
      if (after !== before) {
        node.value = after;
        // mdast-util-math copie la formule dans `data.hChildren` dès la
        // lecture : c'est cette copie que rehype-katex affiche.
        replaceText(node.data?.hChildren, before, after);
      }
    }
    node.children?.forEach(walk);
  };
  return (tree: MdNode) => walk(tree);
}
