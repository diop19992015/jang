"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check } from "lucide-react";

import { useSettings } from "@/components/providers/settings-provider";
import { useUi } from "@/components/providers/ui-provider";
import { SectionApparence } from "@/components/settings/settings-view";
import { Button } from "@/components/ui/button";
import { fr } from "@/lib/i18n/fr";
import type { Settings } from "@/lib/types";

/**
 * Page Apparence : les choix s'appliquent tout de suite pour qu'on les voie,
 * « Enregistrer » les garde, « Annuler » revient aux réglages d'avant.
 */
export function ApparenceEnregistrable() {
  const { settings, ready, setSetting } = useSettings();
  const { toast } = useUi();
  const router = useRouter();
  const [avant, setAvant] = useState<Settings | null>(null);

  // Réglages à l'ouverture de la page, une fois chargés.
  if (ready && avant === null) setAvant(settings);

  const revenir = () => {
    if (window.history.length > 1) router.back();
    else router.push("/");
  };

  const enregistrer = () => {
    setAvant(settings);
    toast(fr.reglages.enregistres, "success");
    revenir();
  };

  const annuler = () => {
    if (avant) {
      for (const cle of Object.keys(avant) as (keyof Settings)[]) {
        setSetting(cle, avant[cle] as never);
      }
    }
    revenir();
  };

  return (
    <>
      <SectionApparence />
      <div className="sticky bottom-0 mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-line bg-[var(--bg)] py-3">
        <Button variant="ghost" size="md" onClick={annuler}>
          {fr.actions.annuler}
        </Button>
        <Button size="md" onClick={enregistrer} disabled={!ready}>
          <Check size={14} aria-hidden="true" />
          {fr.reglages.enregistrer}
        </Button>
      </div>
    </>
  );
}
