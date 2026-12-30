"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Trash2 } from "lucide-react";

import { useAccount } from "@/components/providers/account-provider";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { MOT_SUPPRESSION } from "@/lib/account/suppression";
import { fr } from "@/lib/i18n/fr";
import { figerStockage } from "@/lib/storage";
import { oublierDonnees } from "@/lib/sync/proprietaire";

const t = fr.compte.suppression;

/** Suppression définitive du compte, après avoir écrit le mot demandé. */
export function SupprimerCompte() {
  const { etat } = useAccount();
  const [ouvert, setOuvert] = useState(false);
  const [mot, setMot] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  if (!etat.connecte) return null;

  const supprimer = async (event: FormEvent) => {
    event.preventDefault();
    setEnvoi(true);
    setErreur(null);
    const response = await fetch("/api/compte/suppression", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ compteId: etat.compteId, confirmation: MOT_SUPPRESSION }),
    }).catch(() => null);
    if (!response?.ok) {
      const data = (await response?.json().catch(() => null)) as { error?: string } | null;
      setErreur(data?.error ?? t.erreur);
      setEnvoi(false);
      return;
    }
    oublierDonnees();
    figerStockage();
    window.location.replace("/");
  };

  return (
    <div className="border-t border-line pt-3">
      <Button
        variant="quiet"
        size="sm"
        onClick={() => {
          setMot("");
          setErreur(null);
          setOuvert(true);
        }}
        className="text-[var(--ia-corail-fort)] hover:text-[var(--ia-corail)]"
      >
        <Trash2 size={13} aria-hidden="true" />
        {t.bouton}
      </Button>
      <Modal open={ouvert} onClose={() => !envoi && setOuvert(false)} title={t.titre} size="sm">
        <form onSubmit={supprimer}>
          <p className="text-[0.84rem] leading-relaxed text-ink-soft">{t.texte}</p>
          {etat.plan === "premium" && (
            <p className="mt-2 text-[0.84rem] font-semibold leading-relaxed text-ink">{t.premium}</p>
          )}
          <label className="mt-3 block">
            <span className="mb-1 block text-[0.76rem] text-ink-muted">
              {t.ecrire.replace("{mot}", MOT_SUPPRESSION)}
            </span>
            <input
              value={mot}
              onChange={(event) => setMot(event.target.value)}
              className="input"
              autoComplete="off"
              autoCapitalize="characters"
            />
          </label>
          {erreur && (
            <p role="alert" className="mt-2 text-[0.78rem] text-[var(--ia-corail-fort)]">
              {erreur}
            </p>
          )}
          <div className="mt-4 grid gap-2">
            <Button
              type="submit"
              className="w-full justify-center"
              disabled={envoi || mot.trim().toUpperCase() !== MOT_SUPPRESSION}
            >
              {envoi && <Loader2 size={14} className="animate-spin" aria-hidden="true" />}
              {t.confirmer}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full justify-center"
              disabled={envoi}
              onClick={() => setOuvert(false)}
            >
              {t.annuler}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
