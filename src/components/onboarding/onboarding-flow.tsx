"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Loader2,
  Check,
  GraduationCap,
  LogOut,
  Sparkles,
  Target,
} from "lucide-react";

import { Marque } from "@/components/brand/logo";
import { Connexion } from "@/components/account/account-view";
import { useSortieAccueil } from "@/components/account/sortie-accueil";
import { viderCacheExercices } from "@/components/exercises/use-exercice-details";
import { useAccount } from "@/components/providers/account-provider";
import { useProfile } from "@/components/providers/profile-provider";
import { useUi } from "@/components/providers/ui-provider";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Modal } from "@/components/ui/modal";
import { fr } from "@/lib/i18n/fr";
import { cn } from "@/lib/utils";
import { SERIE_DETAIL } from "@/lib/series";
import {
  NIVEAU_LABELS,
  SERIES,
  SERIES_L,
  SERIES_TECHNO,
  examenDuNiveau,
  niveauADesSeries,
  serieDuProfil,
  type NiveauId,
  type SerieId,
} from "@/lib/types";

/** Séries proposées, regroupées : littéraires, scientifiques, technologiques. */
const GROUPES_SERIES: { titre: string; series: readonly SerieId[] }[] = [
  { titre: fr.commencer.seriesLitteraires, series: SERIES_L },
  {
    titre: fr.commencer.seriesScientifiques,
    series: SERIES.filter(
      (serie) =>
        !(SERIES_L as readonly string[]).includes(serie) &&
        !(SERIES_TECHNO as readonly string[]).includes(serie),
    ),
  },
  { titre: fr.commencer.seriesTechno, series: SERIES_TECHNO },
];

const NIVEAU_OPTIONS: {
  id: NiveauId;
  label: string;
  detail: string;
  examen: string;
  disabled?: boolean;
}[] = [
  {
    id: "3eme",
    label: NIVEAU_LABELS["3eme"],
    detail: "Préparation du BFEM",
    examen: "BFEM",
  },
  {
    id: "seconde",
    label: NIVEAU_LABELS.seconde,
    detail: "Consolider les bases du lycée",
    examen: "Parcours",
  },
  {
    id: "premiere",
    label: NIVEAU_LABELS.premiere,
    detail: "Monter en puissance avant la Terminale",
    examen: "Parcours",
  },
  {
    id: "terminale",
    label: NIVEAU_LABELS.terminale,
    detail: "Préparation du BAC",
    examen: "BAC",
  },
];

export function OnboardingFlow({
  initialNiveau,
  initialSerie,
  connexion,
}: {
  initialNiveau?: string;
  initialSerie?: string;
  /** Retour de Google ou d'Apple. */
  connexion?: "ok" | "echec" | null;
}) {
  const router = useRouter();
  const { toast } = useUi();
  const { profile, ready, saveProfile, updateProfile } = useProfile();
  const { etat: compte, rafraichir, deconnecter } = useAccount();
  const sortie = useSortieAccueil();
  // Vient de se connecter ici : l'étape du compte reste listée, cochée.
  const [compteFait, setCompteFait] = useState(false);
  const annonce = useRef(false);

  const [step, setStep] = useState(0);
  const [prenom, setPrenom] = useState(profile?.prenom ?? "");
  // Rien n'est coché d'avance : le choix est définitif, il doit être voulu.
  const [niveau, setNiveau] = useState<NiveauId | null>(
    profile?.niveau ?? NIVEAU_OPTIONS.find((option) => option.id === initialNiveau)?.id ?? null,
  );
  const [serie, setSerie] = useState<SerieId | null>(
    profile?.serie ?? serieDuProfil(initialSerie),
  );
  const [confirmation, setConfirmation] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const [objectif, setObjectif] = useState(profile?.objectif ?? "");
  const [dateExamen, setDateExamen] = useState(profile?.dateExamen ?? "");
  const [error, setError] = useState<string | null>(null);

  const examen = niveau ? examenDuNiveau(niveau) : null;
  const aUneSerie = !niveau || niveauADesSeries(niveau);

  const etapes = useMemo(() => {
    const base: string[] = [fr.commencer.niveau];
    if (aUneSerie) base.push(fr.commencer.serie);
    base.push(fr.commencer.examen);
    return base;
  }, [aUneSerie]);

  const dernier = step === etapes.length - 1;

  // On attend l'état du compte pour ne pas montrer le niveau
  // puis basculer sur l'étape du compte.
  // Déjà inscrit : cette page ne sert qu'à l'ouverture du compte, on n'y
  // revient pas pour changer de niveau (le serveur le refuserait aussi).
  const dejaInscrit = compte.connecte && !compte.parcoursRequis;
  const attente = compte.chargement || dejaInscrit;
  // Obligatoire pour tout élève non connecté, même s'il a déjà un parcours sur
  // cet appareil ; listée (cochée) s'il vient de se connecter ici.
  const vientDeSeConnecter = compte.connecte && (compteFait || connexion === "ok");
  const etapeCompteListee = compte.comptesOuverts && (!compte.connecte || vientDeSeConnecter);
  const surEtapeCompte = etapeCompteListee && !compte.connecte;
  const etapesAffichees = etapeCompteListee ? [fr.compte.creerCompte, ...etapes] : etapes;
  const etapeAffichee = surEtapeCompte ? 0 : step + (etapeCompteListee ? 1 : 0);

  // Retour de Google ou d'Apple : message, puis on poursuit avec le niveau.
  useEffect(() => {
    if (connexion !== "ok" || annonce.current || compte.chargement || !compte.connecte) return;
    annonce.current = true;
    toast(fr.compte.connexionOk, "success");
  }, [connexion, compte.chargement, compte.connecte, toast]);

  useEffect(() => {
    if (dejaInscrit) router.replace("/tableau-de-bord");
  }, [dejaInscrit, router]);

  const suivant = () => {
    setError(null);
    if (etapes[step] === fr.commencer.niveau ? !niveau : aUneSerie && !serie) {
      setError(fr.commencer.obligatoire);
      return;
    }
    setStep((current) => Math.min(etapes.length - 1, current + 1));
  };

  // Retour remonte étape par étape : examen → série → niveau → accueil (avec
  // proposition de déconnexion si l'élève est connecté).
  const precedent = () => {
    setError(null);
    if (step > 0) {
      setStep((current) => Math.max(0, current - 1));
      return;
    }
    sortie.demander();
  };

  const terminer = async () => {
    if (!niveau) return;
    const payload = {
      prenom: prenom.trim(),
      niveau,
      serie: aUneSerie ? serie : null,
      serieAPreciser: false,
      dateExamen: dateExamen || null,
      examen,
      objectif: objectif.trim() || null,
    };
    if (compte.connecte) {
      setEnvoi(true);
      const response = await fetch("/api/compte/parcours", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, compteId: compte.compteId }),
      }).catch(() => null);
      // 409 : niveau déjà choisi (autre onglet, autre téléphone). Celui du
      // compte l'emporte, `rafraichir` le récupère.
      if (!response || (!response.ok && response.status !== 409)) {
        const data = (await response?.json().catch(() => null)) as { error?: string } | null;
        setError(data?.error ?? fr.commencer.erreurReseau);
        setConfirmation(false);
        setEnvoi(false);
        return;
      }
      if (response.ok) {
        if (profile) updateProfile(payload);
        else saveProfile(payload);
      }
      viderCacheExercices();
      const suite = await rafraichir();
      setEnvoi(false);
      if (!suite) {
        setError(fr.commencer.erreurReseau);
        setConfirmation(false);
        return;
      }
      if (response.status === 409) toast(fr.reglages.parcoursDefinitif);
    } else if (profile) updateProfile(payload);
    else saveProfile(payload);
    router.replace("/tableau-de-bord");
  };

  const compteCree = async () => {
    viderCacheExercices();
    await rafraichir();
    setCompteFait(true);
  };

  return (
    <main className="wrap flex min-h-dvh flex-col justify-center py-10">
      <div className="mx-auto w-full max-w-2xl">
        <div className="mb-8 text-center">
          <Marque className="mx-auto h-12 w-12" />
          <p className="mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {fr.app.name}
          </p>
          <h1 className="mt-2 font-display text-[clamp(1.7rem,1.3rem+2vw,2.4rem)] font-semibold leading-tight text-ink">
            {fr.commencer.title}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-[0.88rem] leading-relaxed text-ink-muted">
            {fr.commencer.subtitle}
          </p>
        </div>

        {/* Connecté : on peut changer de compte. Sans
            ce lien, un élève connecté sans parcours ne trouvait aucune
            déconnexion (la page Compte renvoie ici tant que le parcours manque). */}
        {!attente && compte.connecte && (
          <p className="-mt-4 mb-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[0.78rem] text-ink-muted">
            <span>
              {fr.compte.connecteEn} {compte.identifiant}
            </span>
            <button
              type="button"
              onClick={async () => {
                await deconnecter();
                setCompteFait(false);
                router.replace("/commencer");
              }}
              className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 font-medium text-ink-soft transition-colors hover:text-ink"
            >
              <LogOut size={12} aria-hidden="true" />
              {fr.compte.deconnexion}
            </button>
          </p>
        )}

        {/* Progression */}
        {!attente && (
        <ol className="mb-6 flex items-center justify-center gap-2" aria-label="Étapes">
          {etapesAffichees.map((label, index) => (
            <li key={label} className="flex items-center gap-2">
              <span
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full border text-[0.66rem] font-semibold transition-colors",
                  index < etapeAffichee &&
                  "border-[var(--ia-menthe)] bg-[var(--ia-menthe-soft)] text-[var(--ia-menthe-fort)]",
                  index === etapeAffichee && "border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent)]",
                  index > etapeAffichee && "border-line text-ink-muted",
                )}
                aria-current={index === etapeAffichee ? "step" : undefined}
              >
                {index < etapeAffichee ? <Check size={11} /> : index + 1}
              </span>
              <span
                className={cn(
                  "hidden text-[0.7rem] sm:block",
                  index === etapeAffichee ? "text-ink" : "text-ink-muted",
                )}
              >
                {label}
              </span>
              {index < etapesAffichees.length - 1 && (
                <span className="ml-1 h-px w-5 bg-line-strong" aria-hidden="true" />
              )}
            </li>
          ))}
        </ol>
        )}

        {attente ? (
          <div className="flex justify-center py-10 text-ink-muted">
            <Loader2 size={18} className="animate-spin" aria-label={fr.commun.chargement} />
          </div>
        ) : surEtapeCompte ? (
          <div>
            <Connexion
              onConnecte={compteCree}
              fournisseurs={compte.fournisseurs ?? []}
              parCode={compte.parCode ?? false}
              erreurInitiale={connexion === "echec" ? fr.compte.connexionEchec : null}
              suite="commencer"
            />
            <p className="mt-3 text-center text-[0.76rem] leading-relaxed text-ink-muted">
              {fr.commencer.compteAide}
            </p>
            <div className="mt-4">
              {/* Retour à l'accueil, d'où l'élève est venu. */}
              <Button variant="quiet" onClick={sortie.demander}>
                <ArrowLeft size={15} aria-hidden="true" />
                {fr.actions.retour}
              </Button>
            </div>
          </div>
        ) : (
        <GlassCard strong className="p-5 sm:p-7">
          {step === 0 && (
            <div>
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                <GraduationCap size={18} className="text-[var(--ia-violet-fort)]" aria-hidden="true" />
                {fr.commencer.niveau}
              </h2>
              {compte.connecte && (
                <p className="mt-1 text-[0.78rem] leading-relaxed text-ink-muted">
                  {fr.commencer.definitif}
                </p>
              )}
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {NIVEAU_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    disabled={option.disabled}
                    aria-pressed={niveau === option.id}
                    onClick={() => {
                      setNiveau(option.id);
                      if (!niveauADesSeries(option.id)) setSerie(null);
                    }}
                    className={cn(
                      "rounded-2xl border px-4 py-3 text-left transition-colors",
                      niveau === option.id && !option.disabled
                        ? "border-[var(--ia-violet)] bg-[var(--ia-violet-soft)]"
                        : "border-line bg-[var(--surface)] hover:border-line-strong",
                      option.disabled && "cursor-not-allowed opacity-45",
                    )}
                  >
                    <span className="flex items-center justify-between">
                      <span className="font-display text-[0.98rem] font-semibold text-ink">
                        {option.label}
                      </span>
                      <span className="badge badge-examen">{option.examen}</span>
                    </span>
                    <span className="mt-0.5 block text-[0.74rem] text-ink-muted">
                      {option.detail}
                    </span>
                  </button>
                ))}
              </div>

              <label className="mt-5 block">
                <span className="mb-1.5 block text-[0.76rem] font-medium text-ink-soft">
                  {fr.commencer.prenom}{" "}
                  <span className="text-[0.68rem] font-normal text-ink-muted">
                    ({fr.commun.optionnel})
                  </span>
                </span>
                <input
                  value={prenom}
                  onChange={(event) => setPrenom(event.target.value)}
                  placeholder={fr.commencer.prenomPlaceholder}
                  className="input"
                  maxLength={40}
                  autoComplete="given-name"
                />
                <span className="mt-1 block text-[0.68rem] text-ink-muted">
                  {fr.commencer.prenomAide}
                </span>
              </label>
            </div>
          )}

          {step === 1 && aUneSerie && (
            <div>
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                <Sparkles size={18} className="text-[var(--ia-jaune-fort)]" aria-hidden="true" />
                {fr.commencer.serie}
              </h2>
              <p className="mt-1 text-[0.78rem] text-ink-muted">{fr.commencer.serieAide}</p>
              {GROUPES_SERIES.map((groupe) => (
              <div key={groupe.titre} className="mt-4">
              <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                {groupe.titre}
              </p>
              <div className="grid gap-2 sm:grid-cols-3">
                {groupe.series.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={serie === option}
                    onClick={() => setSerie(option)}
                    className={cn(
                      "rounded-2xl border px-4 py-4 text-left transition-colors",
                      serie === option
                        ? "border-[var(--ia-violet)] bg-[var(--ia-violet-soft)]"
                        : "border-line bg-[var(--surface)] hover:border-line-strong",
                    )}
                  >
                    <span className="font-display text-lg font-semibold text-ink">
                      {fr.series[option]}
                    </span>
                    <span className="mt-0.5 block text-[0.74rem] leading-relaxed text-ink-muted">
                      {SERIE_DETAIL[option]}
                    </span>
                  </button>
                ))}
              </div>
              </div>
              ))}

              <label className="mt-5 block">
                <span className="mb-1.5 block text-[0.76rem] font-medium text-ink-soft">
                  {fr.commencer.objectif}{" "}
                  <span className="text-[0.68rem] font-normal text-ink-muted">
                    ({fr.commun.optionnel})
                  </span>
                </span>
                <input
                  value={objectif}
                  onChange={(event) => setObjectif(event.target.value)}
                  placeholder={fr.commencer.objectifPlaceholder}
                  className="input"
                  maxLength={80}
                />
              </label>
            </div>
          )}

          {dernier && (
            <div>
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                <CalendarDays size={18} className="text-[var(--ia-corail-fort)]" aria-hidden="true" />
                {fr.commencer.examen}
              </h2>
              <p className="mt-1 text-[0.78rem] text-ink-muted">{fr.commencer.examenAide}</p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[var(--ia-violet)] bg-[var(--ia-violet-soft)] px-4 py-3">
                  <p className="text-[0.62rem] uppercase tracking-[0.14em] text-ink-muted">
                    {fr.commencer.examenType}
                  </p>
                  <p className="mt-0.5 font-display text-lg font-semibold text-ink">
                    {examen ?? fr.commencer.aucunExamen}
                  </p>
                </div>
                <label className="block rounded-2xl border border-line bg-[var(--surface)] px-4 py-3">
                  <span className="text-[0.62rem] uppercase tracking-[0.14em] text-ink-muted">
                    {fr.commencer.examenDate}
                  </span>
                  <input
                    type="date"
                    value={dateExamen}
                    onChange={(event) => setDateExamen(event.target.value)}
                    className="mt-1 w-full bg-transparent text-[0.88rem] text-ink outline-none"
                    aria-label={fr.commencer.examenDate}
                  />
                </label>
              </div>

              <div className="mt-5 rounded-2xl border border-line bg-[var(--surface)] px-4 py-3">
                <p className="text-[0.62rem] uppercase tracking-[0.14em] text-ink-muted">
                  {fr.commencer.recap}
                </p>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.84rem] text-ink">
                  {prenom.trim() && (
                    <>
                      <span className="font-medium">{prenom.trim()}</span>
                      <span className="text-ink-muted" aria-hidden="true">
                        ·
                      </span>
                    </>
                  )}
                  {niveau && <span>{fr.niveaux[niveau]}</span>}
                  {aUneSerie && serie && (
                    <>
                      <span className="text-ink-muted" aria-hidden="true">
                        ·
                      </span>
                      <span>{fr.series[serie]}</span>
                    </>
                  )}
                  <span className="text-ink-muted" aria-hidden="true">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--ia-corail-fort)]">
                    <Target size={12} aria-hidden="true" />
                    {examen ?? "—"}
                  </span>
                </p>
                {!dateExamen && (
                  <p className="mt-1 text-[0.68rem] text-ink-muted">
                    {fr.commencer.terminerSansDate}
                  </p>
                )}
              </div>
            </div>
          )}

          {error && (
            <p className="mt-3 rounded-xl border border-[color-mix(in_srgb,var(--ia-jaune)_45%,transparent)] bg-[var(--ia-jaune-soft)] px-3 py-2 text-[0.74rem] text-[var(--ia-jaune-fort)]">
              {error}
            </p>
          )}

          <div className="mt-6 flex items-center justify-between gap-2">
            <Button variant="quiet" onClick={precedent}>
              <ArrowLeft size={15} aria-hidden="true" />
              {fr.actions.retour}
            </Button>
            {dernier ? (
              <Button
                onClick={() => (compte.connecte ? setConfirmation(true) : void terminer())}
                disabled={!ready}
                className="btn-violet"
              >
                {profile && !compte.connecte ? fr.commencer.modifier : fr.commencer.creer}
                <Check size={15} aria-hidden="true" />
              </Button>
            ) : (
              <Button onClick={suivant} className="btn-violet">
                {fr.actions.suivant}
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
            )}
          </div>
        </GlassCard>
        )}

        <p className="mt-6 text-center text-[0.68rem] leading-relaxed text-ink-muted">
          {fr.accueil.footerPrivacy} · {fr.app.demoNotice.split(".")[0]}.
        </p>
      </div>
      {sortie.dialogue}
      <Modal
        open={confirmation}
        onClose={() => !envoi && setConfirmation(false)}
        title={fr.commencer.confirmerTitre}
        size="sm"
      >
        <p className="text-[0.84rem] leading-relaxed text-ink-soft">{fr.commencer.confirmerTexte}</p>
        <p className="mt-2 font-display text-[1.3rem] font-black text-ink">
          {niveau && fr.niveaux[niveau]}
          {aUneSerie && serie ? ` · ${fr.series[serie]}` : ""}
        </p>
        <div className="mt-4 grid gap-2">
          <Button
            size="md"
            className="w-full justify-center"
            disabled={envoi}
            onClick={() => void terminer()}
          >
            {envoi ? (
              <Loader2 size={14} className="animate-spin" aria-hidden="true" />
            ) : (
              <Check size={14} aria-hidden="true" />
            )}
            {fr.commencer.confirmer}
          </Button>
          <Button
            variant="ghost"
            size="md"
            className="w-full justify-center"
            disabled={envoi}
            data-autofocus
            onClick={() => {
              setConfirmation(false);
              setStep(0);
            }}
          >
            {fr.commencer.corriger}
          </Button>
        </div>
      </Modal>
    </main>
  );
}
