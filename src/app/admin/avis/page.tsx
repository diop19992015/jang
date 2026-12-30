import type { Metadata } from "next";
import Link from "next/link";

import { AvisAdmin } from "@/components/admin/avis-liste";
import { requireAdmin } from "@/lib/admin/auth";
import { elevesParId, type Eleve } from "@/lib/admin/eleves";
import { tousLesAvis, type PageAvis } from "@/lib/avis/avis";
import { supabaseConfig } from "@/lib/env";
import { fr } from "@/lib/i18n/fr";
import { getStore } from "@/lib/server/store";

export const metadata: Metadata = {
  title: "Avis des élèves",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const t = fr.admin.avis;

async function charger(sansReponse: boolean, page: number) {
  const config = supabaseConfig();
  if (!config) return { erreur: fr.admin.eleves.fermes } as const;
  let resultat: PageAvis;
  try {
    resultat = await tousLesAvis({ sansReponse, page }, config);
  } catch {
    return { erreur: t.indisponible } as const;
  }
  // Une fiche illisible n'empêche pas de lire les avis.
  const eleves = await elevesParId(
    resultat.avis.map((avis) => avis.userId),
    config,
    getStore(),
  ).catch(() => new Map<string, Eleve>());
  return { ...resultat, eleves } as const;
}

export default async function AvisAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ voir?: string; p?: string }>;
}) {
  await requireAdmin();
  const { voir, p } = await searchParams;
  const tous = voir === "tous";
  const page = Math.max(1, Math.floor(Number(p)) || 1);
  const resultat = await charger(!tous, page);
  const lien = (n: number) => `/admin/avis?${tous ? "voir=tous&" : ""}p=${n}`;

  return (
    <div className="max-w-2xl space-y-4">
      <div>
        <h1 className="font-display text-[clamp(1.4rem,1.1rem+1.6vw,1.9rem)] font-semibold text-ink">{t.titre}</h1>
        <p className="mt-1 text-[0.84rem] text-ink-muted">{t.aide}</p>
      </div>
      <nav className="flex gap-2" aria-label={t.titre}>
        {[
          { href: "/admin/avis", label: t.sansReponse, actif: !tous },
          { href: "/admin/avis?voir=tous", label: t.tous, actif: tous },
        ].map((onglet) => (
          <Link
            key={onglet.href}
            href={onglet.href}
            aria-current={onglet.actif ? "page" : undefined}
            className={`rounded-full border px-3.5 py-2 text-[0.8rem] ${
              onglet.actif
                ? "border-[var(--border-accent)] bg-[var(--accent-soft)] font-semibold text-ink"
                : "border-line text-ink-muted hover:text-ink"
            }`}
          >
            {onglet.label}
          </Link>
        ))}
      </nav>
      {"erreur" in resultat ? (
        <p role="alert" className="glass rounded-2xl p-4 text-[0.84rem] text-ink-soft">{resultat.erreur}</p>
      ) : (
        <>
          {resultat.avis.length === 0 && (
            <p className="glass rounded-2xl p-4 text-[0.84rem] text-ink-soft">{tous ? t.aucun : t.aucunSansReponse}</p>
          )}
          {resultat.avis.map((avis) => (
            <AvisAdmin key={avis.id} avis={avis} eleve={resultat.eleves.get(avis.userId) ?? null} />
          ))}
          {(page > 1 || resultat.suite) && (
            <div className="flex justify-between text-[0.8rem] text-[var(--accent)]">
              {page > 1 ? <Link href={lien(page - 1)}>{t.precedents}</Link> : <span />}
              {resultat.suite && <Link href={lien(page + 1)}>{t.suivants}</Link>}
            </div>
          )}
        </>
      )}
    </div>
  );
}
