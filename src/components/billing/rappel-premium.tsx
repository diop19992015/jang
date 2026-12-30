"use client";

import Link from "next/link";
import { Clock } from "lucide-react";

import { useAccount } from "@/components/providers/account-provider";
import { rappelPremium } from "@/lib/billing/rappel";
import { fr } from "@/lib/i18n/fr";

/** Prévient l'élève que son pass se termine, ou vient de se terminer. */
export function RappelPremium() {
  const { etat } = useAccount();
  if (!etat.connecte || !etat.paywall || !etat.paiement) return null;
  const rappel = rappelPremium(etat.actifJusquAu);
  if (!rappel) return null;

  const t = fr.premium.rappel;
  const titre =
    rappel.type === "termine"
      ? t.termine
      : rappel.jours === 1
        ? t.dernierJour
        : t.bientot.replace("{jours}", String(rappel.jours));

  return (
    <aside
      role="status"
      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-soft)] px-4 py-3"
    >
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 text-[0.84rem] font-semibold text-ink">
          <Clock size={14} className="text-[var(--accent)]" aria-hidden="true" />
          {titre}
        </p>
        <p className="mt-0.5 text-[0.76rem] leading-relaxed text-ink-soft">{t.texte}</p>
      </div>
      <Link href="/compte" className="rounded-full bg-[var(--accent-strong)] px-3 py-1.5">
        <span className="text-[0.76rem] font-medium text-[var(--accent-contrast)]">{t.cta}</span>
      </Link>
    </aside>
  );
}
