"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { useSettings } from "@/components/providers/settings-provider";

/** Instance Lenis active, pour les commandes de défilement (bouton « Remonter »). */
export interface LenisActif {
  scrollTo: (cible: number, options?: { duration?: number; immediate?: boolean }) => void;
  destroy: () => void;
}

export const lenisGlobal = globalThis as { __jangLenis?: LenisActif | null };

/**
 * Défilement doux (Lenis), chargé à la demande et désactivé en Mode léger
 * ou si l'élève préfère réduire les animations.
 */
export function SmoothScroll() {
  const { lite, settings } = useSettings();
  const pathname = usePathname();

  useEffect(() => {
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      settings.animations === "reduites";
    if (lite || reduced) return;

    let lenis: LenisActif | null = null;
    let cancelled = false;

    import("lenis")
      .then(({ default: Lenis }) => {
        if (cancelled) return;
        lenis = new Lenis({
          autoRaf: true,
          lerp: 0.09,
          wheelMultiplier: 0.95,
          smoothWheel: true,
        });
        lenisGlobal.__jangLenis = lenis;
      })
      .catch(() => {
        /* défilement natif conservé */
      });

    return () => {
      cancelled = true;
      if (lenisGlobal.__jangLenis === lenis) lenisGlobal.__jangLenis = null;
      lenis?.destroy();
    };
  }, [lite, settings.animations]);

  useEffect(() => {
    if (pathname) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname]);

  return null;
}
