"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { useAccount } from "@/components/providers/account-provider";
import { fr } from "@/lib/i18n/fr";

const t = fr.avis;

/** Une réponse attend l'élève : affiché en haut du tableau de bord. */
export function ReponseAvis() {
  const { etat } = useAccount();
  if (!etat.connecte || !etat.reponsesAvis) return null;
  return (
    <Link
      href="/avis"
      className="flex items-center gap-2 rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-soft)] px-4 py-3 text-[0.84rem] font-semibold text-ink"
    >
      <MessageCircle size={16} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
      <span className="flex-1">{etat.reponsesAvis > 1 ? t.nouvelles : t.nouvelle}</span>
      <ArrowRight size={14} aria-hidden="true" />
    </Link>
  );
}

/** Invitation discrète à donner son avis (tableau de bord, réglages). */
export function LienAvis() {
  const { etat } = useAccount();
  if (!etat.connecte) return null;
  return (
    <Link href="/avis" className="glass glass-hover flex items-center gap-3 rounded-2xl p-4">
      <MessageCircle size={18} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
      <span className="flex-1">
        <span className="block text-[0.88rem] font-semibold text-ink">{t.titre}</span>
        <span className="block text-[0.74rem] text-ink-muted">{t.invitation}</span>
      </span>
      <ArrowRight size={14} className="text-ink-muted" aria-hidden="true" />
    </Link>
  );
}
