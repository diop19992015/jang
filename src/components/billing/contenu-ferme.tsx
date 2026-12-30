import { PremiumLock } from "@/components/billing/premium-lock";
import { fr } from "@/lib/i18n/fr";
import type { Verrou } from "@/lib/types";

const LIENS: Record<Verrou, string> = {
  compte: "/compte",
  parcours: "/commencer",
  "hors-parcours": "/cours",
  indisponible: "/tableau-de-bord",
};

/** Pourquoi ce contenu est fermé, et où aller. */
export function ContenuFerme({ verrou }: { verrou: Verrou }) {
  const t = fr.verrous[verrou];
  return <PremiumLock titre={t.titre} texte={t.texte} cta={t.cta} href={LIENS[verrou]} />;
}
