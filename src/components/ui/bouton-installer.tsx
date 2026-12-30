"use client";

import { Download } from "lucide-react";

import { useInstall } from "@/components/providers/install-provider";
import { useUi } from "@/components/providers/ui-provider";
import { cn } from "@/lib/utils";

/**
 * Bouton « Installer l'app » des barres du haut (accueil et application).
 * Il n'apparaît que si l'installation est réellement possible : le
 * navigateur l'a proposée, ou iPhone / iPad (marche à suivre via Partager).
 * Le bouton permanent, avec l'aide pour les autres navigateurs, est dans
 * les Réglages.
 */
export function BoutonInstaller({
  className,
  toujours = false,
}: {
  className?: string;
  /** Visible même si le navigateur n'a rien proposé (sauf appli déjà installée). */
  toujours?: boolean;
}) {
  const { peutInstaller, ios, installee, installer } = useInstall();
  const { toast } = useUi();
  if (installee || (!toujours && !peutInstaller && !ios)) return null;

  const lancer = async () => {
    if (peutInstaller) {
      if (await installer()) toast("Kayjang est installée sur ton écran d'accueil.", "success");
    } else if (ios) {
      toast("Touche Partager, puis « Sur l'écran d'accueil ».", "info");
    } else {
      toast("Ouvre le menu du navigateur (⋮), puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».", "info");
    }
  };

  return (
    <button
      type="button"
      onClick={lancer}
      className={cn(
        "flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent-strong)] px-3 py-1.5 text-[0.74rem] font-semibold text-[var(--accent-contrast)] shadow-[0_0_0_3px_var(--accent-soft)] transition-transform hover:scale-[1.03] sm:min-h-0",
        className,
      )}
      aria-label="Installer Kayjang sur l'écran d'accueil"
      title="Installer sur l'écran d'accueil"
    >
      <Download size={14} aria-hidden="true" />
      {/* Accueil, petit écran et grand texte : l'icône seule (le nom reste lu). */}
      <span className="@max-[18.5rem]/entete:hidden">
        Installer<span className="hidden sm:inline"> l&apos;app</span>
      </span>
    </button>
  );
}
