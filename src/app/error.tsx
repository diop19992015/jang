"use client";

import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useEffect } from "react";

import { Marque } from "@/components/brand/logo";
import { fr } from "@/lib/i18n/fr";

/** Panne d'une page : l'élève peut réessayer ou revenir à son tableau de bord. */
export default function Panne({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center justify-center px-5 py-16 text-center">
      <Marque className="h-14 w-14" />
      <h1 className="mt-6 font-display text-[clamp(1.8rem,1.4rem+2vw,2.6rem)] font-semibold leading-tight text-ink">
        {fr.commun.panne}
      </h1>
      <p className="mt-3 max-w-sm text-[0.9rem] leading-relaxed text-ink-muted">{fr.commun.panneTexte}</p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={() => retry()} className="btn btn-primary">
          <RotateCcw size={14} aria-hidden="true" />
          {fr.actions.reessayer}
        </button>
        <Link href="/tableau-de-bord" className="btn btn-ghost">
          <ArrowLeft size={14} aria-hidden="true" />
          {fr.commun.retourTableau}
        </Link>
      </div>
    </main>
  );
}
