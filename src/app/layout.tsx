import type { Metadata, Viewport } from "next";
import { Archivo, Caveat, Dela_Gothic_One, Inter, JetBrains_Mono } from "next/font/google";

import "katex/dist/katex.min.css";
import "./globals.css";

import { AppProviders } from "@/components/providers";
import { ContentProvider } from "@/components/providers/content-provider";
import { CommandPalette } from "@/components/command-palette";
import { OverflowWatcher } from "@/components/markdown/overflow-watcher";
import { getContentIndexPublie } from "@/lib/content/loader";
import { fr } from "@/lib/i18n/fr";
import { ECHELLE_TEXTE } from "@/lib/taille-texte";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

/** Grands titres et gros chiffres : Dela Gothic One, ronde et affirmée (14 Ko). */
const dela = Dela_Gothic_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dela",
  display: "swap",
});

/** Titres courants : Archivo, une grotesque franche et lisible. */
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  variable: "--font-archivo",
  display: "swap",
});

/** Notes manuscrites, avec parcimonie. */
const caveat = Caveat({
  subsets: ["latin", "latin-ext"],
  variable: "--font-caveat",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Kayjang — Réviser, réussir le BAC et le BFEM",
    template: "%s · Kayjang",
  },
  description: fr.app.description,
  applicationName: "Kayjang",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Kayjang",
    statusBarStyle: "default",
  },
  formatDetection: { telephone: false },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "fr_SN",
    siteName: "Kayjang",
    title: "Kayjang — Réviser, réussir le BAC et le BFEM",
    description: fr.app.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#fbfaf4",
};

const themeScript = `(function(){try{
  var raw = localStorage.getItem('jang:v1:settings');
  var s = raw ? JSON.parse(raw) : {};
  var theme = s.theme || 'clair';
  if (theme === 'sombre' && localStorage.getItem('jang:v1:identite') !== '"cahier"') theme = 'clair';
  if (theme === 'systeme') theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'clair' : 'sombre';
  var auto = s.modeLeger === 'auto';
  var saveData = navigator.connection && navigator.connection.saveData;
  var mem = navigator.deviceMemory;
  var cores = navigator.hardwareConcurrency;
  var lite = s.modeLeger === 'actif' || (auto && (saveData || (mem && mem <= 4) || (cores && cores <= 4) || (navigator.connection && ['slow-2g','2g'].indexOf(navigator.connection.effectiveType) !== -1)));
  var root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.lite = lite ? 'true' : 'false';
  root.dataset.animations = s.animations === 'reduites' ? 'reduites' : 'auto';
  root.style.setProperty('--font-scale', String(${JSON.stringify(ECHELLE_TEXTE)}[s.tailleTexte] || 1));
}catch(e){}})();`;

/**
 * Le navigateur n'envoie `beforeinstallprompt` qu'une fois par chargement, et
 * souvent avant que React soit prêt : on le capte ici, dès le <head>, puis
 * InstallProvider le relit (voir install-provider.tsx).
 */
const installScript = `(function(){
  function signaler(){ window.dispatchEvent(new Event('jang:installation')); }
  window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); window.__jangInstallation = e; signaler(); });
  window.addEventListener('appinstalled', function(){ window.__jangInstallation = null; window.__jangInstallee = true; signaler(); });
})();`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { version } = getContentIndexPublie();
  return (
    <html
      lang="fr"
      data-theme="clair"
      data-lite="false"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${archivo.variable} ${dela.variable} ${caveat.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: installScript }} />
      </head>
      <body className="min-h-dvh antialiased">
        <AppProviders>
          <ContentProvider source={`/contenu/${version}`}>
            <div className="mesh-bg" aria-hidden="true" />
            <div className="grain" aria-hidden="true" />
            {children}
            <CommandPalette />
            <OverflowWatcher />
          </ContentProvider>
        </AppProviders>
      </body>
    </html>
  );
}
