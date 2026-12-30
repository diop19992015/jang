import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { Logo } from "@/components/brand/logo";
import { LiensLegaux } from "@/components/legal/liens-legaux";
import { GlassCard } from "@/components/ui/glass-card";
import { PageTransition } from "@/components/ui/page-transition";
import { limitesIa, offres } from "@/lib/billing/plans";
import { editeur, lienWhatsapp } from "@/lib/legal/editeur";
import {
  MISE_A_JOUR,
  PAGES_LEGALES,
  TITRES,
  sectionsLegales,
  type PageLegale,
} from "@/lib/legal/textes";

type Props = { params: Promise<{ page: string }> };

async function lirePage(params: Props["params"]): Promise<PageLegale> {
  const { page } = await params;
  return PAGES_LEGALES.find((id) => id === page) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: TITRES[await lirePage(params)] };
}

/** Pages légales, ouvertes à tous, sans compte. */
export default async function PageLegaleRoute({ params }: Props) {
  // Prix et contact viennent de l'environnement : lus à la demande.
  await connection();
  const page = await lirePage(params);
  const contact = editeur();
  const whatsapp = lienWhatsapp(contact.whatsapp);
  const sections = sectionsLegales(page, {
    offres: offres(),
    gratuit: limitesIa("gratuit"),
    premium: limitesIa("premium"),
  });

  return (
    <PageTransition>
      <header className="border-b border-line/60">
        <div className="wrap flex h-16 items-center">
          <Logo />
        </div>
      </header>
      <main className="wrap max-w-3xl py-8 sm:py-12">
        <h1 className="font-display text-[1.6rem] font-semibold leading-tight text-ink">{TITRES[page]}</h1>
        <p className="mt-1.5 text-[0.78rem] text-ink-muted">Mis à jour le {MISE_A_JOUR}</p>

        <GlassCard className="mt-6 p-5 sm:p-6">
          <h2 className="font-display text-[1.05rem] font-semibold text-ink">Responsable et contact</h2>
          <address className="mt-2 space-y-1 text-[0.9rem] not-italic leading-relaxed text-ink-soft">
            {contact.nom && <p className="font-medium text-ink">{contact.nom}</p>}
            {contact.adresse && <p>{contact.adresse}</p>}
            {whatsapp && (
              <p>
                Téléphone et WhatsApp :{" "}
                <a href={whatsapp} target="_blank" rel="noreferrer" className="whitespace-nowrap font-medium text-ink underline underline-offset-2">
                  {contact.whatsapp}
                </a>
              </p>
            )}
            {contact.email && (
              <p className="break-all">
                E-mail :{" "}
                <a href={`mailto:${contact.email}`} className="font-medium text-ink underline underline-offset-2">
                  {contact.email}
                </a>
              </p>
            )}
          </address>
        </GlassCard>

        <div className="mt-8 space-y-7">
          {sections.map((section) => (
            <section key={section.titre}>
              <h2 className="font-display text-[1.05rem] font-semibold text-ink">{section.titre}</h2>
              <div className="mt-2 space-y-2.5 text-[0.9rem] leading-relaxed text-ink-soft">
                {section.blocs.map((bloc, index) =>
                  typeof bloc === "string" ? (
                    <p key={index}>{bloc}</p>
                  ) : (
                    <ul key={index} className="list-disc space-y-1.5 pl-5">
                      {bloc.map((ligne) => (
                        <li key={ligne}>{ligne}</li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>

        <LiensLegaux className="mt-10 border-t border-line pt-4 text-[0.8rem] text-ink-muted" />
      </main>
    </PageTransition>
  );
}
