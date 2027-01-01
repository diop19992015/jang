"use client";

import { fr } from "@/lib/i18n/fr";

/**
 * Panne de toute l'application. Ce fichier remplace la mise en page générale :
 * ni les styles ni les polices du site n'y sont chargés.
 */
export default function PanneGenerale({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="fr">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "1.5rem",
          boxSizing: "border-box",
          background: "#fbfaf5",
          color: "#1c2033",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
        }}
      >
        <title>{`${fr.commun.panne} · Kayjang`}</title>
        <main style={{ maxWidth: "26rem" }}>
          <h1 style={{ fontSize: "1.7rem", lineHeight: 1.2 }}>{fr.commun.panne}</h1>
          <p style={{ lineHeight: 1.6 }}>{fr.commun.panneTexte}</p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              marginTop: "1rem",
              padding: "0.85rem 1.5rem",
              border: 0,
              borderRadius: 999,
              background: "#5b49d6",
              color: "#fff",
              font: "inherit",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {fr.actions.reessayer}
          </button>
        </main>
      </body>
    </html>
  );
}
