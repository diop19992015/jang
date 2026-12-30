import type { Metadata } from "next";

import { SupervisionLive } from "@/components/admin/supervision/supervision-live";
import { requireAdmin } from "@/lib/admin/auth";
import { capturer, capturerSeries } from "@/lib/supervision/capture";

export const metadata: Metadata = {
  title: "Supervision",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

/** Série (bleu) et états, validés pour le daltonisme, thème clair et sombre. */
const STYLE = `
.supervision {
  --serie-1: #338ced;
  --etat-ok: #0aac23;
  --etat-attention: #fbb315;
  --etat-critique: #dc3c3d;
}
[data-theme="clair"] .supervision {
  --serie-1: #257de0;
}
`;

/**
 * Supervision complète de l'application. Le premier affichage est calculé
 * ici ; ensuite la page reçoit un nouvel état toutes les 3 secondes par le
 * flux /api/admin/supervision/flux.
 */
export default async function SupervisionPage() {
  await requireAdmin();
  const [initiale, series] = await Promise.all([capturer(), capturerSeries(30)]);

  return (
    <div className="supervision">
      <style>{STYLE}</style>
      <SupervisionLive initiale={initiale} seriesInitiales={series} />
    </div>
  );
}
