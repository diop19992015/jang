import { NextResponse, type NextRequest } from "next/server";

import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin/token";
import { adminDisabled } from "@/lib/env";

/**
 * Protection de l'espace administrateur.
 *
 * Next.js 16 remplace `middleware` par `proxy` (runtime Node.js).
 * Le proxy bloque l'accès aux pages `/admin` sans session valide ;
 * chaque Server Action vérifie de son côté la session (défense en
 * profondeur), car un matcher peut évoluer sans qu'on s'en aperçoive.
 */
/**
 * Service worker « nettoyeur », servi à la place de `public/sw.js` en
 * développement. Le port 3000 sert aussi à `next start` : un service worker
 * installé lors d'un essai en production y garderait en cache d'anciens
 * fichiers, que le mode dev mélangerait aux nouveaux (page rechargée en
 * boucle). Le navigateur vérifie `/sw.js` à chaque visite : il reçoit
 * celui-ci, qui vide les caches, se désinstalle et recharge une fois les
 * onglets ouverts. Il n'intercepte aucune requête.
 */
const SW_NETTOYEUR = `self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const cles = await caches.keys();
    await Promise.all(cles.map((cle) => caches.delete(cle)));
    await self.registration.unregister();
    const fenetres = await self.clients.matchAll({ type: "window" });
    await Promise.all(fenetres.map((f) => f.navigate(f.url).catch(() => undefined)));
  })());
});
`;

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/sw.js") {
    if (process.env.NODE_ENV === "production") return NextResponse.next();
    return new NextResponse(SW_NETTOYEUR, {
      headers: {
        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Service-Worker-Allowed": "/",
      },
    });
  }

  // Espace administrateur fermé sur ce déploiement : on ne révèle même pas la page.
  if (adminDisabled()) {
    return new NextResponse("Not found", { status: 404 });
  }

  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  if (verifyAdminToken(token)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/admin/login";
  url.search = "";
  url.searchParams.set("suite", `${pathname}${search}`);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/sw.js"],
};
