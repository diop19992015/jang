"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface InstallContextValue {
  /** Le navigateur propose l'installation en un clic. */
  peutInstaller: boolean;
  /** iPhone / iPad : pas de bouton natif, il faut passer par Partager. */
  ios: boolean;
  /** L'application tourne déjà installée. */
  installee: boolean;
  /** Lance l'installation ; renvoie true si l'élève a accepté. */
  installer: () => Promise<boolean>;
}

/**
 * État posé par le script du <head> (src/app/layout.tsx), qui capte
 * `beforeinstallprompt` avant que React soit chargé : écouter l'événement
 * seulement ici le ferait souvent manquer, et le bouton n'apparaîtrait pas.
 */
type FenetreInstallation = Window & {
  __jangInstallation?: BeforeInstallPromptEvent | null;
  __jangInstallee?: boolean;
};

const EVENEMENT = "jang:installation";
const STANDALONE = "(display-mode: standalone)";

function fenetre(): FenetreInstallation {
  return window as FenetreInstallation;
}

function abonner(rappel: () => void): () => void {
  const media = window.matchMedia(STANDALONE);
  window.addEventListener(EVENEMENT, rappel);
  media.addEventListener("change", rappel);
  return () => {
    window.removeEventListener(EVENEMENT, rappel);
    media.removeEventListener("change", rappel);
  };
}

function lireInvite(): BeforeInstallPromptEvent | null {
  return fenetre().__jangInstallation ?? null;
}

function lireInstallee(): boolean {
  return (
    fenetre().__jangInstallee === true ||
    window.matchMedia(STANDALONE).matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function lireIos(): boolean {
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

const surServeur = () => null;
const fauxSurServeur = () => false;

const InstallContext = createContext<InstallContextValue | null>(null);

export function InstallProvider({ children }: { children: ReactNode }) {
  const invite = useSyncExternalStore(abonner, lireInvite, surServeur);
  const installee = useSyncExternalStore(abonner, lireInstallee, fauxSurServeur);
  const appareilIos = useSyncExternalStore(abonner, lireIos, fauxSurServeur);

  const installer = useCallback(async () => {
    if (!invite) return false;
    // Une invite ne sert qu'une fois : le navigateur en renverra une autre.
    fenetre().__jangInstallation = null;
    await invite.prompt();
    const choix = await invite.userChoice;
    window.dispatchEvent(new Event(EVENEMENT));
    return choix.outcome === "accepted";
  }, [invite]);

  const value = useMemo(
    () => ({
      peutInstaller: invite !== null && !installee,
      ios: appareilIos && !installee,
      installee,
      installer,
    }),
    [invite, appareilIos, installee, installer],
  );

  return <InstallContext.Provider value={value}>{children}</InstallContext.Provider>;
}

export function useInstall(): InstallContextValue {
  const ctx = useContext(InstallContext);
  if (!ctx) throw new Error("useInstall doit être utilisé dans InstallProvider");
  return ctx;
}
