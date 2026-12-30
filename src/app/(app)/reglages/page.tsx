import type { Metadata } from "next";

import { SettingsView } from "@/components/settings/settings-view";
import { PageTransition } from "@/components/ui/page-transition";

export const metadata: Metadata = {
  title: "Réglages",
  description:
    "Thème, mode léger, taille du texte et installation de Kayjang sur ton appareil.",
};

export default function ReglagesPage() {
  return (
    <PageTransition>
      <SettingsView />
    </PageTransition>
  );
}
