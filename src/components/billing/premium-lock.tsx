import Link from "next/link";
import { Lock, Sparkles } from "lucide-react";

import { fr } from "@/lib/i18n/fr";
import { cn } from "@/lib/utils";

/** Encart affiché à la place d'un contenu réservé aux abonnés. */
export function PremiumLock({
  titre,
  texte,
  cta,
  href = "/compte",
  className,
}: {
  titre: string;
  texte: string;
  cta?: string;
  /** Où mène le bouton (par défaut : la page Compte et ses offres). */
  href?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-soft)] px-4 py-4",
        className,
      )}
    >
      <p className="flex items-center gap-1.5 text-[0.82rem] font-semibold text-ink">
        <Lock size={13} className="text-[var(--accent)]" aria-hidden="true" />
        {titre}
      </p>
      <p className="mt-1 text-[0.76rem] leading-relaxed text-ink-soft">{texte}</p>
      <Link
        href={href}
        className="mt-3 inline-flex rounded-full bg-[var(--accent-strong)] px-3 py-1.5"
      >
        {/* Couleur sur le span : la règle globale `a { color: inherit }` l'emporterait. */}
        <span className="inline-flex items-center gap-1.5 text-[0.74rem] font-medium text-[var(--accent-contrast)]">
          <Sparkles size={12} aria-hidden="true" />
          {cta ?? fr.premium.cta}
        </span>
      </Link>
    </div>
  );
}
