import Link from "next/link";

import { PAGES_LEGALES, TITRES } from "@/lib/legal/textes";
import { cn } from "@/lib/utils";

/** Liens vers les trois pages légales (accueil, réglages, pages légales). */
export function LiensLegaux({ className }: { className?: string }) {
  return (
    <nav aria-label="Informations légales" className={cn("flex flex-wrap gap-x-4 gap-y-1", className)}>
      {PAGES_LEGALES.map((page) => (
        <Link
          key={page}
          href={`/legal/${page}`}
          className="inline-flex min-h-9 items-center underline underline-offset-2 hover:text-ink"
        >
          {TITRES[page]}
        </Link>
      ))}
    </nav>
  );
}
