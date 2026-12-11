import type { Metadata } from "next";

import { AccountView } from "@/components/account/account-view";
import { PageTransition } from "@/components/ui/page-transition";

export const metadata: Metadata = {
  title: "Mon compte",
  description: "Connexion, sauvegarde de la progression et abonnement Premium de Jàng.",
  robots: { index: false, follow: false },
};

export default async function ComptePage({
  searchParams,
}: {
  searchParams: Promise<{ paiement?: string; echec?: string; connexion?: string }>;
}) {
  const { paiement, echec, connexion } = await searchParams;
  return (
    <PageTransition>
      <AccountView
        paiementId={paiement ?? null}
        echec={echec === "1"}
        connexion={connexion === "ok" || connexion === "echec" ? connexion : null}
      />
    </PageTransition>
  );
}
