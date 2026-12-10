import { Skeleton } from "@/components/ui/primitives";
import { fr } from "@/lib/i18n/fr";

/** Squelette affiché le temps que l'index des contenus arrive. */
export function ChargementContenu() {
  return (
    <div className="space-y-4" aria-busy="true">
      <span className="sr-only">{fr.commun.chargement}</span>
      <Skeleton className="h-9 w-2/3 max-w-md" />
      <Skeleton className="h-4 w-1/2 max-w-sm" />
      <div className="grid gap-3 pt-2 sm:grid-cols-2">
        {[0, 1, 2, 3].map((item) => (
          <Skeleton key={item} className="h-28 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
