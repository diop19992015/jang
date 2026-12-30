"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { Loader2, MessageCircle, Send } from "lucide-react";

import { useAccount } from "@/components/providers/account-provider";
import { useUi } from "@/components/providers/ui-provider";
import { PageHeader } from "@/components/shell/app-shell";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { AVIS_MAX, AVIS_MIN, TYPES_AVIS, type Avis, type TypeAvis } from "@/lib/avis/types";
import { fr } from "@/lib/i18n/fr";

const t = fr.avis;
const DATE = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "Africa/Dakar" });

/** L'élève donne son avis et lit les réponses. */
export function AvisEleve({ typeInitial, page }: { typeInitial: TypeAvis | null; page: string | null }) {
  const { etat, rafraichir } = useAccount();
  const { toast } = useUi();
  const [type, setType] = useState<TypeAvis | null>(typeInitial);
  const [message, setMessage] = useState("");
  const [liste, setListe] = useState<Avis[] | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const { connecte, compteId } = etat;

  useEffect(() => {
    if (!connecte || !compteId) return;
    const arret = new AbortController();
    void (async () => {
      const response = await fetch("/api/avis", { cache: "no-store", signal: arret.signal }).catch(() => null);
      if (arret.signal.aborted) return;
      const data = (await response?.json().catch(() => null)) as { avis?: Avis[] } | null;
      if (arret.signal.aborted) return;
      if (!response?.ok || !data?.avis) {
        setErreur(t.indisponible);
        return;
      }
      setListe(data.avis);
      if (data.avis.some((avis) => avis.reponse && !avis.lueLe)) {
        const lu = await fetch("/api/avis", { method: "PATCH" }).catch(() => null);
        if (lu?.ok && !arret.signal.aborted) void rafraichir();
      }
    })();
    return () => arret.abort();
  }, [connecte, compteId, rafraichir]);

  const envoyer = async (event: FormEvent) => {
    event.preventDefault();
    if (envoi) return;
    if (!type) {
      setErreur(t.choisir);
      return;
    }
    setEnvoi(true);
    setErreur(null);
    const response = await fetch("/api/avis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ compteId, type, message, page: type === "erreur" ? page : null }),
    }).catch(() => null);
    const data = (await response?.json().catch(() => null)) as { avis?: Avis; error?: string } | null;
    setEnvoi(false);
    if (!response?.ok || !data?.avis) {
      setErreur(data?.error ?? t.indisponible);
      return;
    }
    const nouveau = data.avis;
    setListe((avant) => [nouveau, ...(avant ?? [])]);
    setMessage("");
    toast(t.merci, "success");
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title={t.titre}
        description={t.aide}
        breadcrumb={[{ label: fr.nav.tableau, href: "/tableau-de-bord" }, { label: t.titre }]}
      />

      {!etat.chargement && !connecte ? (
        <GlassCard className="p-5 text-[0.86rem] text-ink-soft">{t.connexion}</GlassCard>
      ) : (
        <GlassCard className="p-5 sm:p-6">
          <form onSubmit={(event) => void envoyer(event)} className="space-y-4">
            <fieldset>
              <legend className="mb-2 text-[0.8rem] font-semibold text-ink">{t.sujet}</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {TYPES_AVIS.map((id) => (
                  <label
                    key={id}
                    className={`flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-[0.84rem] text-ink ${
                      type === id
                        ? "border-[var(--border-accent)] bg-[var(--accent-soft)] font-medium"
                        : "border-line hover:border-line-strong"
                    }`}
                  >
                    <input
                      type="radio"
                      name="type"
                      value={id}
                      checked={type === id}
                      onChange={() => setType(id)}
                      className="accent-[var(--accent-strong)]"
                    />
                    {t.types[id]}
                  </label>
                ))}
              </div>
            </fieldset>

            {type === "erreur" && page && (
              <p className="text-[0.76rem] text-ink-muted">
                {t.chapitre}{" "}
                <Link href={page} className="break-all underline underline-offset-2 hover:text-ink">
                  {page.split("/").at(-1)?.replace(/-/g, " ")}
                </Link>
              </p>
            )}

            <label className="block">
              <span className="mb-1.5 block text-[0.8rem] font-semibold text-ink">{t.message}</span>
              <textarea
                className="input min-h-32 resize-y"
                required
                minLength={AVIS_MIN}
                maxLength={AVIS_MAX}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={t.exemple}
              />
              <span className="mt-1 block text-right text-[0.68rem] text-ink-muted">
                {message.length} / {AVIS_MAX}
              </span>
            </label>

            {erreur && (
              <p
                role="alert"
                className="rounded-lg border bord-corail bg-[var(--ia-corail-soft)] px-3 py-2 text-[0.78rem] text-[var(--ia-corail-fort)]"
              >
                {erreur}
              </p>
            )}

            <Button type="submit" disabled={envoi || !connecte}>
              {envoi ? (
                <Loader2 size={14} className="animate-spin" aria-hidden="true" />
              ) : (
                <Send size={14} aria-hidden="true" />
              )}
              {t.envoyer}
            </Button>
          </form>
        </GlassCard>
      )}

      {liste && liste.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-[1.05rem] font-semibold text-ink">{t.mesAvis}</h2>
          {liste.map((avis) => (
            <GlassCard key={avis.id} className="p-4 sm:p-5">
              <p className="text-[0.7rem] text-ink-muted">
                {t.types[avis.type]} · {DATE.format(new Date(avis.creeLe))}
              </p>
              <p className="mt-1.5 whitespace-pre-wrap break-words text-[0.88rem] text-ink">{avis.message}</p>
              {avis.reponse ? (
                <div className="mt-3 rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3.5 py-3">
                  <p className="flex items-center gap-1.5 text-[0.72rem] font-semibold text-ink">
                    <MessageCircle size={13} className="text-[var(--accent)]" aria-hidden="true" />
                    {t.reponse}
                    {avis.reponduLe && (
                      <span className="font-normal text-ink-muted">· {DATE.format(new Date(avis.reponduLe))}</span>
                    )}
                  </p>
                  <p className="mt-1 whitespace-pre-wrap break-words text-[0.86rem] text-ink">{avis.reponse}</p>
                </div>
              ) : (
                <p className="mt-2 text-[0.74rem] text-ink-muted">{t.attente}</p>
              )}
            </GlassCard>
          ))}
        </section>
      )}
    </div>
  );
}
