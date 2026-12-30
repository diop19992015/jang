import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { AvisAdmin } from "@/components/admin/avis-liste";
import { ClasseEleve } from "@/components/admin/classe-eleve";
import {
  IdentiteEleve,
  Lignes,
  contactEleve,
  dateLongue,
  nomClasse,
  nomEleve,
} from "@/components/admin/identite-eleve";
import { requireAdmin } from "@/lib/admin/auth";
import { lireFiche, type FicheEleve, type PaiementFiche, type TravailFiche } from "@/lib/admin/fiche-eleve";
import { trouverOffre } from "@/lib/billing/plans";
import { getChapitres } from "@/lib/content/loader";
import { supabaseConfig } from "@/lib/env";
import { fr } from "@/lib/i18n/fr";
import { getStore } from "@/lib/server/store";
import { NIVEAU_LABELS, SERIE_LABELS } from "@/lib/types";

export const metadata: Metadata = {
  title: "Fiche élève",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const t = fr.admin.eleves;
const f = t.fiche;

export default async function FicheElevePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const config = supabaseConfig();

  let fiche: FicheEleve | null = null;
  let message: string = config ? f.introuvable : t.fermes;
  if (config) {
    try {
      fiche = await lireFiche(id, config, getStore(), getChapitres());
    } catch {
      message = f.indisponible;
    }
  }

  return (
    <div className="max-w-3xl space-y-4">
      <Link
        href="/admin/eleves"
        className="inline-flex items-center gap-1.5 py-1.5 text-[0.8rem] text-[var(--accent)]"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        {f.retour}
      </Link>
      {fiche ? <Fiche fiche={fiche} /> : <Message>{message}</Message>}
    </div>
  );
}

function Fiche({ fiche }: { fiche: FicheEleve }) {
  const { eleve, profil, paiements, travail, assistant, avis } = fiche;
  return (
    <>
      <div>
        <h1 className="font-display text-[clamp(1.4rem,1.1rem+1.6vw,1.9rem)] font-semibold wrap-anywhere text-ink">
          {nomEleve(eleve)}
        </h1>
        <p className="mt-0.5 text-[0.84rem] wrap-anywhere text-ink-muted">{contactEleve(eleve)}</p>
      </div>

      <Rubrique titre={f.identite}>
        <IdentiteEleve eleve={eleve} />
      </Rubrique>

      <Rubrique titre={f.classe}>
        <p className="mt-2 text-[0.84rem] text-ink-soft">
          {eleve.parcours ? (
            <>
              {t.classeActuelle} <strong className="text-ink">{nomClasse(eleve.parcours)}</strong>
            </>
          ) : profil ? (
            f.serieManquante
          ) : (
            t.pasEncore
          )}
        </p>
        {profil && (
          <Lignes
            lignes={[
              [f.niveau, NIVEAU_LABELS[profil.niveau]],
              [f.serie, eleve.parcours?.serie ? SERIE_LABELS[eleve.parcours.serie] : t.aucun],
              [f.examen, profil.examen ?? t.aucun],
              [f.dateExamen, dateLongue(profil.dateExamen)],
              [f.objectif, profil.objectif || t.aucun],
              [f.choisiLe, dateLongue(profil.choisiLe)],
            ]}
          />
        )}
        {eleve.parcours && (
          <details className="mt-3 border-t border-line pt-2">
            <summary className="cursor-pointer py-1 text-[0.8rem] text-[var(--accent)]">{f.changer}</summary>
            <p className="mb-3 mt-1 text-[0.76rem] leading-relaxed text-ink-muted">{t.verifier}</p>
            <ClasseEleve eleve={eleve} actuel={eleve.parcours} />
          </details>
        )}
      </Rubrique>

      <Rubrique titre={f.premium}>
        <Premium fin={eleve.premiumJusquAu} />
        {paiements === null ? (
          <Vide>{f.indisponible}</Vide>
        ) : paiements.length === 0 ? (
          <Vide>{f.aucunPaiement}</Vide>
        ) : (
          <ul className="mt-2 divide-y divide-[var(--border)]">
            {paiements.map((paiement) => (
              <Paiement key={paiement.id} paiement={paiement} />
            ))}
          </ul>
        )}
      </Rubrique>

      <Rubrique titre={f.travail}>
        {travail ? <Travail travail={travail} /> : <Vide>{f.indisponible}</Vide>}
      </Rubrique>

      <Rubrique titre={f.assistant}>
        {assistant ? (
          <>
            <Lignes
              courtes
              lignes={[
                [f.assistantJour, assistant.jour],
                [f.assistantMois, assistant.mois],
              ]}
            />
            <p className="mt-2 text-[0.72rem] leading-relaxed text-ink-muted">{f.assistantAide}</p>
          </>
        ) : (
          <Vide>{f.indisponible}</Vide>
        )}
      </Rubrique>

      <Rubrique titre={f.avis}>
        {avis === null ? (
          <Vide>{f.indisponible}</Vide>
        ) : avis.length === 0 ? (
          <Vide>{f.aucunAvis}</Vide>
        ) : (
          <div className="mt-3 space-y-4">
            {avis.map((item) => (
              <AvisAdmin key={item.id} avis={item} dansFiche />
            ))}
          </div>
        )}
      </Rubrique>
    </>
  );
}

function Premium({ fin }: { fin: string | null }) {
  if (!fin) return <Vide>{f.jamaisPremium}</Vide>;
  const actif = Date.parse(fin) > new Date().getTime();
  return (
    <p className="mt-2 text-[0.84rem] text-ink-soft">
      {actif ? t.premium : t.premiumFini} <strong className="text-ink">{dateLongue(fin)}</strong>
    </p>
  );
}

function Paiement({ paiement }: { paiement: PaiementFiche }) {
  const offre = trouverOffre(paiement.offre);
  const details = [
    !offre && f.jours.replace("{n}", String(paiement.jours)),
    dateLongue(paiement.creeLe),
    paiement.payeLe && f.payeLe.replace("{date}", dateLongue(paiement.payeLe)),
    f.par.replace("{fournisseur}", paiement.fournisseur),
  ].filter(Boolean);
  const couleur = {
    paye: "text-[var(--ia-menthe-fort)]",
    en_attente: "text-[var(--ia-jaune-fort)]",
    echoue: "text-[var(--ia-corail-fort)]",
  }[paiement.statut];
  return (
    <li className="py-2 text-[0.82rem]">
      <p className="flex flex-wrap items-baseline justify-between gap-x-3 text-ink">
        <span>
          {offre?.libelle ?? paiement.offre} ·{" "}
          {paiement.montant.toLocaleString("fr-FR")} {paiement.devise === "XOF" ? "FCFA" : paiement.devise}
        </span>
        <span className={`font-semibold ${couleur}`}>{f.statuts[paiement.statut]}</span>
      </p>
      <p className="mt-0.5 text-[0.74rem] text-ink-muted">{details.join(" · ")}</p>
    </li>
  );
}

function Travail({ travail }: { travail: TravailFiche }) {
  return (
    <>
      <Lignes
        courtes
        lignes={[
          [
            f.programme,
            travail.programme
              ? f.programmeValeur
                  .replace("{n}", String(travail.programme.maitrises))
                  .replace("{total}", String(travail.programme.total))
              : t.aucun,
          ],
          [f.maitrises, travail.maitrises],
          [f.enCours, travail.enCours],
          [f.revises, travail.revises],
          [f.joursEtude, travail.joursEtude],
          [f.dernierJour, dateLongue(travail.dernierJour)],
          [f.quiz, travail.quiz],
          [f.moyenne, travail.moyenneQuiz === null ? t.aucun : `${travail.moyenneQuiz} %`],
          [f.notes, travail.notes],
          [f.synchronise, dateLongue(travail.synchroniseLe)],
        ]}
      />
      {travail.chapitres.length === 0 ? (
        <Vide>{f.aucunTravail}</Vide>
      ) : (
        <details className="mt-3 border-t border-line pt-2">
          <summary className="cursor-pointer py-1 text-[0.8rem] text-[var(--accent)]">
            {f.chapitres.replace("{n}", String(travail.chapitres.length))}
          </summary>
          <ul className="divide-y divide-[var(--border)]">
            {travail.chapitres.map((chapitre) => (
              <li key={chapitre.id} className="py-2 text-[0.8rem]">
                <p className="wrap-anywhere text-ink">{chapitre.titre}</p>
                <p className="mt-0.5 text-[0.74rem] text-ink-muted">
                  {[
                    f.statutChapitre[chapitre.statut],
                    chapitre.revise && f.revise,
                    chapitre.quiz &&
                      f.noteQuiz
                        .replace("{score}", String(chapitre.quiz.score))
                        .replace("{total}", String(chapitre.quiz.total)),
                    chapitre.vuLe && dateLongue(chapitre.vuLe),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  );
}

function Rubrique({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <section className="glass rounded-2xl p-4">
      <h2 className="font-display text-[1.05rem] font-semibold text-ink">{titre}</h2>
      {children}
    </section>
  );
}

function Vide({ children }: { children: React.ReactNode }) {
  return <p className="mt-2 text-[0.82rem] text-ink-muted">{children}</p>;
}

function Message({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="glass rounded-2xl p-4 text-[0.84rem] text-ink-soft">
      {children}
    </p>
  );
}
