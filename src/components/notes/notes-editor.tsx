"use client";

import { ArrowLeft, Check, Download, Pin, PinOff, Printer, Tag, Trash2, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { EditeurNote } from "@/components/notes/editeur-note";
import { useContent } from "@/components/providers/content-provider";
import { useNotes } from "@/components/providers/notes-provider";
import { useProfile } from "@/components/providers/profile-provider";
import { useUi } from "@/components/providers/ui-provider";
import { fr } from "@/lib/i18n/fr";
import { NOTE_COULEURS, type Note, type NoteCouleur } from "@/lib/types";
import { cn, formatRelative } from "@/lib/utils";

const COULEURS: Record<NoteCouleur, { dot: string; border: string; label: string }> = {
  neutre: { dot: "bg-slate-400", border: "border-line", label: "Neutre" },
  indigo: { dot: "bg-[var(--ia-violet)]", border: "bord-violet", label: "Violet" },
  ambre: { dot: "bg-[var(--ia-jaune)]", border: "bord-jaune", label: "Jaune" },
  emeraude: { dot: "bg-[var(--ia-menthe)]", border: "bord-menthe", label: "Menthe" },
};

export function NotesEditor({
  note,
  onBack,
  compact = false,
}: {
  note: Note;
  onBack?: () => void;
  compact?: boolean;
}) {
  const { updateNote, deleteNote, togglePin, exportMarkdown, printNote, syncState } = useNotes();
  const { chapitres, chapitresProfil } = useContent();
  const { profile } = useProfile();
  const { toast } = useUi();

  const [tagInput, setTagInput] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setTagInput("");
    }, 0);
    return () => window.clearTimeout(timer);
  }, [note.id]);

  const chapitre = useMemo(
    () => chapitres.find((item) => item.id === note.chapitreId) ?? null,
    [chapitres, note.chapitreId],
  );

  const addTag = () => {
    const value = tagInput.trim();
    if (!value) return;
    if (note.etiquettes.includes(value)) {
      setTagInput("");
      return;
    }
    updateNote(note.id, { etiquettes: [...note.etiquettes, value] });
    setTagInput("");
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-line px-3 py-2">
        {onBack && (
          <button type="button" onClick={onBack} className="icon-btn h-7 w-7" aria-label={fr.notes.retour}>
            <ArrowLeft size={14} aria-hidden="true" />
          </button>
        )}
        <input
          value={note.titre}
          onChange={(event) => updateNote(note.id, { titre: event.target.value })}
          placeholder={fr.notes.titrePlaceholder}
          aria-label={fr.notes.titrePlaceholder}
          className={cn(
            "min-w-0 flex-1 bg-transparent font-display text-[0.92rem] font-semibold text-ink outline-none placeholder:text-ink-muted sm:basis-0",
            // Sur téléphone, le titre a sa ligne ; les boutons passent dessous.
            onBack ? "basis-[calc(100%-3.25rem)]" : "basis-full",
          )}
        />
        <button
          type="button"
          onClick={() => togglePin(note.id)}
          className={cn("icon-btn h-7 w-7", note.epinglee && "text-[var(--accent)]")}
          aria-label={note.epinglee ? fr.notes.desepingler : fr.notes.epingler}
          title={note.epinglee ? fr.notes.desepingler : fr.notes.epingler}
        >
          {note.epinglee ? <Pin size={13} /> : <PinOff size={13} />}
        </button>
        <button
          type="button"
          onClick={() => exportMarkdown(note)}
          className="icon-btn h-7 w-7"
          aria-label={fr.notes.exportMd}
          title={fr.notes.exportMd}
        >
          <Download size={13} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => {
            printNote(note);
            toast(fr.resumes.astucePdf);
          }}
          className="icon-btn h-7 w-7"
          aria-label={fr.notes.exportPdf}
          title={fr.notes.exportPdf}
        >
          <Printer size={13} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => {
            if (window.confirm(fr.notes.confirmerSuppression)) {
              deleteNote(note.id);
              onBack?.();
            }
          }}
          className="icon-btn h-7 w-7 hover:text-[var(--ia-corail-fort)]"
          aria-label={fr.actions.supprimer}
          title={fr.actions.supprimer}
        >
          <Trash2 size={13} aria-hidden="true" />
        </button>
      </div>

      <EditeurNote
        noteId={note.id}
        contenu={note.contenu}
        onChange={(contenu) => updateNote(note.id, { contenu })}
        compact={compact}
        outilsFin={
          <>
            <div className="ml-auto flex items-center gap-1">
              {NOTE_COULEURS.map((couleur) => (
                <button
                  key={couleur}
                  type="button"
                  onClick={() => updateNote(note.id, { couleur })}
                  aria-label={`Couleur ${COULEURS[couleur].label}`}
                  aria-pressed={note.couleur === couleur}
                  className={cn(
                    "h-3.5 w-3.5 rounded-full border-2 transition-transform",
                    COULEURS[couleur].dot,
                    note.couleur === couleur ? "scale-125 border-ink" : "border-transparent",
                  )}
                />
              ))}
            </div>
            <span className="ml-1 hidden shrink-0 text-[0.6rem] text-ink-muted sm:inline">
              {syncState === "saving" ? fr.notes.sauvegardeEnCours : fr.notes.sauvegarde}
            </span>
          </>
        }
      />

      <div className="space-y-2 border-t border-line px-3 py-2">
        <div className="flex flex-wrap items-center gap-1">
          <Tag size={11} className="text-ink-muted" aria-hidden="true" />
          {note.etiquettes.map((etiquette) => (
            <span
              key={etiquette}
              className="inline-flex items-center gap-1 rounded-full border border-line bg-[var(--surface)] px-2 py-0.5 text-[0.62rem] text-ink-soft"
            >
              {etiquette}
              <button
                type="button"
                onClick={() =>
                  updateNote(note.id, {
                    etiquettes: note.etiquettes.filter((item) => item !== etiquette),
                  })
                }
                aria-label={`Retirer ${etiquette}`}
                className="text-ink-muted transition-colors hover:text-ink"
              >
                <X size={9} />
              </button>
            </span>
          ))}
          <input
            value={tagInput}
            onChange={(event) => setTagInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                addTag();
              }
            }}
            placeholder={fr.notes.etiquettesPlaceholder}
            aria-label={fr.notes.etiquettes}
            className="min-w-[7rem] flex-1 bg-transparent py-0.5 text-[0.64rem] text-ink outline-none placeholder:text-ink-muted"
          />
        </div>

        <div className="flex items-center gap-2">
          <label className="flex min-w-0 flex-1 items-center gap-1.5 text-[0.62rem] text-ink-muted">
            <span className="shrink-0">{fr.notes.lierChapitre}</span>
            <select
              value={note.chapitreId ?? ""}
              onChange={(event) =>
                updateNote(note.id, { chapitreId: event.target.value || null })
              }
              className="input min-w-0 flex-1 truncate px-1.5 py-0.5 text-[0.64rem]"
            >
              <option value="">{fr.notes.aucunChapitre}</option>
              {(profile ? chapitresProfil(profile) : chapitres).map((item) => (
                <option key={item.id} value={item.id}>
                  {fr.niveaux[item.niveau]} · {item.titre}
                </option>
              ))}
            </select>
          </label>
          <span className="shrink-0 text-[0.6rem] text-ink-muted">
            {formatRelative(note.updatedAt)}
          </span>
        </div>

        {chapitre && (
          <p className="text-[0.62rem] text-ink-muted">
            <Check size={10} className="mr-1 inline text-[var(--ia-menthe-fort)]" aria-hidden="true" />
            {fr.commun.chapitre} : {chapitre.titre}
          </p>
        )}
      </div>
    </div>
  );
}
