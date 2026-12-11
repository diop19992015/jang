"use client";

import katex from "katex";
import "katex/contrib/mhchem";
import { Placeholder } from "@tiptap/extensions";
import {
  EditorContent,
  NodeViewWrapper,
  ReactNodeViewRenderer,
  useEditor,
  useEditorState,
  type Editor,
  type NodeViewProps,
} from "@tiptap/react";
import { Bold, Heading, List, ListChecks, Sigma, Trash2, X } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { Markdown } from "@/components/markdown/markdown";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { fr } from "@/lib/i18n/fr";
import {
  BlocCours,
  FormuleBloc,
  FormuleEnLigne,
  extensionsNotes,
} from "@/lib/notes/editeur-extensions";
import { cn } from "@/lib/utils";

const t = fr.notes;

/** Modèles proposés dans la fenêtre « Formule ». */
const MODELES: { label: string; latex: string; bloc?: boolean }[] = [
  { label: t.paletteFraction, latex: "\\frac{a}{b}" },
  { label: "x²", latex: "x^{2}" },
  { label: "xₙ", latex: "x_{n}" },
  { label: t.paletteRacine, latex: "\\sqrt{x}" },
  { label: t.paletteVecteur, latex: "\\vec{u}" },
  { label: t.paletteDerivee, latex: "f'(x)" },
  { label: t.paletteLimite, latex: "\\lim_{x \\to 0}" },
  { label: t.paletteSomme, latex: "\\sum_{k=0}^{n}" },
  { label: t.paletteIntegrale, latex: "\\int_{a}^{b} f(x)\\,\\mathrm{d}x" },
  { label: t.paletteChimie, latex: "\\ce{CH4 + 2 O2 -> CO2 + 2 H2O}", bloc: true },
  { label: "≤", latex: "\\leq" },
  { label: "≥", latex: "\\geq" },
  { label: "≠", latex: "\\neq" },
  { label: "→", latex: "\\to" },
  { label: "∞", latex: "\\infty" },
  { label: "π", latex: "\\pi" },
  { label: "Δ", latex: "\\Delta" },
];

function rendreFormule(latex: string, bloc: boolean): string {
  return katex.renderToString(latex || "\\square", {
    displayMode: bloc,
    throwOnError: false,
    strict: false,
    trust: false,
  });
}

type CibleFormule = { pos: number | null; latex: string; bloc: boolean };

/** Ouvre la fenêtre « Formule » depuis une formule de la note (clic). */
const OuvrirFormule = createContext<(cible: CibleFormule) => void>(() => undefined);

function VueFormule({ node, getPos, selected }: NodeViewProps) {
  const ouvrir = useContext(OuvrirFormule);
  const bloc = node.type.name === "formuleBloc";
  const latex = String(node.attrs.latex ?? "");
  const html = useMemo(() => rendreFormule(latex, bloc), [latex, bloc]);
  return (
    <NodeViewWrapper
      as={bloc ? "div" : "span"}
      className={cn(
        "cursor-pointer rounded-md transition-colors hover:bg-[var(--accent-soft)]",
        bloc ? "my-2 block px-2 py-1 text-center" : "inline-block px-0.5",
        selected && "bg-[var(--accent-soft)] ring-1 ring-[var(--border-accent)]",
      )}
      title={t.modifierFormule}
      onClick={() => {
        const pos = typeof getPos === "function" ? getPos() : null;
        ouvrir({ pos: typeof pos === "number" ? pos : null, latex, bloc });
      }}
    >
      <span dangerouslySetInnerHTML={{ __html: html }} />
    </NodeViewWrapper>
  );
}

function VueBlocCours({ node, deleteNode, selected }: NodeViewProps) {
  return (
    <NodeViewWrapper
      className={cn(
        "group relative my-3 rounded-xl border border-dashed border-line px-3 py-2",
        selected && "border-[var(--border-accent)]",
      )}
      contentEditable={false}
      data-drag-handle
    >
      <button
        type="button"
        onClick={deleteNode}
        className="icon-btn absolute right-1.5 top-1.5 h-6 w-6 opacity-60 hover:opacity-100"
        aria-label={t.retirerBloc}
        title={t.retirerBloc}
      >
        <Trash2 size={11} aria-hidden="true" />
      </button>
      <Markdown compact>{String(node.attrs.markdown ?? "")}</Markdown>
    </NodeViewWrapper>
  );
}

function BoutonOutil({
  actif,
  label,
  onClick,
  children,
}: {
  actif?: boolean;
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      // Garde la sélection dans la note au moment du clic.
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      aria-label={label}
      aria-pressed={actif}
      title={label}
      className={cn(
        "inline-flex h-7 min-w-7 items-center justify-center gap-1 rounded-lg px-1.5 text-[0.7rem] transition-colors",
        actif ? "bg-[var(--accent-soft)] text-[var(--accent)]" : "text-ink-muted hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

function BarreOutils({ editor, onFormule }: { editor: Editor; onFormule: () => void }) {
  const etat = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      gras: e.isActive("bold"),
      titre: e.isActive("heading"),
      liste: e.isActive("bulletList"),
      cases: e.isActive("taskList"),
    }),
  });
  return (
    <div className="flex items-center gap-0.5" role="toolbar" aria-label={t.miseEnForme}>
      <BoutonOutil actif={etat.gras} label={t.paletteGras} onClick={() => editor.chain().focus().toggleBold().run()}>
        <Bold size={13} aria-hidden="true" />
      </BoutonOutil>
      <BoutonOutil
        actif={etat.titre}
        label={t.paletteTitre}
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
      >
        <Heading size={13} aria-hidden="true" />
      </BoutonOutil>
      <BoutonOutil actif={etat.liste} label={t.paletteListe} onClick={() => editor.chain().focus().toggleBulletList().run()}>
        <List size={13} aria-hidden="true" />
      </BoutonOutil>
      <BoutonOutil actif={etat.cases} label={t.paletteCheckbox} onClick={() => editor.chain().focus().toggleTaskList().run()}>
        <ListChecks size={13} aria-hidden="true" />
      </BoutonOutil>
      <BoutonOutil label={t.formule} onClick={onFormule}>
        <Sigma size={13} aria-hidden="true" />
        <span className="hidden sm:inline">{t.formule}</span>
      </BoutonOutil>
    </div>
  );
}

function FenetreFormule({
  cible,
  onFermer,
  onValider,
  onSupprimer,
}: {
  cible: CibleFormule | null;
  onFermer: () => void;
  onValider: (latex: string, bloc: boolean) => void;
  onSupprimer: () => void;
}) {
  const [latex, setLatex] = useState("");
  const [bloc, setBloc] = useState(false);
  const champ = useRef<HTMLTextAreaElement | null>(null);

  // Nouvelle fenêtre : on repart de la formule cliquée (ou d'un champ vide).
  const [cleCible, setCleCible] = useState<CibleFormule | null>(null);
  if (cible !== cleCible) {
    setCleCible(cible);
    if (cible) {
      setLatex(cible.latex);
      setBloc(cible.bloc);
    }
  }

  const apercu = useMemo(() => rendreFormule(latex, bloc), [latex, bloc]);

  const insererModele = (modele: (typeof MODELES)[number]) => {
    const zone = champ.current;
    const debut = zone?.selectionStart ?? latex.length;
    const fin = zone?.selectionEnd ?? debut;
    const suivant = `${latex.slice(0, debut)}${modele.latex}${latex.slice(fin)}`;
    setLatex(suivant);
    if (modele.bloc) setBloc(true);
    requestAnimationFrame(() => {
      zone?.focus();
      const curseur = debut + modele.latex.length;
      zone?.setSelectionRange(curseur, curseur);
    });
  };

  const existante = cible?.pos !== null && cible?.pos !== undefined;

  return (
    <Modal open={cible !== null} onClose={onFermer} title={t.formule} size="md">
      <div className="space-y-3">
        <div
          className="min-h-[3.2rem] overflow-x-auto rounded-xl border border-line bg-[var(--surface)] px-3 py-2 text-center text-ink"
          aria-live="polite"
          dangerouslySetInnerHTML={{ __html: apercu }}
        />
        <textarea
          ref={champ}
          data-autofocus
          value={latex}
          onChange={(event) => setLatex(event.target.value)}
          rows={2}
          spellCheck={false}
          aria-label={t.formule}
          placeholder={t.formulePlaceholder}
          className="input w-full font-mono text-[0.82rem]"
        />
        <div className="flex flex-wrap gap-1">
          {MODELES.map((modele) => (
            <button
              key={modele.label}
              type="button"
              onClick={() => insererModele(modele)}
              className="rounded-full border border-line px-2.5 py-1 text-[0.72rem] text-ink-soft transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent)]"
            >
              {modele.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-[0.78rem] text-ink-soft">
          <input type="checkbox" checked={bloc} onChange={(event) => setBloc(event.target.checked)} />
          {t.formuleCentree}
        </label>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Button size="md" disabled={!latex.trim()} onClick={() => onValider(latex.trim(), bloc)}>
            {existante ? t.enregistrerFormule : t.insererFormule}
          </Button>
          <Button variant="ghost" size="md" onClick={onFermer}>
            <X size={13} aria-hidden="true" />
            {fr.actions.annuler}
          </Button>
          {existante && (
            <Button variant="quiet" size="md" className="ml-auto" onClick={onSupprimer}>
              <Trash2 size={13} aria-hidden="true" />
              {fr.actions.supprimer}
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
}

/**
 * Éditeur visuel d'une note : l'élève écrit et met en forme avec des boutons
 * (gras, titre, listes, cases à cocher, formules). La note est rendue et
 * enregistrée en Markdown via `onChange`.
 */
export function EditeurNote({
  noteId,
  contenu,
  onChange,
  compact = false,
  outilsFin,
}: {
  noteId: string;
  contenu: string;
  onChange: (markdown: string) => void;
  compact?: boolean;
  /** Éléments affichés au bout de la barre d'outils (couleurs, état). */
  outilsFin?: ReactNode;
}) {
  const [cible, setCible] = useState<CibleFormule | null>(null);
  const dernierEmis = useRef(contenu);
  const minuterie = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const extensions = useMemo(
    () =>
      extensionsNotes({
        formuleEnLigne: FormuleEnLigne.extend({ addNodeView: () => ReactNodeViewRenderer(VueFormule) }),
        formuleBloc: FormuleBloc.extend({ addNodeView: () => ReactNodeViewRenderer(VueFormule) }),
        blocCours: BlocCours.extend({ addNodeView: () => ReactNodeViewRenderer(VueBlocCours) }),
        placeholder: Placeholder.configure({ placeholder: t.contenuPlaceholder }),
      }),
    [],
  );

  const editor = useEditor({
    extensions,
    content: contenu,
    contentType: "markdown",
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: cn(
          "editeur-note prose-etude min-h-[16rem] px-3.5 py-3 outline-none",
          compact && "min-h-[10rem] text-[0.94rem] leading-[1.7]",
        ),
        "aria-label": t.contenuPlaceholder,
        spellcheck: "true",
      },
    },
    onUpdate: ({ editor: e }) => {
      if (minuterie.current) clearTimeout(minuterie.current);
      minuterie.current = setTimeout(() => {
        minuterie.current = null;
        const markdown = e.getMarkdown();
        dernierEmis.current = markdown;
        onChangeRef.current(markdown);
      }, 250);
    },
  });

  // Enregistre ce qui reste en attente quand on quitte la note.
  useEffect(() => {
    return () => {
      if (minuterie.current && editor && !editor.isDestroyed) {
        clearTimeout(minuterie.current);
        const markdown = editor.getMarkdown();
        dernierEmis.current = markdown;
        onChangeRef.current(markdown);
      }
    };
  }, [editor, noteId]);

  // Autre note, ou note modifiée ailleurs (autre appareil, « Enregistrer dans
  // mes notes ») : on recharge, sauf pendant la frappe.
  const noteAffichee = useRef(noteId);
  useEffect(() => {
    if (!editor || editor.isDestroyed) return;
    const autreNote = noteAffichee.current !== noteId;
    if (!autreNote && (contenu === dernierEmis.current || editor.isFocused)) return;
    noteAffichee.current = noteId;
    dernierEmis.current = contenu;
    editor.commands.setContent(contenu, { contentType: "markdown", emitUpdate: false });
  }, [editor, noteId, contenu]);

  const validerFormule = (latex: string, bloc: boolean) => {
    if (!editor || !cible) return;
    const type = bloc ? "formuleBloc" : "formuleEnLigne";
    if (cible.pos !== null) {
      const pos = cible.pos;
      const ancien = editor.state.doc.nodeAt(pos);
      editor
        .chain()
        .focus()
        .command(({ tr }) => {
          if (!ancien) return false;
          tr.replaceWith(pos, pos + ancien.nodeSize, editor.schema.nodes[type].create({ latex }));
          return true;
        })
        .run();
    } else {
      editor.chain().focus().insertContent({ type, attrs: { latex } }).run();
    }
    setCible(null);
  };

  const supprimerFormule = () => {
    if (!editor || !cible || cible.pos === null) return;
    const pos = cible.pos;
    const noeud = editor.state.doc.nodeAt(pos);
    if (noeud) editor.chain().focus().deleteRange({ from: pos, to: pos + noeud.nodeSize }).run();
    setCible(null);
  };

  return (
    <OuvrirFormule.Provider value={setCible}>
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex items-center gap-1 border-b border-line px-2.5 py-1">
          {editor && <BarreOutils editor={editor} onFormule={() => setCible({ pos: null, latex: "", bloc: false })} />}
          {outilsFin}
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <EditorContent editor={editor} />
        </div>
      </div>
      <FenetreFormule
        cible={cible}
        onFermer={() => setCible(null)}
        onValider={validerFormule}
        onSupprimer={supprimerFormule}
      />
    </OuvrirFormule.Provider>
  );
}
