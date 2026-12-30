"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

import { lenisGlobal } from "@/components/effects/smooth-scroll";
import { cn } from "@/lib/utils";

/** Le bouton apparaît après un écran et demi de défilement. */
const SEUIL_ECRANS = 1.5;

/**
 * Bouton « Remonter en haut » : en bas à gauche (les bulles de l'assistant
 * et du bloc-notes sont à droite), au-dessus de la barre de navigation sur
 * mobile. Remonte en moins d'une seconde, même sur une très longue page.
 */
export function Remonter({ barreMobile = false }: { barreMobile?: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let image = 0;
    const mesurer = () => {
      cancelAnimationFrame(image);
      image = requestAnimationFrame(() =>
        setVisible(window.scrollY > window.innerHeight * SEUIL_ECRANS),
      );
    };
    mesurer();
    window.addEventListener("scroll", mesurer, { passive: true });
    window.addEventListener("resize", mesurer);
    return () => {
      cancelAnimationFrame(image);
      window.removeEventListener("scroll", mesurer);
      window.removeEventListener("resize", mesurer);
    };
  }, []);

  const remonter = () => {
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = lenisGlobal.__jangLenis;
    if (lenis) {
      lenis.scrollTo(0, reduit ? { immediate: true } : { duration: 0.8 });
    } else {
      window.scrollTo({ top: 0, behavior: reduit ? "auto" : "smooth" });
    }
    // Le clavier repart du haut de la page, pas du bouton.
    const principal = document.querySelector<HTMLElement>("main");
    if (principal) {
      if (!principal.hasAttribute("tabindex")) principal.setAttribute("tabindex", "-1");
      principal.focus({ preventScroll: true });
    }
  };

  return (
    <button
      type="button"
      onClick={remonter}
      aria-label="Remonter en haut de la page"
      title="Remonter en haut"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cn(
        "fixed left-4 z-[54] flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-[var(--bg-elevated)] text-ink-soft shadow-lg transition-[opacity,transform] duration-200 hover:text-ink active:scale-95 no-print md:left-6",
        barreMobile ? "bottom-[86px] md:bottom-6" : "bottom-6",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  );
}
