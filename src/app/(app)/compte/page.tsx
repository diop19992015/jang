import type { Metadata } from "next";

import { ProfilSections } from "@/components/account/profil-sections";
import { AccountView } from "@/components/account/account-view";
import { PageTransition } from "@/components/ui/page-transition";

export const metadata: Metadata = {
  title: "Mon profil",
  description:
    "Connexion, sauvegarde de la progression et abonnement Premium de Kayjang.",
  robots: { index: false, follow: false },
};

export default async function ComptePage({
  searchParams,
}: {
  searchParams: Promise<{
    paiement?: string;
    echec?: string;
    connexion?: string;
  }>;
}) {
  const { paiement, echec, connexion } = await searchParams;
  return (
    <PageTransition>
      <div className="space-y-5">
        <AccountView
          paiementId={paiement ?? null}
          echec={echec === "1"}
          connexion={
            connexion === "ok" || connexion === "echec" ? connexion : null
          }
        />
        <ProfilSections />
      </div>
    </PageTransition>
  );
}
