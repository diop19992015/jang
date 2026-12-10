import { getContentIndexPublie } from "@/lib/content/loader";

export const runtime = "nodejs";

/**
 * Index des contenus (chapitres et exercices, sans énoncés ni corrigés),
 * servi à part plutôt que dans chaque page. L'adresse contient l'empreinte
 * du contenu : le navigateur peut la garder un an. Une ancienne empreinte
 * (page restée en cache) reçoit l'index actuel, sans mise en cache.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ version: string }> },
) {
  const { version } = await params;
  const index = getContentIndexPublie();
  return new Response(index.json, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control":
        version === index.version ? "public, max-age=31536000, immutable" : "no-store",
    },
  });
}
