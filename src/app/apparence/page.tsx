import type { Metadata } from "next";

import { Logo } from "@/components/brand/logo";
import { ApparenceEnregistrable } from "@/components/settings/apparence-enregistrable";
import { PageTransition } from "@/components/ui/page-transition";
import { fr } from "@/lib/i18n/fr";

export const metadata: Metadata = {
  title: "Apparence",
  description: "Thème, taille du texte, animations et mode léger de Kayjang.",
  robots: { index: false, follow: false },
};

/**
 * Réglages d'apparence seuls, ouverts depuis l'accueil : accessibles sans
 * parcours (la page Réglages complète, elle, demande un profil).
 */
export default function ApparencePage() {
  return (
    <PageTransition>
      <header className="border-b border-line/60">
        <div className="wrap flex h-16 items-center">
          <Logo />
        </div>
      </header>
      <main className="wrap max-w-2xl py-8 sm:py-12">
        <h1 className="sr-only">{fr.reglages.apparence}</h1>
        <ApparenceEnregistrable />
      </main>
    </PageTransition>
  );
}
