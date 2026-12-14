"use client";

import { Check, Crown, Minus, UserRound } from "lucide-react";
import type { ReactNode } from "react";

import { useAccount } from "@/components/providers/account-provider";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { fr } from "@/lib/i18n/fr";
import { cn } from "@/lib/utils";

const t = fr.commencer;

function Colonne({
  titre,
  icone,
  lignes,
  ton,
}: {
  titre: string;
  icone: ReactNode;
  lignes: string[];
  ton: "limite" | "gratuit" | "premium";
}) {
  return (
    <div
      className={cn(
        "rounded-xl border px-3 py-2.5",
        ton === "limite" && "border-line",
        ton === "gratuit" && "bord-violet bg-[var(--ia-violet-soft)]",
        ton === "premium" && "bord-jaune bg-[var(--ia-jaune-soft)]",
      )}
    >
      <p className="flex items-center gap-1.5 text-[0.8rem] font-semibold text-ink">
        {icone}
        {titre}
      </p>
      <ul className="mt-1.5 space-y-1">
        {lignes.map((ligne) => (
          <li key={ligne} className="flex items-start gap-1.5 text-[0.76rem] leading-snug text-ink-soft">
            {ton === "limite" ? (
              <Minus size={12} className="mt-0.5 shrink-0 text-ink-muted" aria-hidden="true" />
            ) : (
              <Check size={12} className="mt-0.5 shrink-0 text-[var(--ia-menthe-fort)]" aria-hidden="true" />
            )}
            {ligne}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Avant de continuer sans compte : ce que l'invité n'a pas, ce qu'apporte un
 * compte gratuit, et le Premium qui seul ouvre 100 % du contenu.
 */
export function FenetreInvite({
  ouverte,
  onFermer,
  onContinuer,
}: {
  ouverte: boolean;
  /** Fermer = rester sur « Crée ton compte ». */
  onFermer: () => void;
  onContinuer: () => void;
}) {
  const { etat } = useAccount();
  const { chapitresInvite, iaInvite, iaGratuit } = etat.comparatif;
  const n = (texte: string, valeur: number) => texte.replace("{n}", String(valeur));

  return (
    <Modal open={ouverte} onClose={onFermer} title={t.inviteTitre} size="sm">
      <div className="space-y-2">
        <Colonne
          ton="limite"
          titre={t.inviteInvite}
          icone={<UserRound size={13} aria-hidden="true" />}
          lignes={[n(t.inviteChapitres, chapitresInvite), n(t.inviteIa, iaInvite), t.inviteAppareil]}
        />
        <Colonne
          ton="gratuit"
          titre={t.inviteGratuit}
          icone={<UserRound size={13} className="text-[var(--ia-violet-fort)]" aria-hidden="true" />}
          lignes={[t.inviteTousChapitres, n(t.inviteIa, iaGratuit), t.inviteSauvegarde]}
        />
        <Colonne
          ton="premium"
          titre={t.invitePremium}
          icone={<Crown size={13} className="text-[var(--ia-jaune-fort)]" aria-hidden="true" />}
          lignes={[t.inviteCent, t.inviteIllimite]}
        />
      </div>
      <div className="mt-4 grid gap-2">
        <Button size="md" className="w-full justify-center" data-autofocus onClick={onFermer}>
          {t.inviteCreer}
        </Button>
        <Button variant="ghost" size="md" className="w-full justify-center" onClick={onContinuer}>
          {t.inviteContinuer}
        </Button>
      </div>
    </Modal>
  );
}
