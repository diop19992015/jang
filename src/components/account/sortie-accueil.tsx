"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type MouseEvent, type ReactNode } from "react";
import { Loader2, LogOut } from "lucide-react";

import { useAccount } from "@/components/providers/account-provider";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { fr } from "@/lib/i18n/fr";

const t = fr.compte;

/**
 * Retour à la page d'accueil : un élève connecté se voit d'abord proposer de
 * se déconnecter (ou de rester connecté). Fermer la fenêtre annule le retour.
 */
export function useSortieAccueil() {
  const { etat, deconnecter } = useAccount();
  const router = useRouter();
  const pathname = usePathname();
  const [ouvert, setOuvert] = useState(false);
  const [pending, setPending] = useState(false);

  const proposer = etat.connecte && pathname !== "/";

  const aller = () => {
    setOuvert(false);
    router.push("/");
  };

  const demander = () => {
    if (proposer) setOuvert(true);
    else router.push("/");
  };

  const dialogue = (
    <Modal open={ouvert} onClose={() => setOuvert(false)} title={t.quitterTitre} size="sm">
      <p className="text-[0.82rem] text-ink-muted">
        {t.connecteEn} {etat.identifiant}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          size="md"
          disabled={pending}
          data-autofocus
          onClick={async () => {
            setPending(true);
            await deconnecter();
            setPending(false);
            aller();
          }}
        >
          {pending ? (
            <Loader2 size={14} className="animate-spin" aria-hidden="true" />
          ) : (
            <LogOut size={14} aria-hidden="true" />
          )}
          {t.deconnexion}
        </Button>
        <Button variant="ghost" size="md" disabled={pending} onClick={aller}>
          {t.resterConnecte}
        </Button>
      </div>
    </Modal>
  );

  return { proposer, demander, dialogue };
}

/** Lien vers l'accueil (logo, page introuvable) qui passe par `useSortieAccueil`. */
export function LienAccueil({
  className,
  ariaLabel,
  children,
}: {
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}) {
  const { proposer, demander, dialogue } = useSortieAccueil();

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Nouvel onglet (Ctrl, Cmd, Maj, clic du milieu) : on laisse faire.
    if (!proposer || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    demander();
  };

  return (
    <>
      <Link href="/" className={className} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </Link>
      {dialogue}
    </>
  );
}
