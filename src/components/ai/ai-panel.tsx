"use client";

import {
  ArrowUp,
  Camera,
  ChevronDown,
  Copy,
  GraduationCap,
  History,
  Image as ImageIcon,
  Lightbulb,
  Loader2,
  MessageSquarePlus,
  NotebookPen,
  RotateCcw,
  Sparkles,
  Square,
  Trash2,
  X,
} from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
} from "react";

import { StreamingMarkdown } from "@/components/markdown/streaming-markdown";
import { useAi } from "@/components/providers/ai-provider";
import { useContent } from "@/components/providers/content-provider";
import { useProfile } from "@/components/providers/profile-provider";
import { useUi } from "@/components/providers/ui-provider";
import { SidePanel } from "@/components/ui/modal";
import { fr } from "@/lib/i18n/fr";
import { cn, formatRelative, uid } from "@/lib/utils";
import type { AiMode, MatiereId, NiveauId, SerieId } from "@/lib/types";
import { SERIE_LABELS, NIVEAUX, SERIES } from "@/lib/types";
import { matieresDuNiveau } from "@/lib/subjects";

const MODES: {
  id: AiMode;
  label: string;
  icon: typeof Sparkles;
  couleur: "violet" | "jaune" | "corail" | "menthe";
}[] = [
  { id: "question", label: fr.ai.poser, icon: Sparkles, couleur: "violet" },
  { id: "correction", label: fr.ai.corriger, icon: Camera, couleur: "jaune" },
  { id: "expliquer", label: fr.ai.expliquer, icon: GraduationCap, couleur: "corail" },
  { id: "interroger", label: fr.ai.interroger, icon: Lightbulb, couleur: "menthe" },
];

const PLACEHOLDERS: Record<AiMode, string> = {
  question: fr.ai.placeholder,
  correction: fr.ai.placeholderCorrection,
  expliquer: fr.ai.placeholderExpliquer,
  interroger: fr.ai.placeholderInterroger,
};

/** Relances proposées sous la dernière réponse. */
const RELANCES = {
  autre: "Explique autrement, plus simplement, avec les mots du programme sénégalais.",
  similaire: "Propose-moi un exercice similaire, sans donner la solution tout de suite.",
} as const;

/** Le quota restant n'est affiché que lorsqu'il devient utile de le savoir. */
const SEUIL_QUOTA = 3;

/** Réduit une photo à 1 600 px de côté et la convertit en data URL. */
async function compressImage(file: File): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Lecture impossible"));
    reader.readAsDataURL(file);
  });

  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new window.Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("Image invalide"));
      element.src = dataUrl;
    });
    const max = 1600;
    const ratio = Math.min(1, max / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * ratio);
    canvas.height = Math.round(image.height * ratio);
    const context = canvas.getContext("2d");
    if (!context) return dataUrl;
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.72);
  } catch {
    return dataUrl;
  }
}

const MAX_IMAGES = 3;

/**
 * Petit compteur pendant l'attente : au-delà de quelques secondes, l'élève
 * voit que le travail avance au lieu de croire que l'assistant est bloqué.
 */
function AttenteReflexion() {
  const [secondes, setSecondes] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setSecondes((current) => current + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <p className="flex items-center gap-2 py-0.5 text-[0.8rem] text-ink-muted">
      <Loader2 size={13} className="animate-spin" aria-hidden="true" />
      {fr.ai.reflexion}
      {secondes >= 3 && (
        <span className="text-[0.68rem] tabular-nums opacity-70">· {secondes} s</span>
      )}
    </p>
  );
}

/**
 * Assistant IA : un espace volontairement sobre. Le contexte tient dans le
 * sous-titre, les modes ne s'affichent qu'au début d'une conversation et les
 * actions n'accompagnent que la dernière réponse : l'élève lit la réponse,
 * pas l'interface.
 */
export function AiPanel() {
  const { aiOpen, setAiOpen } = useUi();
  const {
    messages,
    conversations,
    mode,
    setMode,
    context,
    setContext,
    streaming,
    error,
    errorCode,
    note,
    remaining,
    provider,
    send,
    stop,
    newConversation,
    loadConversation,
    clearHistory,
    saveToNotes,
  } = useAi();
  const { chapitres } = useContent();
  const { profile } = useProfile();
  const { toast } = useUi();

  const [prompt, setPrompt] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [showContext, setShowContext] = useState(false);
  const [busyImage, setBusyImage] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const stickToBottom = useRef(true);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  useEffect(() => {
    if (!aiOpen) return;
    if (profile) {
      setContext({ niveau: profile.niveau, serie: profile.serie });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aiOpen, profile?.niveau, profile?.serie]);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element || !stickToBottom.current) return;
    // Défilement instantané : `smooth` relançait une animation à chaque
    // morceau reçu, ce qui rendait le flux saccadé et coûteux.
    element.scrollTop = element.scrollHeight;
  }, [messages, streaming]);

  // À l'ouverture, on revient en bas de la conversation.
  useEffect(() => {
    if (!aiOpen) return;
    stickToBottom.current = true;
    const element = scrollRef.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [aiOpen]);

  const handleScroll = () => {
    const element = scrollRef.current;
    if (!element) return;
    stickToBottom.current =
      element.scrollHeight - element.scrollTop - element.clientHeight < 96;
  };

  const chapitresDisponibles = useMemo(
    () =>
      chapitres.filter(
        (chapitre) =>
          chapitre.niveau === context.niveau &&
          (!context.matiere || chapitre.matiere === context.matiere) &&
          (!context.serie ||
            !chapitre.series.length ||
            chapitre.series.includes(context.serie)),
      ),
    [chapitres, context.niveau, context.matiere, context.serie],
  );

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (!selected.length) return;

    if (images.length + selected.length > MAX_IMAGES) {
      toast(fr.ai.tropImages, "error");
      return;
    }

    setBusyImage(true);
    try {
      const compressed = await Promise.all(selected.map((file) => compressImage(file)));
      setImages((current) => [...current, ...compressed].slice(0, MAX_IMAGES));
      if (mode !== "correction") setMode("correction");
    } finally {
      setBusyImage(false);
    }
  };

  const handleSubmit = async (event?: React.FormEvent) => {
    event?.preventDefault();
    if (streaming) return;
    const text = prompt.trim();
    if (!text && images.length === 0) return;
    const outgoing = text || fr.ai.placeholderCorrection;
    setPrompt("");
    const attached = images;
    setImages([]);
    stickToBottom.current = true;
    await send(outgoing, { images: attached });
  };

  const copier = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      toast(fr.ai.copie, "success");
    } catch {
      toast(fr.ai.erreur, "error");
    }
  };

  const relancer = async (kind: keyof typeof RELANCES) => {
    if (streaming) return;
    await send(RELANCES[kind]);
  };

  const choisirMode = (id: AiMode) => {
    setMode(id);
    inputRef.current?.focus();
  };

  const dernierChapitre = chapitres.find(
    (chapitre) => chapitre.id === context.chapitreId,
  );

  const contexteLabel = `${fr.niveaux[context.niveau]}${context.serie ? ` · ${SERIE_LABELS[context.serie]}` : ""}${
    dernierChapitre ? ` · ${dernierChapitre.titre}` : ""
  }`;

  const enAttente =
    streaming && messages.at(-1)?.role === "assistant" && !messages.at(-1)?.content;

  const dernierUtilisateur = [...messages].reverse().find((message) => message.role === "user");

  const reessayer = () => {
    if (streaming || !dernierUtilisateur) return;
    void send(dernierUtilisateur.content);
  };

  // `remaining` vaut null en Premium (illimité) : rien à afficher.
  const quota =
    remaining === null
      ? null
      : remaining === 0
        ? fr.ai.limiteAtteinte
        : remaining === 1
          ? fr.ai.limiteUn
          : remaining <= SEUIL_QUOTA
            ? fr.ai.limite.replace("{n}", String(remaining))
            : null;

  return (
    <SidePanel
      open={aiOpen}
      onClose={() => setAiOpen(false)}
      title={fr.ai.title}
      className="ia-panel"
      subtitle={
        <button
          type="button"
          onClick={() => setShowContext((current) => !current)}
          aria-expanded={showContext}
          title={fr.ai.changerContexte}
          className="inline-flex max-w-full items-center gap-1 transition-colors hover:text-ink"
        >
          <span className="truncate">{contexteLabel}</span>
          <ChevronDown
            size={12}
            className={cn("shrink-0 transition-transform", showContext && "rotate-180")}
            aria-hidden="true"
          />
        </button>
      }
      badge={provider === "mock" ? fr.commun.demo : undefined}
      headerActions={
        <>
          <button
            type="button"
            onClick={newConversation}
            className="icon-btn h-8 w-8"
            aria-label={fr.ai.nouveau}
            title={fr.ai.nouveau}
          >
            <MessageSquarePlus size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setShowHistory((current) => !current)}
            className={cn("icon-btn h-8 w-8", showHistory && "text-[var(--accent)]")}
            aria-label={fr.ai.historique}
            aria-pressed={showHistory}
            title={fr.ai.historique}
          >
            <History size={15} aria-hidden="true" />
          </button>
        </>
      }
      footer={
        <form onSubmit={handleSubmit} className="px-3 pb-3 pt-2.5">
          {images.length > 0 && (
            <div className="mb-2 flex flex-wrap items-center gap-1.5">
              {images.map((image, index) => (
                <div key={`${index}-${image.slice(-24)}`} className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt={fr.ai.photoAjoutee}
                    className="h-12 w-12 rounded-lg border border-line object-cover"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setImages((current) => current.filter((_, position) => position !== index))
                    }
                    className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-line bg-[var(--bg-elevated)] text-ink-soft"
                    aria-label={fr.actions.supprimer}
                  >
                    <X size={11} aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Le contour de la zone de saisie remplace l'anneau de focus du champ. */}
          <div className="ia-saisie flex items-end gap-1 px-1.5 py-1.5">
            {/* Sur téléphone, ce bouton propose aussi l'appareil photo. */}
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-[var(--surface-hover)] hover:text-ink disabled:opacity-50"
              aria-label={fr.ai.joindre}
              title={fr.ai.joindre}
              disabled={busyImage}
            >
              {busyImage ? (
                <Loader2 size={15} className="animate-spin" aria-hidden="true" />
              ) : (
                <ImageIcon size={15} aria-hidden="true" />
              )}
            </button>
            <textarea
              ref={inputRef}
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              data-autofocus
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void handleSubmit();
                }
              }}
              rows={1}
              style={{ outline: "none" }}
              placeholder={PLACEHOLDERS[mode]}
              className="field-sizing-content max-h-28 min-h-[2rem] flex-1 resize-none bg-transparent px-1 py-1.5 text-[0.88rem] text-ink outline-none placeholder:text-ink-muted"
              aria-label={fr.ai.placeholder}
            />
            {streaming ? (
              <button
                type="button"
                onClick={stop}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-line text-ink-soft"
                aria-label={fr.ai.arreter}
              >
                <Square size={13} aria-hidden="true" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={(!prompt.trim() && images.length === 0) || remaining === 0 || !online}
                className="ia-envoyer shrink-0"
                aria-label={fr.ai.envoyer}
              >
                <ArrowUp size={15} aria-hidden="true" />
              </button>
            )}
          </div>

          {images.length > 0 && (
            <p className="mt-1.5 text-[0.66rem] leading-snug text-ink-muted">{fr.ai.rappelPhoto}</p>
          )}

          {quota && (
            <p className="mt-1.5 flex justify-center">
              <span className="ia-quota">{quota}</span>
            </p>
          )}

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFile}
          />
        </form>
      }
    >
      {showContext && (
        <div className="grid gap-2 border-b border-line px-4 py-3">
          <label className="grid grid-cols-[4.5rem_1fr] items-center gap-2 text-[0.7rem] text-ink-muted">
            <span>{fr.ai.niveau}</span>
            <select
              value={context.niveau}
              onChange={(event) => {
                const niveau = event.target.value as NiveauId;
                setContext({
                  niveau,
                  matiere:
                    context.matiere && matieresDuNiveau(niveau).includes(context.matiere)
                      ? context.matiere
                      : null,
                  chapitreId: null,
                  chapitreTitre: null,
                });
              }}
              className="input py-1 text-[0.76rem]"
            >
              {NIVEAUX.map((niveau) => (
                <option key={niveau} value={niveau}>
                  {fr.niveaux[niveau]}
                </option>
              ))}
            </select>
          </label>

          {context.niveau !== "3eme" && (
            <label className="grid grid-cols-[4.5rem_1fr] items-center gap-2 text-[0.7rem] text-ink-muted">
              <span>{fr.ai.serie}</span>
              <select
                value={context.serie ?? ""}
                onChange={(event) =>
                  setContext({
                    serie: (event.target.value || null) as SerieId | null,
                    chapitreId: null,
                    chapitreTitre: null,
                  })
                }
                className="input py-1 text-[0.76rem]"
              >
                <option value="">{fr.series.aucune}</option>
                {SERIES.map((serie) => (
                  <option key={serie} value={serie}>
                    {fr.series[serie]}
                  </option>
                ))}
              </select>
            </label>
          )}

          <label className="grid grid-cols-[4.5rem_1fr] items-center gap-2 text-[0.7rem] text-ink-muted">
            <span>{fr.ai.matiere}</span>
            <select
              value={context.matiere ?? ""}
              onChange={(event) =>
                setContext({
                  matiere: (event.target.value || null) as MatiereId | null,
                  chapitreId: null,
                  chapitreTitre: null,
                })
              }
              className="input py-1 text-[0.76rem]"
            >
              <option value="">{fr.matieres.toutes}</option>
              {matieresDuNiveau(context.niveau).map((matiere) => (
                <option key={matiere} value={matiere}>
                  {fr.matieres[matiere]}
                </option>
              ))}
            </select>
          </label>

          <label className="grid grid-cols-[4.5rem_1fr] items-center gap-2 text-[0.7rem] text-ink-muted">
            <span>{fr.ai.chapitre}</span>
            <select
              value={context.chapitreId ?? ""}
              onChange={(event) => {
                const chapitre = chapitresDisponibles.find(
                  (item) => item.id === event.target.value,
                );
                setContext({
                  chapitreId: chapitre?.id ?? null,
                  chapitreTitre: chapitre?.titre ?? null,
                  matiere: chapitre?.matiere ?? context.matiere,
                });
              }}
              className="input py-1 text-[0.76rem]"
            >
              <option value="">{fr.ai.aucunChapitre}</option>
              {chapitresDisponibles.map((chapitre) => (
                <option key={chapitre.id} value={chapitre.id}>
                  {chapitre.titre}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      {showHistory ? (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex items-center justify-between px-4 py-2.5">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              {fr.ai.historique}
            </p>
            {conversations.length > 0 && (
              <button
                type="button"
                onClick={clearHistory}
                className="inline-flex items-center gap-1 text-[0.68rem] text-ink-muted transition-colors hover:text-[var(--ia-corail-fort)]"
              >
                <Trash2 size={12} aria-hidden="true" />
                {fr.actions.supprimer}
              </button>
            )}
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-4">
            {conversations.length === 0 ? (
              <p className="px-2 py-6 text-center text-[0.78rem] text-ink-muted">
                {fr.ai.aucuneConversation}
              </p>
            ) : (
              <ul className="space-y-1">
                {conversations.map((conversation) => (
                  <li key={conversation.id}>
                    <button
                      type="button"
                      onClick={() => {
                        loadConversation(conversation.id);
                        setShowHistory(false);
                      }}
                      className="w-full rounded-xl px-3 py-2 text-left transition-colors hover:bg-[var(--surface)]"
                    >
                      <span className="block truncate text-[0.8rem] text-ink">
                        {conversation.titre}
                      </span>
                      <span className="mt-0.5 block truncate text-[0.66rem] text-ink-muted">
                        {formatRelative(conversation.updatedAt)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : (
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="min-h-0 flex-1 overflow-y-auto px-4 py-4"
        >
          {messages.length === 0 ? (
            <div className="flex min-h-full flex-col justify-center py-4">
              <p className="ia-titre text-center">
                {fr.ai.bienvenueTitre}
              </p>
              <div className="ia-modes mx-auto mt-5 w-full max-w-xs">
                {MODES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => choisirMode(item.id)}
                      aria-pressed={mode === item.id}
                      data-couleur={item.couleur}
                      className="ia-mode"
                    >
                      <span className="ia-mode__icone" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-8 text-center text-[0.68rem] text-ink-muted">{fr.ai.mentionIA}</p>
            </div>
          ) : (
            <ul className="space-y-6">
              {messages.map((message, index) => {
                const isLast = index === messages.length - 1;

                if (message.role === "user") {
                  return (
                    <li key={message.id} className="flex justify-end">
                      <div className="ia-bulle-eleve max-w-[85%]">
                        {message.imageUrl && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={message.imageUrl}
                            alt={fr.ai.photoAjoutee}
                            className="mb-2 max-h-40 rounded-lg object-contain"
                          />
                        )}
                        <p className="whitespace-pre-wrap text-[0.86rem] leading-relaxed">
                          {message.content}
                        </p>
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={message.id}>
                    <div className="ia-bulle-ia">
                      <span className="ia-avatar absolute -top-1.5 -left-1.5" aria-hidden="true">
                        <Sparkles size={9} />
                      </span>
                      {message.content ? (
                        <StreamingMarkdown
                          content={message.content}
                          streaming={streaming && isLast}
                          compact
                        />
                      ) : enAttente && isLast ? (
                        <AttenteReflexion />
                      ) : null}

                      {isLast && !streaming && message.content && (
                        <div className="mt-3 flex flex-wrap items-center gap-2 whitespace-nowrap">
                          {message.content.includes("La réponse s'est interrompue") && (
                            <button
                              type="button"
                              onClick={reessayer}
                              className="ia-pastille"
                            >
                              {fr.ai.reessayer}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => relancer("autre")}
                            className="ia-pastille"
                          >
                            {fr.ai.expliqueAutrement}
                          </button>
                          <button
                            type="button"
                            onClick={() => relancer("similaire")}
                            className="ia-pastille"
                          >
                            {fr.ai.exerciceSimilaire}
                          </button>
                          <span className="ml-auto flex items-center">
                            <button
                              type="button"
                              onClick={() => copier(message.content)}
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-[var(--surface-hover)] hover:text-ink disabled:opacity-50"
                              aria-label={fr.ai.copier}
                              title={fr.ai.copier}
                            >
                              <Copy size={13} aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => saveToNotes(message)}
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-[var(--surface-hover)] hover:text-ink disabled:opacity-50"
                              aria-label={fr.ai.enregistrer}
                              title={fr.ai.enregistrer}
                            >
                              <NotebookPen size={13} aria-hidden="true" />
                            </button>
                          </span>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {!online && (
            <p className="mt-3 rounded-xl border bord-jaune bg-[var(--ia-jaune-soft)] px-3 py-2 text-[0.74rem] text-[var(--ia-jaune-fort)]">
              {fr.ai.horsConnexion}
            </p>
          )}

          {error && (
            <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border bord-corail bg-[var(--ia-corail-soft)] px-3 py-2 text-[0.74rem] text-[var(--ia-corail-fort)]">
              <span className="min-w-0 flex-1">{error}</span>
              {/* Réessayer n'a pas de sens sur un quota épuisé : on le masque. */}
              {dernierUtilisateur && errorCode !== "quota" && (
                <button
                  type="button"
                  onClick={reessayer}
                  disabled={streaming}
                  className="inline-flex items-center gap-1 rounded-full border bord-corail px-2 py-0.5 font-medium transition-colors hover:bg-[var(--ia-corail-soft)] disabled:opacity-50"
                >
                  <RotateCcw size={11} aria-hidden="true" />
                  {fr.ai.reessayer}
                </button>
              )}
            </div>
          )}

          {note && (
            <p className="mt-3 text-[0.7rem] leading-snug text-ink-muted">{note}</p>
          )}
        </div>
      )}
    </SidePanel>
  );
}

/** Identifiant stable pour les messages générés localement. */
export const aiMessageId = () => uid("msg");
