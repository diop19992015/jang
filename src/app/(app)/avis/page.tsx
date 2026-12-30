import type { Metadata } from "next";

import { AvisEleve } from "@/components/avis/avis-eleve";
import { PageTransition } from "@/components/ui/page-transition";
import { lirePageAvis, lireType } from "@/lib/avis/types";

export const metadata: Metadata = {
  title: "Ton avis",
  description: "Propose une idée, signale une erreur et lis les réponses de Kayjang.",
  robots: { index: false, follow: false },
};

export default async function AvisPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; page?: string }>;
}) {
  const { type, page } = await searchParams;
  return (
    <PageTransition>
      <AvisEleve typeInitial={lireType(type)} page={lirePageAvis(page)} />
    </PageTransition>
  );
}
