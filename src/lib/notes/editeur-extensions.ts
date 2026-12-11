import { Node, type AnyExtension, type JSONContent, type MarkdownToken } from "@tiptap/core";
import { Markdown } from "@tiptap/markdown";
import { TaskItem, TaskList } from "@tiptap/extension-list";
import StarterKit from "@tiptap/starter-kit";

/**
 * Extensions de l'éditeur du bloc-notes (sans React, testables en Node).
 *
 * L'élève écrit comme dans un traitement de texte ; la note reste enregistrée
 * en Markdown, le format de tout le reste de l'application (affichage,
 * export, impression, notes créées depuis un cours ou l'assistant).
 *
 * - `formuleEnLigne` / `formuleBloc` : formules `$…$` et `$$…$$`, affichées
 *   avec KaTeX et modifiées dans une petite fenêtre.
 * - `blocCours` : ce que l'éditeur ne sait pas modifier (tableaux, encadrés
 *   `:::methode`…, venus d'un cours) est gardé tel quel, affiché mis en forme,
 *   déplaçable et supprimable, mais jamais abîmé.
 */

// Règle de Pandoc : pas d'espace juste après le $ ouvrant ni juste avant le $
// fermant, pas de chiffre après (« 5 $ ou 6 $ » reste du texte).
const FORMULE_EN_LIGNE = /^\$(?![\s$])((?:[^$\n\\]|\\.)*?[^\s$\\])\$(?!\d)/;
const FORMULE_BLOC = /^\$\$[ \t]*\n?([\s\S]+?)\n?[ \t]*\$\$[ \t]*(?:\n|$)/;
const ENCADRE = /^(:{3,})[a-zA-Zé-]+[^\n]*\n[\s\S]*?\n\1[ \t]*(?:\n|$)/;
const TABLEAU = /^\|[^\n]*\|[ \t]*\n\|[ \t:|-]+\|[ \t]*(?:\n\|[^\n]*\|[ \t]*)*(?:\n|$)/;

export const FormuleEnLigne = Node.create({
  name: "formuleEnLigne",
  group: "inline",
  inline: true,
  atom: true,
  selectable: true,

  addAttributes() {
    return { latex: { default: "" } };
  },

  parseHTML() {
    return [
      {
        tag: "span[data-formule]",
        getAttrs: (element) => ({ latex: (element as HTMLElement).dataset.formule ?? "" }),
      },
    ];
  },

  renderHTML({ node }) {
    return ["span", { "data-formule": node.attrs.latex }, `$${node.attrs.latex}$`];
  },

  markdownTokenizer: {
    name: "formuleEnLigne",
    level: "inline",
    start: (src: string) => src.indexOf("$"),
    tokenize(src: string): MarkdownToken | undefined {
      const match = FORMULE_EN_LIGNE.exec(src);
      if (!match) return undefined;
      return { type: "formuleEnLigne", raw: match[0], latex: match[1].trim() };
    },
  },

  parseMarkdown(token: MarkdownToken): JSONContent {
    return { type: "formuleEnLigne", attrs: { latex: String(token.latex ?? "") } };
  },

  renderMarkdown(node: JSONContent): string {
    return `$${String(node.attrs?.latex ?? "")}$`;
  },
});

export const FormuleBloc = Node.create({
  name: "formuleBloc",
  group: "block",
  atom: true,
  selectable: true,

  addAttributes() {
    return { latex: { default: "" } };
  },

  parseHTML() {
    return [
      {
        tag: "div[data-formule-bloc]",
        getAttrs: (element) => ({ latex: (element as HTMLElement).dataset.formuleBloc ?? "" }),
      },
    ];
  },

  renderHTML({ node }) {
    return ["div", { "data-formule-bloc": node.attrs.latex }, `$$${node.attrs.latex}$$`];
  },

  markdownTokenizer: {
    name: "formuleBloc",
    level: "block",
    start: (src: string) => src.indexOf("$$"),
    tokenize(src: string): MarkdownToken | undefined {
      const match = FORMULE_BLOC.exec(src);
      if (!match) return undefined;
      return { type: "formuleBloc", raw: match[0], latex: match[1].trim() };
    },
  },

  parseMarkdown(token: MarkdownToken): JSONContent {
    return { type: "formuleBloc", attrs: { latex: String(token.latex ?? "") } };
  },

  renderMarkdown(node: JSONContent): string {
    return `$$\n${String(node.attrs?.latex ?? "")}\n$$`;
  },
});

export const BlocCours = Node.create({
  name: "blocCours",
  group: "block",
  atom: true,
  selectable: true,
  draggable: true,

  addAttributes() {
    return { markdown: { default: "" } };
  },

  parseHTML() {
    return [
      {
        tag: "div[data-bloc-cours]",
        getAttrs: (element) => ({ markdown: (element as HTMLElement).dataset.blocCours ?? "" }),
      },
    ];
  },

  renderHTML({ node }) {
    return ["div", { "data-bloc-cours": node.attrs.markdown }];
  },

  markdownTokenizer: {
    name: "blocCours",
    level: "block",
    start(src: string) {
      const positions = [src.search(/^:{3,}[a-zA-Zé-]/m), src.search(/^\|/m)].filter((i) => i >= 0);
      return positions.length ? Math.min(...positions) : -1;
    },
    tokenize(src: string): MarkdownToken | undefined {
      const match = ENCADRE.exec(src) ?? TABLEAU.exec(src);
      if (!match) return undefined;
      return { type: "blocCours", raw: match[0], markdown: match[0].replace(/\n+$/, "") };
    },
  },

  parseMarkdown(token: MarkdownToken): JSONContent {
    return { type: "blocCours", attrs: { markdown: String(token.markdown ?? "") } };
  },

  renderMarkdown(node: JSONContent): string {
    return String(node.attrs?.markdown ?? "");
  },
});

/**
 * Liste complète des extensions. `vues` remplace les nœuds par leur version
 * avec affichage (React) dans l'interface ; les tests utilisent les nœuds nus.
 */
export function extensionsNotes(vues?: {
  formuleEnLigne?: AnyExtension;
  formuleBloc?: AnyExtension;
  blocCours?: AnyExtension;
  placeholder?: AnyExtension;
}): AnyExtension[] {
  return [
    StarterKit.configure({
      heading: { levels: [2, 3] },
      link: { openOnClick: false, autolink: true },
    }),
    TaskList,
    TaskItem.configure({ nested: true }),
    vues?.formuleEnLigne ?? FormuleEnLigne,
    vues?.formuleBloc ?? FormuleBloc,
    vues?.blocCours ?? BlocCours,
    ...(vues?.placeholder ? [vues.placeholder] : []),
    Markdown,
  ];
}
