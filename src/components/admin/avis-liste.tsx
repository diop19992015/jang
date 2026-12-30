"use client";

import Link from "next/link";
import { useState, useTransition, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";

import { repondreAvisAction } from "@/app/admin/actions";
import { IdentiteEleve, contactEleve, nomClasse, nomEleve } from "@/components/admin/identite-eleve";
import { Button } from "@/components/ui/button";
import type { Eleve } from "@/lib/admin/eleves";
import { AVIS_MAX, type Avis } from "@/lib/avis/types";
import { fr } from "@/lib/i18n/fr";

const t = fr.admin.avis;
const DATE = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Africa/Dakar",
});

/** Un avis, l'identité de son auteur et la réponse. `dansFiche` : l'auteur est déjà à l'écran. */
export function AvisAdmin({
  avis,
  eleve = null,
  dansFiche = false,
}: {
  avis: Avis;
  eleve?: Eleve | null;
  dansFiche?: boolean;
}) {
  const [reponse, setReponse] = useState(avis.reponse);
  const [texte, setTexte] = useState(avis.reponse ?? "");
  const [edition, setEdition] = useState(!avis.reponse);
  const [retour, setRetour] = useState<{ ok: boolean; message: string } | null>(null);
  const [enCours, demarrer] = useTransition();

  const envoyer = (event: FormEvent) => {
    event.preventDefault();
    demarrer(async () => {
      const resultat = await repondreAvisAction({ id: avis.id, reponse: texte }).catch(() => null);
      setRetour(resultat ?? { ok: false, message: t.erreur });
      if (resultat?.ok) {
        setReponse(texte.trim());
        setEdition(false);
      }
    });
  };

  return (
    <article className={dansFiche ? "border-t border-line pt-3" : "glass rounded-2xl p-4 sm:p-5"}>
      <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        {dansFiche ? (
          <p className="text-[0.72rem] font-semibold text-ink-soft">{fr.avis.types[avis.type]}</p>
        ) : (
          <h2 className="text-[0.92rem] font-semibold text-ink">{eleve ? nomEleve(eleve) : t.eleveInconnu}</h2>
        )}
        <time dateTime={avis.creeLe} className="text-[0.72rem] text-ink-muted">
          {DATE.format(new Date(avis.creeLe))}
        </time>
      </header>
      {eleve && (
        <>
          <p className="mt-0.5 break-all text-[0.76rem] text-ink-muted">
            <span className="font-mono tracking-wider text-ink">{eleve.numero}</span> · {contactEleve(eleve)}
            {eleve.parcours ? ` · ${nomClasse(eleve.parcours)}` : ""}
          </p>
          <details className="mt-1.5 text-[0.76rem]">
            <summary className="cursor-pointer text-[var(--accent)]">{t.fiche}</summary>
            <IdentiteEleve eleve={eleve} />
            <Link
              href={`/admin/eleves/${eleve.id}`}
              prefetch={false}
              className="mt-2 inline-block py-1 text-[var(--accent)] underline underline-offset-2"
            >
              {t.ficheComplete}
            </Link>
          </details>
        </>
      )}

      {!dansFiche && (
        <p className="mt-3 text-[0.72rem] font-semibold text-ink-soft">{fr.avis.types[avis.type]}</p>
      )}
      <p className="mt-1 whitespace-pre-wrap break-words text-[0.9rem] leading-relaxed text-ink">{avis.message}</p>
      {avis.page && (
        <p className="mt-1.5 break-all text-[0.74rem] text-ink-muted">
          {fr.avis.chapitre}{" "}
          <Link href={avis.page} className="underline underline-offset-2 hover:text-ink">
            {avis.page.replace("/chapitre/", "")}
          </Link>
        </p>
      )}

      {reponse && !edition ? (
        <div className="mt-3 rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3.5 py-3">
          <p className="text-[0.72rem] font-semibold text-ink">{t.taReponse}</p>
          <p className="mt-1 whitespace-pre-wrap break-words text-[0.86rem] text-ink">{reponse}</p>
          <button
            type="button"
            onClick={() => {
              setRetour(null);
              setEdition(true);
            }}
            className="mt-1.5 text-[0.74rem] text-[var(--accent)] underline underline-offset-2"
          >
            {t.modifier}
          </button>
        </div>
      ) : (
        <form onSubmit={envoyer} className="mt-3 space-y-2">
          <label className="block">
            <span className="mb-1 block text-[0.72rem] text-ink-muted">{t.repondre}</span>
            <textarea
              className="input min-h-20 resize-y"
              required
              maxLength={AVIS_MAX}
              value={texte}
              onChange={(event) => setTexte(event.target.value)}
            />
          </label>
          <Button type="submit" size="sm" disabled={enCours || !texte.trim()}>
            {enCours ? (
              <Loader2 size={13} className="animate-spin" aria-hidden="true" />
            ) : (
              <Send size={13} aria-hidden="true" />
            )}
            {t.envoyer}
          </Button>
        </form>
      )}
      {retour && (
        <p
          role={retour.ok ? "status" : "alert"}
          className={`mt-2 text-[0.76rem] ${retour.ok ? "text-ink-soft" : "text-[var(--ia-corail-fort)]"}`}
        >
          {retour.message}
        </p>
      )}
    </article>
  );
}
