import type { Metadata } from "next";
import { AlertTriangle, CheckCircle2, CircleAlert, Users } from "lucide-react";

import { BarresEmpilees } from "@/components/admin/suivi/barres-empilees";
import { Rafraichissement } from "@/components/admin/suivi/rafraichissement";
import { requireAdmin } from "@/lib/admin/auth";
import { getStore } from "@/lib/server/store";
import {
  calculerSuivi,
  debutHeures,
  debutJours,
  FENETRE_PRESENCE_S,
  seuilsDepuisEnv,
  type Jauge,
  type Niveau,
  type Suivi,
} from "@/lib/suivi/indicateurs";

export const metadata: Metadata = {
  title: "Suivi en direct",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const nombre = new Intl.NumberFormat("fr-FR");
const DAKAR = "Africa/Dakar";
const heure = new Intl.DateTimeFormat("fr-FR", { timeZone: DAKAR, hour: "2-digit", minute: "2-digit" });
const heureCourte = new Intl.DateTimeFormat("fr-FR", { timeZone: DAKAR, hour: "2-digit" });
const jourCourt = new Intl.DateTimeFormat("fr-FR", { timeZone: DAKAR, day: "numeric", month: "short" });
const jourLong = new Intl.DateTimeFormat("fr-FR", {
  timeZone: DAKAR,
  weekday: "long",
  day: "numeric",
  month: "long",
});

const PLANS: Record<string, string> = { essai: "Sans compte", gratuit: "Gratuit", premium: "Premium" };

const NIVEAUX: Record<Niveau, { libelle: string; couleur: string; icone: React.ReactNode }> = {
  ok: {
    libelle: "Confortable",
    couleur: "var(--etat-ok)",
    icone: <CheckCircle2 size={13} aria-hidden="true" />,
  },
  attention: {
    libelle: "À surveiller",
    couleur: "var(--etat-attention)",
    icone: <CircleAlert size={13} aria-hidden="true" />,
  },
  critique: {
    libelle: "Proche de la limite",
    couleur: "var(--etat-critique)",
    icone: <AlertTriangle size={13} aria-hidden="true" />,
  },
};

/** Séries (Gemini, DeepSeek) et états, validés pour le daltonisme, clair et sombre. */
const STYLE = `
.suivi {
  --serie-gemini: #338ced;
  --serie-deepseek: #e76624;
  --etat-ok: #0aac23;
  --etat-attention: #fbb315;
  --etat-critique: #dc3c3d;
}
[data-theme="clair"] .suivi {
  --serie-gemini: #257de0;
  --serie-deepseek: #f47230;
}
`;

async function chargerSuivi(): Promise<{ suivi: Suivi } | { erreur: string }> {
  const store = getStore();
  const maintenant = new Date();
  try {
    const [presence, minutes, heures, jours, pics] = await Promise.all([
      store.presence(FENETRE_PRESENCE_S),
      store.aiStats(new Date(maintenant.getTime() - 60 * 60 * 1000), "minute"),
      store.aiStats(debutHeures(maintenant), "hour"),
      store.aiStats(debutJours(maintenant), "day"),
      store.aiPics(new Date(maintenant.getTime() - 24 * 60 * 60 * 1000)),
    ]);
    return {
      suivi: calculerSuivi({
        maintenant,
        seuils: seuilsDepuisEnv(),
        presence,
        minutes,
        heures,
        jours,
        pics,
      }),
    };
  } catch {
    return {
      erreur:
        "Les chiffres sont indisponibles. Si c'est la première fois, exécutez la section « Suivi de l'IA » de supabase/schema.sql dans l'éditeur SQL de Supabase.",
    };
  }
}

function Tuile({ libelle, valeur, detail }: { libelle: string; valeur: string; detail?: string }) {
  return (
    <div className="glass rounded-2xl p-4">
      <p className="text-[0.66rem] uppercase tracking-[0.16em] text-ink-muted">{libelle}</p>
      <p className="mt-2 font-display text-2xl font-semibold text-ink">{valeur}</p>
      {detail && <p className="mt-1 text-[0.72rem] text-ink-muted">{detail}</p>}
    </div>
  );
}

function LigneJauge({ jauge }: { jauge: Jauge }) {
  const niveau = NIVEAUX[jauge.niveau];
  const pourcent = Math.min(100, Math.round(jauge.ratio * 100));
  return (
    <li className="space-y-1.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="text-[0.84rem] font-medium text-ink">{jauge.libelle}</span>
        <span className="font-mono text-[0.78rem] text-ink">
          {nombre.format(jauge.valeur)} / {nombre.format(jauge.limite)}
          <span className="ml-2 text-ink-muted">{pourcent} %</span>
        </span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full"
        style={{ background: `color-mix(in srgb, ${niveau.couleur} 20%, transparent)` }}
        role="meter"
        aria-valuemin={0}
        aria-valuemax={jauge.limite}
        aria-valuenow={jauge.valeur}
        aria-label={`${jauge.libelle} : ${pourcent} % de la limite, ${niveau.libelle.toLowerCase()}`}
      >
        <div
          className="h-full rounded-full"
          style={{ width: `${Math.max(pourcent, jauge.valeur > 0 ? 2 : 0)}%`, background: niveau.couleur }}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-[0.7rem] text-ink-muted">
        <span>{jauge.detail}</span>
        <span className="inline-flex items-center gap-1 text-ink-soft">
          <span style={{ color: niveau.couleur }}>{niveau.icone}</span>
          {niveau.libelle}
        </span>
      </div>
    </li>
  );
}

function secondes(ms: number | null): string {
  if (ms === null) return "—";
  return `${(ms / 1000).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} s`;
}

export default async function SuiviPage() {
  await requireAdmin();
  const resultat = await chargerSuivi();
  const calculeLe = new Date().toISOString();

  return (
    <div className="suivi space-y-5">
      <style>{STYLE}</style>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-[clamp(1.4rem,1.1rem+1.6vw,1.9rem)] font-semibold text-ink">
            Suivi en direct
          </h1>
          <p className="mt-1 text-[0.84rem] text-ink-muted">
            Élèves connectés et charge de l&apos;assistant, pour passer Gemini au palier payant avant
            d&apos;atteindre ses limites.
          </p>
        </div>
        <Rafraichissement calculeLe={calculeLe} />
      </div>

      {"erreur" in resultat ? (
        <p className="glass rounded-2xl p-4 text-[0.84rem] text-ink-soft">{resultat.erreur}</p>
      ) : (
        <Tableau suivi={resultat.suivi} />
      )}
    </div>
  );
}

function Tableau({ suivi }: { suivi: Suivi }) {
  const { jour } = suivi;
  const tauxErreur = jour.appels > 0 ? Math.round((jour.erreurs / jour.appels) * 1000) / 10 : 0;

  return (
    <>
      {suivi.passagePayant.length > 0 && (
        <section
          className="rounded-2xl border p-4"
          style={{
            borderColor: "var(--etat-attention)",
            background: "color-mix(in srgb, var(--etat-attention) 10%, transparent)",
          }}
        >
          <p className="inline-flex items-center gap-2 font-display text-[0.95rem] font-semibold text-ink">
            <AlertTriangle size={16} aria-hidden="true" style={{ color: "var(--etat-attention)" }} />
            Il est temps de passer Gemini au palier payant
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.8rem] text-ink-soft">
            {suivi.passagePayant.map((raison) => (
              <li key={raison}>{raison}</li>
            ))}
          </ul>
          <p className="mt-2 text-[0.74rem] text-ink-muted">
            Dans Google AI Studio : relier un compte de facturation (palier 1), puis 100 $ prépayés
            pour le palier 2. Recopiez ensuite les nouvelles limites dans GEMINI_LIMITE_MINUTE et
            GEMINI_LIMITE_JOUR.
          </p>
        </section>
      )}

      <section className="glass flex flex-wrap items-center gap-x-8 gap-y-4 rounded-2xl p-5">
        <div>
          <p className="inline-flex items-center gap-2 text-[0.66rem] uppercase tracking-[0.16em] text-ink-muted">
            <Users size={13} aria-hidden="true" />
            Élèves connectés maintenant
          </p>
          <p className="mt-1 font-display text-5xl font-semibold text-ink">
            {nombre.format(suivi.connectes)}
          </p>
          <p className="mt-1 text-[0.72rem] text-ink-muted">
            Appli ouverte et visible ces 3 dernières minutes · {nombre.format(suivi.aujourdhui)}{" "}
            aujourd&apos;hui
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.8rem]">
          {suivi.parPlan.map((ligne) => (
            <li key={ligne.plan}>
              <p className="text-[0.7rem] text-ink-muted">{PLANS[ligne.plan] ?? ligne.plan}</p>
              <p className="font-mono text-ink">
                {nombre.format(ligne.actifs)}
                <span className="ml-1 text-[0.7rem] text-ink-muted">
                  ({nombre.format(ligne.aujourdhui)} auj.)
                </span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Tuile
          libelle="Questions, dernière heure"
          valeur={nombre.format(suivi.derniereHeure.appels)}
          detail={`Gemini ${nombre.format(suivi.derniereHeure.gemini)} · DeepSeek ${nombre.format(suivi.derniereHeure.deepseek)}`}
        />
        <Tuile
          libelle="Questions simples, 24 h"
          valeur={jour.partSimple === null ? "—" : `${Math.round(jour.partSimple * 100)} %`}
          detail="Part prévue pour Gemini (le reste va à DeepSeek)"
        />
        <Tuile
          libelle="Premier mot, 24 h"
          valeur={secondes(jour.premierMotMoyenMs)}
          detail="Attente moyenne avant le début de la réponse"
        />
        <Tuile
          libelle="Erreurs, 24 h"
          valeur={`${tauxErreur.toLocaleString("fr-FR")} %`}
          detail={`${nombre.format(jour.erreurs)} sur ${nombre.format(jour.appels)} questions`}
        />
      </div>

      <section className="glass rounded-2xl p-4">
        <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
          Limites des fournisseurs
        </h2>
        <ul className="mt-4 space-y-5">
          {suivi.jauges.map((jauge) => (
            <LigneJauge key={jauge.id} jauge={jauge} />
          ))}
        </ul>
        <p className="mt-4 text-[0.7rem] leading-relaxed text-ink-muted">
          Débordements sur 24 h : {nombre.format(jour.refusGemini)} question(s) refusée(s) par Gemini
          et servie(s) par DeepSeek, {nombre.format(jour.refusDeepseek)} refusée(s) par DeepSeek et
          servie(s) par Gemini. Les limites se règlent avec GEMINI_LIMITE_MINUTE, GEMINI_LIMITE_JOUR
          et DEEPSEEK_LIMITE_SIMULTANEE (valeurs du palier gratuit par défaut).
        </p>
      </section>

      <BarresEmpilees
        titre="Questions par heure, 24 dernières heures"
        barres={suivi.heures}
        graduation={4}
        etiquette={(debut) => heureCourte.format(debut)}
        etiquetteLongue={(debut) => `${jourCourt.format(debut)}, ${heure.format(debut)}`}
      />

      <BarresEmpilees
        titre="Questions par jour, 30 derniers jours"
        barres={suivi.jours}
        graduation={5}
        etiquette={(debut) => jourCourt.format(debut)}
        etiquetteLongue={(debut) => jourLong.format(debut)}
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <Tuile
          libelle="Jetons DeepSeek, 24 h"
          valeur={nombre.format(jour.jetonsDeepseek)}
          detail="Entrée + sortie : c'est ce qui consomme le crédit"
        />
        <Tuile
          libelle="Jetons DeepSeek, 30 jours"
          valeur={nombre.format(suivi.mois.jetonsDeepseek)}
          detail={`${nombre.format(suivi.mois.appels)} questions au total sur 30 jours`}
        />
      </div>
    </>
  );
}
