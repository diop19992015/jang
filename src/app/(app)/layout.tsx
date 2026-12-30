import { BubbleDock } from "@/components/bubbles/bubble-dock";
import { PresencePing } from "@/components/presence/presence-ping";
import { Remonter } from "@/components/ui/remonter";
import { AppShell } from "@/components/shell/app-shell";

/** Espace des cours : c'est seulement ici que vivent l'assistant et le bloc-notes. */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AppShell>{children}</AppShell>
      <BubbleDock />
      <PresencePing />
      <Remonter barreMobile />
    </>
  );
}
