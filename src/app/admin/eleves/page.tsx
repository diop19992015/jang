import type { Metadata } from "next";

import { ListeEleves } from "@/components/admin/liste-eleves";
import { requireAdmin } from "@/lib/admin/auth";
import { listeEnMemoire } from "@/lib/admin/eleves";
import { DEMANDE_VIDE, organiserEleves } from "@/lib/admin/groupes-eleves";
import { supabaseConfig } from "@/lib/env";
import { fr } from "@/lib/i18n/fr";

export const metadata: Metadata = {
  title: "Élèves",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ElevesPage() {
  await requireAdmin();
  const config = supabaseConfig();
  const initiale = config
    ? await listeEnMemoire(config, true).then(
        (eleves) => organiserEleves(eleves, DEMANDE_VIDE),
        () => null,
      )
    : null;

  return (
    <div className="max-w-3xl space-y-5">
      <div>
        <h1 className="font-display text-[clamp(1.4rem,1.1rem+1.6vw,1.9rem)] font-semibold text-ink">
          {fr.admin.eleves.titre}
        </h1>
        <p className="mt-1 text-[0.84rem] text-ink-muted">{fr.admin.eleves.aide}</p>
      </div>
      {config ? (
        <ListeEleves initiale={initiale} />
      ) : (
        <p className="glass rounded-2xl p-4 text-[0.84rem] text-ink-soft">{fr.admin.eleves.fermes}</p>
      )}
    </div>
  );
}
