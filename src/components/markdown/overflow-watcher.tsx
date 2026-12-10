"use client";

import { useEffect } from "react";

/**
 * Garde les formules et les tableaux lisibles en entier sur petit écran.
 *
 * - Une formule encadrée passe d'abord à la ligne (après =, +, ⇒… : voir
 *   globals.css). Si un morceau insécable reste trop large (grande fraction,
 *   système), sa taille est réduite jusqu'à `ECHELLE_MIN` pour tenir dans le
 *   cadre.
 * - Si cela ne suffit pas, ou pour un tableau trop large, l'élément reçoit
 *   `data-deborde` : la feuille de style affiche alors un bandeau « fais
 *   glisser pour voir la suite » bien visible, pour qu'un élève ne prenne
 *   jamais une partie de formule pour la formule complète.
 */
const ECHELLE_MIN = 0.7;

function deborde(el: HTMLElement): boolean {
  return el.scrollWidth > el.clientWidth + 1;
}

function ajusterFormule(cadre: HTMLElement) {
  const formule = cadre.querySelector<HTMLElement>(":scope > .katex");
  if (!formule) return;
  formule.style.fontSize = "";
  cadre.removeAttribute("data-deborde");
  if (!deborde(cadre)) return;

  const style = getComputedStyle(cadre);
  const disponible =
    cadre.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  const naturelle = formule.scrollWidth;
  if (naturelle <= 0 || disponible <= 0) return;

  const taille = parseFloat(getComputedStyle(formule).fontSize);
  const echelle = Math.max(ECHELLE_MIN, (disponible / naturelle) * 0.98);
  formule.style.fontSize = `${taille * echelle}px`;
  if (deborde(cadre)) cadre.setAttribute("data-deborde", "");
}

function ajusterTableau(cadre: HTMLElement) {
  const defile = cadre.querySelector<HTMLElement>(":scope > .table-defile");
  if (!defile) return;
  if (deborde(defile)) cadre.setAttribute("data-deborde", "");
  else cadre.removeAttribute("data-deborde");
}

function toutAjuster() {
  document.querySelectorAll<HTMLElement>(".katex-display").forEach((cadre) => {
    if (cadre.offsetParent !== null) ajusterFormule(cadre);
  });
  document.querySelectorAll<HTMLElement>(".table-cadre").forEach((cadre) => {
    if (cadre.offsetParent !== null) ajusterTableau(cadre);
  });
}

export function OverflowWatcher() {
  useEffect(() => {
    let prevu = 0;
    const planifier = () => {
      cancelAnimationFrame(prevu);
      prevu = requestAnimationFrame(toutAjuster);
    };

    planifier();
    // Polices (KaTeX) chargées après coup : les largeurs changent.
    document.fonts?.ready.then(planifier).catch(() => {});

    // Changement d'onglet, démonstration dépliée, navigation, contenu chargé.
    // Les attributs que l'on pose soi-même (style, data-deborde) ne sont pas
    // observés : pas de boucle.
    const mutations = new MutationObserver((liste) => {
      if (liste.some((m) => m.type === "attributes" || m.addedNodes.length > 0)) planifier();
    });
    mutations.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["hidden", "open", "aria-selected"],
    });

    // Rotation du téléphone, redimensionnement de la fenêtre.
    let largeur = window.innerWidth;
    const surRedimension = () => {
      if (window.innerWidth === largeur) return;
      largeur = window.innerWidth;
      planifier();
    };
    window.addEventListener("resize", surRedimension);

    return () => {
      cancelAnimationFrame(prevu);
      mutations.disconnect();
      window.removeEventListener("resize", surRedimension);
    };
  }, []);

  return null;
}
