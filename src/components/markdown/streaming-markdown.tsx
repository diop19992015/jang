import { memo } from "react";

import { Markdown } from "@/components/markdown/markdown";
import { decouperFlux, normaliserReponseIA } from "@/lib/markdown/reponse-ia";

/** Ne se redessine que lorsqu'une nouvelle ligne est terminée. */
const PartieStable = memo(function PartieStable({
  texte,
  compact,
}: {
  texte: string;
  compact: boolean;
}) {
  return <Markdown compact={compact}>{texte}</Markdown>;
});

/**
 * Réponse de l'assistant, rendue en Markdown + KaTeX, y compris pendant le flux.
 *
 * Le texte est d'abord remis en forme (`normaliserReponseIA`) pour que les
 * symboles de Gemini (`**`, `\(`, `$$`…) deviennent du gras et des formules.
 * Pendant la réponse, les lignes terminées sont rendues aussitôt ; seule la
 * ligne en train d'arriver reste en texte simple, sans ses symboles, et une
 * formule à moitié reçue n'est jamais affichée.
 */
export const StreamingMarkdown = memo(function StreamingMarkdown({
  content,
  streaming,
  compact = false,
}: {
  content: string;
  streaming: boolean;
  compact?: boolean;
}) {
  if (!streaming) return <Markdown compact={compact}>{normaliserReponseIA(content)}</Markdown>;

  const { stable, enCours } = decouperFlux(content);

  return (
    <>
      {stable && <PartieStable texte={normaliserReponseIA(stable)} compact={compact} />}
      {enCours && (
        <div className="prose-etude text-[0.94rem] leading-[1.7]">
          <p className="my-2">{enCours}</p>
        </div>
      )}
    </>
  );
});
