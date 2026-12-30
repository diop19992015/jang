"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  STORAGE_KEYS,
  STORAGE_SYNCED_EVENT,
  STORAGE_WRITE_EVENT,
  readStorage,
  writeStorage,
} from "@/lib/storage";
import { isProfile, mergeNotes, mergeProfile, mergeProgress } from "@/lib/sync/merge";
import type { Offre, PlanId } from "@/lib/billing/plans";

/**
 * État du compte élève + synchronisation des données locales.
 *
 * Sans connexion : les données restent dans le téléphone (localStorage) et
 * rejoindront le compte dès qu'il sera créé.
 * Avec compte : au chargement, on récupère la version du compte, on la
 * fusionne avec celle du téléphone, puis chaque modification locale est
 * envoyée (regroupée toutes les 4 s). Le serveur fusionne à son tour : deux
 * appareils ne s'écrasent pas.
 */

export interface AccountState {
  chargement: boolean;
  comptesOuverts: boolean;
  /** Connexions Google / Apple activées (vide si aucune ou déjà connecté). */
  fournisseurs: ("google" | "apple")[];
  /** Connexion par code (e-mail ou SMS) ouverte. */
  parCode: boolean;
  connecte: boolean;
  identifiant: string | null;
  plan: PlanId;
  actifJusquAu: string | null;
  /** Limites de l'assistant ; `null` : aucun plafond. */
  limites: { jour: number; mois: number } | null;
  /** Rien ne s'ouvre sans connexion (faux si l'on ne peut pas créer de compte). */
  compteRequis: boolean;
  contenuComplet: boolean;
  paywall: boolean;
  paiement: "wave" | "simulation" | null;
  offres: Offre[];
}

type SyncState = "inactif" | "en-cours" | "ok" | "erreur";

interface AccountContextValue {
  etat: AccountState;
  sync: SyncState;
  rafraichir: () => Promise<AccountState | null>;
  deconnecter: () => Promise<void>;
  synchroniser: () => Promise<void>;
}

const INITIAL: AccountState = {
  chargement: true,
  comptesOuverts: false,
  fournisseurs: [],
  parCode: false,
  connecte: false,
  identifiant: null,
  plan: "essai",
  actifJusquAu: null,
  limites: { jour: 0, mois: 0 },
  // Hors ligne, l'état du compte reste inconnu : on ne ferme pas les pages
  // déjà gardées sur le téléphone.
  compteRequis: false,
  contenuComplet: true,
  paywall: false,
  paiement: null,
  offres: [],
};

const AccountContext = createContext<AccountContextValue | null>(null);

function snapshot() {
  return {
    progress: readStorage<unknown>(STORAGE_KEYS.progress, {}),
    notes: {
      notes: readStorage<unknown[]>(STORAGE_KEYS.notes, []),
      supprimees: readStorage<Record<string, string>>(STORAGE_KEYS.notesSupprimees, {}),
    },
    profile: readStorage<unknown>(STORAGE_KEYS.profile, null),
  };
}

/** Écrit la version fusionnée en local si elle diffère ; renvoie true si changé. */
function appliquer(merged: { progress: unknown; notes: unknown; profile: unknown }): boolean {
  const local = snapshot();
  let change = false;

  const progress = mergeProgress(local.progress, merged.progress);
  if (JSON.stringify(progress) !== JSON.stringify(local.progress)) {
    writeStorage(STORAGE_KEYS.progress, progress);
    change = true;
  }

  const notes = mergeNotes(local.notes, merged.notes);
  if (JSON.stringify(notes.notes) !== JSON.stringify(local.notes.notes)) {
    writeStorage(STORAGE_KEYS.notes, notes.notes);
    change = true;
  }
  if (JSON.stringify(notes.supprimees) !== JSON.stringify(local.notes.supprimees)) {
    writeStorage(STORAGE_KEYS.notesSupprimees, notes.supprimees);
  }

  const profile = mergeProfile(local.profile, merged.profile);
  if (profile && !isProfile(local.profile)) {
    writeStorage(STORAGE_KEYS.profile, profile);
    change = true;
  }

  if (change) window.dispatchEvent(new CustomEvent(STORAGE_SYNCED_EVENT));
  return change;
}

export function AccountProvider({ children }: { children: ReactNode }) {
  const [etat, setEtat] = useState<AccountState>(INITIAL);
  const [sync, setSync] = useState<SyncState>("inactif");
  const connecte = etat.connecte;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enCours = useRef(false);

  const rafraichir = useCallback(async () => {
    try {
      const response = await fetch("/api/compte", { cache: "no-store" });
      if (!response.ok) throw new Error(String(response.status));
      const data = (await response.json()) as Omit<AccountState, "chargement">;
      const next = { ...data, chargement: false };
      setEtat(next);
      return next;
    } catch {
      setEtat((current) => ({ ...current, chargement: false }));
      return null;
    }
  }, []);

  const pousser = useCallback(async () => {
    if (enCours.current) return;
    enCours.current = true;
    setSync("en-cours");
    try {
      const local = snapshot();
      const body: Record<string, unknown> = { progress: local.progress, notes: local.notes };
      if (isProfile(local.profile)) body.profile = local.profile;
      const response = await fetch("/api/compte/donnees", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        keepalive: JSON.stringify(body).length < 60_000,
      });
      if (!response.ok) throw new Error(String(response.status));
      appliquer(await response.json());
      setSync("ok");
    } catch {
      setSync("erreur");
    } finally {
      enCours.current = false;
    }
  }, []);

  const synchroniser = useCallback(async () => {
    setSync("en-cours");
    try {
      const response = await fetch("/api/compte/donnees", { cache: "no-store" });
      if (!response.ok) throw new Error(String(response.status));
      appliquer(await response.json());
    } catch {
      setSync("erreur");
      return;
    }
    await pousser();
  }, [pousser]);

  const deconnecter = useCallback(async () => {
    await fetch("/api/compte", { method: "DELETE" }).catch(() => undefined);
    setSync("inactif");
    await rafraichir();
  }, [rafraichir]);

  // État initial.
  useEffect(() => {
    const id = window.setTimeout(() => void rafraichir(), 0);
    return () => window.clearTimeout(id);
  }, [rafraichir]);

  // Connecté : synchronisation initiale, puis envois regroupés.
  useEffect(() => {
    if (!connecte) return;
    const initial = window.setTimeout(() => void synchroniser(), 0);

    const onWrite = () => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => void pousser(), 4000);
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden" && timer.current) {
        clearTimeout(timer.current);
        timer.current = null;
        void pousser();
      }
    };
    window.addEventListener(STORAGE_WRITE_EVENT, onWrite);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearTimeout(initial);
      if (timer.current) clearTimeout(timer.current);
      window.removeEventListener(STORAGE_WRITE_EVENT, onWrite);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [connecte, pousser, synchroniser]);

  const value = useMemo(
    () => ({ etat, sync, rafraichir, deconnecter, synchroniser }),
    [etat, sync, rafraichir, deconnecter, synchroniser],
  );

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}

export function useAccount() {
  const context = useContext(AccountContext);
  if (!context) throw new Error("useAccount doit être utilisé dans <AccountProvider>");
  return context;
}
