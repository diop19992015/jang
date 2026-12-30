"use client";

import { useEffect, type ReactNode } from "react";

import { AccountProvider } from "@/components/providers/account-provider";
import { AiProvider } from "@/components/providers/ai-provider";
import { InstallProvider } from "@/components/providers/install-provider";
import { NotesProvider } from "@/components/providers/notes-provider";
import { ProfileProvider } from "@/components/providers/profile-provider";
import { ProgressProvider } from "@/components/providers/progress-provider";
import { SettingsProvider } from "@/components/providers/settings-provider";
import { SmoothScroll } from "@/components/effects/smooth-scroll";
import { Toaster } from "@/components/ui/toast";
import { UiProvider } from "@/components/providers/ui-provider";

function ServiceWorker() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV !== "production") {
      // En développement, les fichiers gardent le même nom d'une version à
      // l'autre : un service worker resté d'un essai en production servirait
      // d'anciens styles. On le retire, avec ses caches.
      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => Promise.all(registrations.map((r) => r.unregister())))
        .then(() => ("caches" in window ? caches.keys() : []))
        .then((cles) => Promise.all(cles.map((cle) => caches.delete(cle))))
        .catch(() => {});
      return;
    }
    const register = () => {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
        /* l'application reste utilisable sans service worker */
      });
    };
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
  }, []);
  return null;
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <SettingsProvider>
      <UiProvider>
        <ProfileProvider>
          <ProgressProvider>
            <NotesProvider>
              <AccountProvider>
                <AiProvider>
                  <InstallProvider>{children}</InstallProvider>
                  <Toaster />
                  <ServiceWorker />
                  <SmoothScroll />
                </AiProvider>
              </AccountProvider>
            </NotesProvider>
          </ProgressProvider>
        </ProfileProvider>
      </UiProvider>
    </SettingsProvider>
  );
}
