import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin/token";
import { adminDisabled } from "@/lib/env";
import { capturer, capturerSeries } from "@/lib/supervision/capture";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** Un nouvel état toutes les 3 secondes ; les séries de 30 jours toutes les minutes. */
const TICK_MS = 3_000;
const SERIES_MS = 60_000;
/**
 * Durée d'une connexion. Le navigateur se reconnecte seul (EventSource) :
 * on reste sous la durée maximale d'une fonction serveur.
 */
const DUREE_MS = 50_000;

function lireCookie(header: string | null, nom: string): string | null {
  for (const morceau of (header ?? "").split(";")) {
    const [cle, ...reste] = morceau.trim().split("=");
    if (cle === nom) return decodeURIComponent(reste.join("="));
  }
  return null;
}

/**
 * Flux temps réel de la supervision (Server-Sent Events), réservé à l'espace
 * auteur : le proxy ne couvre que les pages /admin, la session est donc
 * vérifiée ici aussi.
 */
export async function GET(request: Request) {
  if (adminDisabled()) return new Response("Not found", { status: 404 });
  if (!verifyAdminToken(lireCookie(request.headers.get("cookie"), ADMIN_COOKIE))) {
    return new Response("Non autorisé", { status: 401 });
  }

  const encoder = new TextEncoder();
  const signal = request.signal;

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const envoyer = (evenement: string, donnees: unknown) => {
        controller.enqueue(encoder.encode(`event: ${evenement}\ndata: ${JSON.stringify(donnees)}\n\n`));
      };
      const attendre = (ms: number) =>
        new Promise<void>((resolve) => {
          const timer = setTimeout(resolve, ms);
          signal.addEventListener("abort", () => {
            clearTimeout(timer);
            resolve();
          }, { once: true });
        });

      // Reconnexion rapide après la fin volontaire de la connexion.
      controller.enqueue(encoder.encode("retry: 1000\n\n"));
      const fin = Date.now() + DUREE_MS;
      let prochainesSeries = 0;
      try {
        while (!signal.aborted && Date.now() < fin) {
          const debut = Date.now();
          if (debut >= prochainesSeries) {
            envoyer("series", await capturerSeries(30));
            prochainesSeries = debut + SERIES_MS;
          }
          envoyer("capture", await capturer());
          await attendre(Math.max(0, TICK_MS - (Date.now() - debut)));
        }
      } catch {
        // Connexion fermée par le navigateur pendant un envoi : rien à faire.
      } finally {
        try {
          controller.close();
        } catch {
          /* déjà fermé */
        }
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-store, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
