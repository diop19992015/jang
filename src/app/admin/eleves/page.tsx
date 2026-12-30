import type { Metadata } from "next";

import { ClasseEleve } from "@/components/admin/classe-eleve";
import { requireAdmin } from "@/lib/admin/auth";
import { fr } from "@/lib/i18n/fr";
import { accountsEnabled } from "@/lib/server/store";

export const metadata: Metadata = {
  title: "Élèves",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ElevesPage() {
  await requireAdmin();

  return (
    <div className="max-w-2xl space-y-5">
      <div>
        <h1 className="font-display text-[clamp(1.4rem,1.1rem+1.6vw,1.9rem)] font-semibold text-ink">
          {fr.admin.eleves.titre}
        </h1>
        <p className="mt-1 text-[0.84rem] text-ink-muted">{fr.admin.eleves.aide}</p>
      </div>
      {accountsEnabled() ? (
        <ClasseEleve />
      ) : (
        <p className="glass rounded-2xl p-4 text-[0.84rem] text-ink-soft">{fr.admin.eleves.fermes}</p>
      )}
    </div>
  );
}
