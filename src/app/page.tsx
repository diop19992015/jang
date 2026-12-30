import type { Metadata } from "next";

import { LandingPage } from "@/components/landing/landing-page";
import { PageTransition } from "@/components/ui/page-transition";

export const metadata: Metadata = {
  title: "Kayjang — Réviser, réussir le BAC et le BFEM",
  description:
    "Résumés clairs, cours complets, exercices corrigés, assistant IA et bloc-notes pour les élèves du Sénégal, de la 3ème à la Terminale, séries S et L. Annales officielles du BAC et du BFEM.",
};

export default function HomePage() {
  return (
    <PageTransition>
      <LandingPage />
    </PageTransition>
  );
}
