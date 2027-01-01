"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, CloudCheck, CloudOff, Loader2, LogOut, Mail, RefreshCw, Sparkles } from "lucide-react";

import { ConnexionExterne } from "@/components/account/connexion-externe";
import { viderCacheExercices } from "@/components/exercises/use-exercice-details";
import { useAccount } from "@/components/providers/account-provider";
import { useUi } from "@/components/providers/ui-provider";
import { PageHeader } from "@/components/shell/app-shell";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/primitives";
import { numeroEleve } from "@/lib/account/numero";
import { fr } from "@/lib/i18n/fr";

const t = fr.compte;

function dateLongue(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("fr-SN", { day: "numeric", month: "long", year: "numeric" });
}

async function postJson(url: string, body: unknown): Promise<{ ok: boolean; data: Record<string, unknown> }> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await response.json().catch(() => ({}))) as Record<string, unknown>;
  return { ok: response.ok, data };
}

/** Création de compte / connexion : page Compte et fin de « Choisir mon niveau ». */
export function Connexion({
  onConnecte,
  fournisseurs,
  parCode,
  erreurInitiale,
  suite,
}: {
  onConnecte: () => Promise<void>;
  fournisseurs: ("google" | "apple")[];
  /** Code par e-mail (ou SMS) proposé : seulement avec un envoi configuré. */
  parCode: boolean;
  erreurInitiale: string | null;
  /** Page où revenir après Google ou Apple (par défaut : Compte). */
  suite?: "commencer";
}) {
  const { toast } = useUi();
  const [identifiant, setIdentifiant] = useState("");
  const [code, setCode] = useState("");
  const [etape, setEtape] = useState<"identifiant" | "code">("identifiant");
  const [pending, setPending] = useState(false);
  const [erreur, setErreur] = useState<string | null>(erreurInitiale);

  const envoyer = async (event: FormEvent) => {
    event.preventDefault();
    setPending(true);
    setErreur(null);
    const { ok, data } = await postJson("/api/compte/code", { identifiant });
    setPending(false);
    if (!ok) {
      setErreur(String(data.error ?? "Erreur."));
      return;
    }
    setEtape("code");
    toast(t.codeEnvoye, "success");
  };

  const verifier = async (event: FormEvent) => {
    event.preventDefault();
    setPending(true);
    setErreur(null);
    const { ok, data } = await postJson("/api/compte/verifier", { identifiant, code });
    setPending(false);
    if (!ok) {
      setErreur(String(data.error ?? "Erreur."));
      return;
    }
    await onConnecte();
  };

  return (
    <GlassCard className="p-5 sm:p-6">
      <h2 className="font-display text-[1.05rem] font-semibold text-ink">{t.creerOuConnecter}</h2>

      {etape === "identifiant" && (
        <ConnexionExterne actifs={fournisseurs} suite={suite} separateur={parCode} />
      )}

      {!parCode && fournisseurs.length === 0 && (
        <p className="mt-3 text-[0.8rem] text-ink-muted">{t.connexionIndisponible}</p>
      )}

      {!parCode ? null : etape === "identifiant" ? (
        <form onSubmit={envoyer} className="mt-4 space-y-3">
          <label className="block">
            <span className="mb-1 block text-[0.72rem] text-ink-muted">{t.identifiant}</span>
            <input
              className="input"
              type="text"
              inputMode="email"
              autoComplete="email"
              required
              value={identifiant}
              onChange={(event) => setIdentifiant(event.target.value)}
              placeholder="prenom@exemple.com"
            />
          </label>
          <Button type="submit" size="md" disabled={pending}>
            {pending ? <Loader2 size={14} className="animate-spin" aria-hidden="true" /> : <Mail size={14} aria-hidden="true" />}
            {t.envoyerCode}
          </Button>
        </form>
      ) : (
        <form onSubmit={verifier} className="mt-4 space-y-3">
          <label className="block">
            <span className="mb-1 block text-[0.72rem] text-ink-muted">
              {t.code} · {identifiant}
            </span>
            <input
              className="input tracking-[0.4em]"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="\d{6}"
              maxLength={6}
              required
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))}
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <Button type="submit" size="md" disabled={pending || code.length !== 6}>
              {pending ? <Loader2 size={14} className="animate-spin" aria-hidden="true" /> : <Check size={14} aria-hidden="true" />}
              {t.verifier}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={() => {
                setEtape("identifiant");
                setCode("");
              }}
            >
              {t.changer}
            </Button>
          </div>
        </form>
      )}

      {erreur && (
        <p
          role="alert"
          className="mt-3 rounded-lg border bord-corail bg-[var(--ia-corail-soft)] px-3 py-2 text-[0.76rem] text-[var(--ia-corail-fort)]"
        >
          {erreur}
        </p>
      )}

      <p className="mt-4 text-[0.72rem] leading-relaxed text-ink-muted">
        {t.accord.avant}{" "}
        <Link href="/legal/conditions" className="underline underline-offset-2 hover:text-ink">
          {t.accord.conditions}
        </Link>{" "}
        {t.accord.et}{" "}
        <Link href="/legal/confidentialite" className="underline underline-offset-2 hover:text-ink">
          {t.accord.confidentialite}
        </Link>
        . {t.accord.mineur}
      </p>
    </GlassCard>
  );
}

export function AccountView({
  paiementId,
  echec,
  connexion,
}: {
  paiementId: string | null;
  echec: boolean;
  /** Retour de Google ou d'Apple. */
  connexion: "ok" | "echec" | null;
}) {
  const router = useRouter();
  const { toast } = useUi();
  const { etat, sync, rafraichir, deconnecter, synchroniser } = useAccount();
  const [achat, setAchat] = useState<string | null>(null);
  const [messagePaiement, setMessagePaiement] = useState<string | null>(null);
  const verifie = useRef(false);
  const annonce = useRef(false);

  // Retour de Google ou d'Apple : message, puis adresse nettoyée.
  useEffect(() => {
    if (!connexion || annonce.current || etat.chargement) return;
    annonce.current = true;
    if (connexion === "ok" && etat.connecte) {
      toast(t.connexionOk, "success");
      viderCacheExercices();
    }
    router.replace("/compte", { scroll: false });
  }, [connexion, etat.chargement, etat.connecte, router, toast]);

  // Retour de Wave : on vérifie (et rapproche) le paiement côté serveur.
  useEffect(() => {
    if (!paiementId || verifie.current || etat.chargement || !etat.connecte) return;
    verifie.current = true;
    const id = window.setTimeout(async () => {
      if (echec) {
        setMessagePaiement(t.paiementEchec);
      } else {
        setMessagePaiement(t.paiementEnCours);
      }
      for (let essai = 0; essai < 5; essai += 1) {
        const response = await fetch(`/api/paiement/statut?id=${encodeURIComponent(paiementId)}`, {
          cache: "no-store",
        }).catch(() => null);
        const data = (await response?.json().catch(() => null)) as { statut?: string } | null;
        if (data?.statut === "paye") {
          setMessagePaiement(t.paiementOk);
          viderCacheExercices();
          await rafraichir();
          router.refresh();
          return;
        }
        if (data?.statut === "echoue") {
          setMessagePaiement(t.paiementEchec);
          return;
        }
        await new Promise((resolve) => setTimeout(resolve, 2500));
      }
      if (!echec) setMessagePaiement(t.paiementAttente);
    }, 0);
    return () => window.clearTimeout(id);
  }, [paiementId, echec, etat.chargement, etat.connecte, rafraichir, router]);

  const onConnecte = async () => {
    viderCacheExercices();
    await rafraichir();
    router.refresh();
  };

  const acheter = async (offre: string) => {
    setAchat(offre);
    const { ok, data } = await postJson("/api/paiement/checkout", { offre });
    if (!ok || typeof data.url !== "string") {
      setAchat(null);
      toast(String(data.error ?? t.paiementFerme), "error");
      return;
    }
    // Wave : redirection dans le navigateur (pas de webview, recommandé par Wave).
    window.location.assign(data.url);
  };

  if (etat.chargement) {
    return (
      <div className="flex items-center gap-2 text-[0.8rem] text-ink-muted">
        <Loader2 size={14} className="animate-spin" aria-hidden="true" />
      </div>
    );
  }

  const premium = etat.plan === "premium";

  return (
    <div className="space-y-5">
      <PageHeader title={t.title} description="Ton compte, ton parcours scolaire et tes données personnelles. L'apparence de l'application est dans Réglages." />

      {messagePaiement && (
        <p role="status" className="rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] px-4 py-3 text-[0.8rem] text-ink">
          {messagePaiement}
        </p>
      )}

      {!etat.comptesOuverts ? (
        <GlassCard className="p-5 text-[0.8rem] text-ink-muted">{t.fermes}</GlassCard>
      ) : !etat.connecte ? (
        <Connexion
          onConnecte={onConnecte}
          fournisseurs={etat.fournisseurs ?? []}
          parCode={etat.parCode ?? false}
          erreurInitiale={connexion === "echec" ? t.connexionEchec : null}
        />
      ) : (
        <GlassCard className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[0.68rem] uppercase tracking-[0.16em] text-ink-muted">{t.connecteEn}</p>
              <p className="mt-0.5 break-all text-[0.9rem] font-medium text-ink">{etat.identifiant}</p>
              {etat.compteId && (
                <p className="mt-2 text-[0.76rem] text-ink-muted">
                  {t.numero} :{" "}
                  <strong className="font-mono text-[0.86rem] tracking-wider text-ink">
                    {numeroEleve(etat.compteId)}
                  </strong>
                  <span className="mt-0.5 block text-[0.7rem]">{t.numeroAide}</span>
                </p>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={async () => {
                await deconnecter();
                viderCacheExercices();
                router.refresh();
              }}
            >
              <LogOut size={13} aria-hidden="true" />
              {t.deconnexion}
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-[0.76rem] text-ink-muted">
            {sync === "erreur" ? (
              <CloudOff size={14} aria-hidden="true" />
            ) : (
              <CloudCheck size={14} aria-hidden="true" />
            )}
            {sync === "erreur" ? t.synchroErreur : t.synchroOk}
            <button
              type="button"
              onClick={() => void synchroniser()}
              className="inline-flex items-center gap-1 rounded-full border border-line px-2 py-0.5 text-[0.68rem] hover:text-ink"
              aria-label={t.synchro}
            >
              <RefreshCw size={11} className={sync === "en-cours" ? "animate-spin" : ""} aria-hidden="true" />
              {t.synchro}
            </button>
          </div>
        </GlassCard>
      )}

      <GlassCard className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[0.68rem] uppercase tracking-[0.16em] text-ink-muted">{t.plan}</p>
          <Badge tone={premium ? "accent" : undefined}>{t.plans[etat.plan]}</Badge>
        </div>
        {premium && etat.actifJusquAu && (
          <p className="mt-2 text-[0.84rem] text-ink">
            {t.actifJusquAu} {dateLongue(etat.actifJusquAu)}
          </p>
        )}
        <p className="mt-2 text-[0.76rem] text-ink-muted">
          {etat.compteRequis
            ? fr.commencer.compteAide
            : etat.limites
            ? t.limites
                .replace("{jour}", String(etat.limites.jour))
                .replace("{mois}", String(etat.limites.mois))
            : t.limitesIllimite}
        </p>

        {etat.paywall && etat.paiement && (
          <>
            <p className="mt-4 text-[0.8rem] font-semibold text-ink">{t.avecPremium}</p>
            <ul className="mt-1.5 space-y-1.5">
              {t.inclus.map((ligne) => (
                <li key={ligne} className="flex gap-2 text-[0.8rem] text-ink-soft">
                  <Check size={13} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  {ligne}
                </li>
              ))}
            </ul>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {etat.offres.map((offre) => (
                <div key={offre.id} className="min-w-0 rounded-2xl border border-line p-4">
                  <p className="text-[0.86rem] font-semibold text-ink">{offre.libelle}</p>
                  <p className="mt-1 font-display text-[1.4rem] font-semibold text-ink">
                    {offre.montant.toLocaleString("fr-SN")} FCFA
                  </p>
                  <p className="text-[0.7rem] text-ink-muted">
                    {offre.jours} {t.jours}
                  </p>
                  <Button
                    className="mt-3 w-full whitespace-normal px-4 leading-tight"
                    size="md"
                    disabled={!etat.connecte || achat !== null}
                    onClick={() => void acheter(offre.id)}
                  >
                    {achat === offre.id ? (
                      <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                    ) : (
                      <Sparkles size={14} aria-hidden="true" />
                    )}
                    {premium ? t.prolonger : etat.paiement === "simulation" ? t.payerSimulation : t.acheter}
                  </Button>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[0.7rem] leading-relaxed text-ink-muted">{t.renouvellement}</p>
            <p className="mt-1.5 text-[0.7rem] leading-relaxed text-ink-muted">
              {t.accordParent}{" "}
              <Link href="/legal/conditions" className="underline underline-offset-2 hover:text-ink">
                {t.conditionsVente}
              </Link>
            </p>
          </>
        )}
      </GlassCard>
    </div>
  );
}
