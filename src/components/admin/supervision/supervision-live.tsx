"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  CircleAlert,
  CreditCard,
  Server,
  Sparkles,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";

import { Colonnes, CourbeDirecte, type Point } from "@/components/admin/supervision/graphiques";
import type { Capture } from "@/lib/supervision/capture";
import type { EvenementFil, SerieJour } from "@/lib/supervision/donnees";
import type { Niveau } from "@/lib/supervision/etat";

const nombre = new Intl.NumberFormat("fr-FR");
const fcfa = (v: number) => `${nombre.format(v)} FCFA`;
const DAKAR = "Africa/Dakar";
const heureFmt = new Intl.DateTimeFormat("fr-FR", {
  timeZone: DAKAR,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});
const jourCourt = new Intl.DateTimeFormat("fr-FR", { timeZone: "UTC", day: "numeric", month: "short" });
const jourLong = new Intl.DateTimeFormat("fr-FR", {
  timeZone: "UTC",
  weekday: "long",
  day: "numeric",
  month: "long",
});

/** Points gardés pour les courbes en direct : 10 minutes à un point toutes les 3 s. */
const POINTS_MAX = 200;

const NIVEAUX: Record<Niveau, { couleur: string; libelle: string; Icone: typeof CheckCircle2 }> = {
  ok: { couleur: "var(--etat-ok)", libelle: "OK", Icone: CheckCircle2 },
  attention: { couleur: "var(--etat-attention)", libelle: "Attention", Icone: CircleAlert },
  critique: { couleur: "var(--etat-critique)", libelle: "Critique", Icone: AlertTriangle },
};

type Connexion = "connexion" | "direct" | "reconnexion";

function depuis(quand: string, maintenant: number): string {
  const s = Math.max(0, Math.round((maintenant - Date.parse(quand)) / 1000));
  if (s < 60) return `il y a ${s} s`;
  const m = Math.round(s / 60);
  if (m < 60) return `il y a ${m} min`;
  const h = Math.round(m / 60);
  if (h < 24) return `il y a ${h} h`;
  return `il y a ${Math.round(h / 24)} j`;
}

export function SupervisionLive({
  initiale,
  seriesInitiales,
}: {
  initiale: Capture;
  seriesInitiales: SerieJour[];
}) {
  const [capture, setCapture] = useState(initiale);
  const [series, setSeries] = useState(seriesInitiales);
  const [connexion, setConnexion] = useState<Connexion>("connexion");
  const [historique, setHistorique] = useState<{ connectes: Point[]; questions: Point[] }>(() => {
    const t = Date.parse(initiale.horodatage);
    const p = initiale.instantane.presence;
    return {
      connectes: [{ t, valeur: p.essai + p.gratuit + p.premium }],
      questions: [{ t, valeur: initiale.instantane.ia.minute }],
    };
  });
  const [maintenant, setMaintenant] = useState(() => Date.parse(initiale.horodatage));

  useEffect(() => {
    const source = new EventSource("/api/admin/supervision/flux");
    source.onopen = () => setConnexion("direct");
    source.onerror = () => setConnexion("reconnexion");
    source.addEventListener("capture", (event) => {
      const suivante = JSON.parse((event as MessageEvent<string>).data) as Capture;
      setConnexion("direct");
      setCapture(suivante);
      const t = Date.parse(suivante.horodatage);
      const p = suivante.instantane.presence;
      setHistorique((h) => ({
        connectes: [...h.connectes, { t, valeur: p.essai + p.gratuit + p.premium }].slice(-POINTS_MAX),
        questions: [...h.questions, { t, valeur: suivante.instantane.ia.minute }].slice(-POINTS_MAX),
      }));
    });
    source.addEventListener("series", (event) => {
      setSeries(JSON.parse((event as MessageEvent<string>).data) as SerieJour[]);
    });
    const horloge = window.setInterval(() => setMaintenant(Date.now()), 1000);
    return () => {
      source.close();
      window.clearInterval(horloge);
    };
  }, []);

  const { instantane: i, services, alertes, fil } = capture;
  const connectes = i.presence.essai + i.presence.gratuit + i.presence.premium;
  const colonnes = useMemo(
    () => (cle: keyof Omit<SerieJour, "jour">) =>
      series.map((s) => {
        const d = new Date(`${s.jour}T00:00:00Z`);
        return { cle: s.jour, libelle: jourLong.format(d), libelleCourt: jourCourt.format(d), valeur: s[cle] };
      }),
    [series],
  );
  const somme = (cle: keyof Omit<SerieJour, "jour">) => series.reduce((t, s) => t + s[cle], 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-[clamp(1.4rem,1.1rem+1.6vw,1.9rem)] font-semibold text-ink">
            Supervision
          </h1>
          <p className="mt-1 text-[0.84rem] text-ink-muted">
            Toute l&apos;application en temps réel : élèves, assistant, paiements, serveur.
          </p>
        </div>
        <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[0.72rem] text-ink-soft" aria-live="polite">
          <span
            className={`h-2 w-2 rounded-full ${connexion === "direct" ? "animate-pulse" : ""}`}
            style={{ background: connexion === "direct" ? "var(--etat-ok)" : "var(--etat-attention)" }}
            aria-hidden="true"
          />
          {connexion === "direct" ? "En direct" : connexion === "connexion" ? "Connexion…" : "Reconnexion…"}
          <span className="text-ink-muted">· {heureFmt.format(Date.parse(capture.horodatage))}</span>
        </p>
      </div>

      {/* Alertes */}
      {alertes.length > 0 ? (
        <section className="space-y-2" aria-label="Alertes">
          {alertes.map((alerte) => {
            const { couleur, Icone } = NIVEAUX[alerte.niveau];
            return (
              <div
                key={alerte.message}
                className="flex flex-wrap items-start gap-2 rounded-2xl border px-4 py-3 text-[0.8rem] text-ink"
                style={{ borderColor: couleur, background: `color-mix(in srgb, ${couleur} 9%, transparent)` }}
              >
                <Icone size={15} className="mt-0.5 shrink-0" style={{ color: couleur }} aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="font-semibold">{NIVEAUX[alerte.niveau].libelle} · </span>
                  {alerte.message}
                </span>
                {alerte.lien && (
                  <Link href={alerte.lien} className="text-[0.74rem] text-ink-muted underline hover:text-ink">
                    Détails
                  </Link>
                )}
              </div>
            );
          })}
        </section>
      ) : (
        <p className="inline-flex items-center gap-2 text-[0.8rem] text-ink-soft">
          <CheckCircle2 size={15} style={{ color: "var(--etat-ok)" }} aria-hidden="true" />
          Tout fonctionne : aucune alerte.
        </p>
      )}

      {/* Indicateurs clés */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="glass rounded-2xl p-4 lg:col-span-1">
          <p className="inline-flex items-center gap-1.5 text-[0.64rem] uppercase tracking-[0.16em] text-ink-muted">
            <Users size={12} aria-hidden="true" /> Connectés
          </p>
          <p className="mt-1 font-display text-5xl font-semibold text-ink">{nombre.format(connectes)}</p>
          <p className="mt-1 text-[0.7rem] text-ink-muted">
            Sans compte {nombre.format(i.presence.essai)} · Gratuit {nombre.format(i.presence.gratuit)} · Premium{" "}
            {nombre.format(i.presence.premium)}
          </p>
        </div>
        <Kpi
          icone={<Sparkles size={12} aria-hidden="true" />}
          libelle="Questions IA"
          valeur={`${nombre.format(i.ia.minute)} / min`}
          detail={`${nombre.format(i.ia.heure)} en 1 h · ${nombre.format(i.ia.jour)} aujourd'hui`}
        />
        <Kpi
          icone={<UserPlus size={12} aria-hidden="true" />}
          libelle="Inscriptions"
          valeur={nombre.format(i.comptes.jour)}
          detail={`aujourd'hui · ${nombre.format(i.comptes.semaine)} en 7 j · ${nombre.format(i.comptes.total)} comptes`}
        />
        <Kpi
          icone={<Wallet size={12} aria-hidden="true" />}
          libelle="Revenus du jour"
          valeur={fcfa(i.paiements.revenusJour)}
          detail={`${fcfa(i.paiements.revenus30j)} sur 30 j · ${nombre.format(i.premiumActifs)} Premium actifs`}
        />
        <Kpi
          icone={<Server size={12} aria-hidden="true" />}
          libelle="Erreurs serveur"
          valeur={`${nombre.format(i.erreurs.heure)} / h`}
          detail={`${nombre.format(i.erreurs.jour)} sur 24 h`}
        />
      </div>

      {/* Courbes en direct */}
      <div className="grid gap-3 lg:grid-cols-2">
        <CourbeDirecte
          titre="Élèves connectés · en direct"
          points={historique.connectes}
          unite="connectés"
          vide="La courbe se remplit pendant que la page est ouverte."
        />
        <CourbeDirecte
          titre="Questions à l'IA par minute · en direct"
          points={historique.questions}
          unite="/ min"
          vide="La courbe se remplit pendant que la page est ouverte."
        />
      </div>

      {/* Santé des services */}
      <section aria-label="Santé des services">
        <h2 className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
          Santé des services
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const { couleur, Icone } = NIVEAUX[service.niveau];
            return (
              <div key={service.id} className="glass rounded-2xl p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[0.84rem] font-medium text-ink">{service.nom}</p>
                  <span className="inline-flex items-center gap-1 text-[0.74rem] text-ink-soft">
                    <Icone size={13} style={{ color: couleur }} aria-hidden="true" />
                    {service.etat}
                  </span>
                </div>
                <p className="mt-1.5 text-[0.72rem] leading-relaxed text-ink-muted">{service.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Audience */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi libelle="Actifs aujourd'hui" valeur={nombre.format(i.actifs.jour)} detail="Élèves différents vus depuis minuit" />
        <Kpi libelle="Actifs sur 7 jours" valeur={nombre.format(i.actifs.semaine)} detail="Élèves différents" />
        <Kpi libelle="Actifs sur 30 jours" valeur={nombre.format(i.actifs.mois)} detail="Élèves différents" />
        <Kpi
          libelle="Premier mot de l'IA"
          valeur={i.ia.premierMotMs === null ? "—" : `${(i.ia.premierMotMs / 1000).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} s`}
          detail="Attente moyenne sur la dernière heure"
        />
      </div>

      {/* Tendances 30 jours */}
      <div className="grid gap-3 lg:grid-cols-2">
        <Colonnes titre="Élèves actifs par jour" colonnes={colonnes("actifs")} />
        <Colonnes
          titre="Inscriptions par jour"
          colonnes={colonnes("inscriptions")}
          total={`${nombre.format(somme("inscriptions"))} sur 30 j`}
        />
        <Colonnes
          titre="Revenus par jour"
          colonnes={colonnes("revenus")}
          format={fcfa}
          total={`${fcfa(somme("revenus"))} sur 30 j`}
        />
        <Colonnes
          titre="Questions à l'IA par jour"
          colonnes={colonnes("questions")}
          total={`${nombre.format(somme("questions"))} sur 30 j`}
        />
      </div>

      {/* Fil d'activité et erreurs */}
      <div className="grid gap-3 lg:grid-cols-3">
        <section className="glass rounded-2xl p-4 lg:col-span-2" aria-label="Fil d'activité">
          <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Fil d&apos;activité · en direct
          </h2>
          {fil.length === 0 ? (
            <p className="py-8 text-center text-[0.78rem] text-ink-muted">
              Les inscriptions, paiements et erreurs apparaîtront ici en direct.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-[var(--border)]">
              {fil.map((evenement, index) => (
                <LigneFil key={`${evenement.quand}-${index}`} evenement={evenement} maintenant={maintenant} />
              ))}
            </ul>
          )}
        </section>

        <section className="glass rounded-2xl p-4" aria-label="Erreurs les plus fréquentes">
          <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Erreurs serveur fréquentes · 24 h
          </h2>
          {i.erreursTop.length === 0 ? (
            <p className="py-8 text-center text-[0.78rem] text-ink-muted">Aucune erreur serveur.</p>
          ) : (
            <ul className="mt-3 space-y-2 text-[0.76rem]">
              {i.erreursTop.map((erreur) => (
                <li key={erreur.chemin} className="flex items-baseline justify-between gap-2">
                  <span className="min-w-0 truncate font-mono text-ink-soft" title={erreur.chemin}>
                    {erreur.chemin}
                  </span>
                  <span className="shrink-0 font-mono text-ink">
                    {nombre.format(erreur.nombre)}
                    <span className="ml-1 text-[0.66rem] text-ink-muted">{depuis(erreur.dernier, maintenant)}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 text-[0.7rem] text-ink-muted">
            Détail de l&apos;assistant (limites Gemini, débordements) :{" "}
            <Link href="/admin/suivi" className="underline hover:text-ink">
              suivi IA
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

function Kpi({
  libelle,
  valeur,
  detail,
  icone,
}: {
  libelle: string;
  valeur: string;
  detail: string;
  icone?: React.ReactNode;
}) {
  return (
    <div className="glass rounded-2xl p-4">
      <p className="inline-flex items-center gap-1.5 text-[0.64rem] uppercase tracking-[0.16em] text-ink-muted">
        {icone}
        {libelle}
      </p>
      <p className="mt-2 font-display text-2xl font-semibold text-ink">{valeur}</p>
      <p className="mt-1 text-[0.7rem] text-ink-muted">{detail}</p>
    </div>
  );
}

const FIL: Record<EvenementFil["type"], { libelle: string; Icone: typeof UserPlus }> = {
  inscription: { libelle: "Nouvelle inscription", Icone: UserPlus },
  paiement: { libelle: "Paiement", Icone: CreditCard },
  erreur_ia: { libelle: "Erreur de l'assistant", Icone: Sparkles },
  erreur_serveur: { libelle: "Erreur serveur", Icone: Server },
};

const STATUTS_PAIEMENT: Record<string, { libelle: string; niveau: Niveau }> = {
  paye: { libelle: "payé", niveau: "ok" },
  en_attente: { libelle: "en attente", niveau: "attention" },
  echoue: { libelle: "échoué", niveau: "critique" },
};

function LigneFil({ evenement, maintenant }: { evenement: EvenementFil; maintenant: number }) {
  const { libelle, Icone } = FIL[evenement.type];
  const statut = evenement.type === "paiement" && evenement.niveau ? STATUTS_PAIEMENT[evenement.niveau] : null;
  const erreur = evenement.type === "erreur_ia" || evenement.type === "erreur_serveur";
  const couleur = erreur ? "var(--etat-critique)" : statut ? NIVEAUX[statut.niveau].couleur : "var(--serie-1)";
  return (
    <li className="flex items-start gap-3 py-2 text-[0.78rem]">
      <span className="mt-0.5 shrink-0" style={{ color: couleur }}>
        <Icone size={14} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="font-medium text-ink">{libelle}</span>
        {statut && <span className="text-ink-soft"> · {statut.libelle}</span>}
        {evenement.type === "inscription" && <span className="text-ink-soft"> · via {evenement.detail}</span>}
        {evenement.type !== "inscription" && (
          <span className="block truncate font-mono text-[0.7rem] text-ink-muted" title={evenement.detail}>
            {evenement.detail}
          </span>
        )}
      </span>
      <span className="shrink-0 text-[0.68rem] text-ink-muted">{depuis(evenement.quand, maintenant)}</span>
    </li>
  );
}
