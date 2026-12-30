#!/usr/bin/env node
/**
 * Lance le serveur Kayjang ET un lien Cloudflare public vers lui, pour tester
 * sur smartphone (HTTPS : installation de l'app, connexion Google…).
 *
 *   node scripts/dev-mobile.mjs            → next dev sur le port 3000
 *   node scripts/dev-mobile.mjs --prod     → next start (après `next build`)
 *   PORT=3102 node scripts/dev-mobile.mjs  → autre port
 *
 * Le lien change à chaque lancement : il est affiché en gros dans la console
 * et écrit dans `.lien-mobile.txt` (ignoré par git). Sans cloudflared
 * installé, le serveur démarre quand même, sans lien.
 */
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PORT = process.env.PORT || "3000";
const PROD = process.argv.includes("--prod");
const RACINE = path.resolve(import.meta.dirname, "..");
const FICHIER_LIEN = path.join(RACINE, ".lien-mobile.txt");

function trouverCloudflared() {
  const candidats = [
    "cloudflared",
    "C:\\Program Files (x86)\\cloudflared\\cloudflared.exe",
    "C:\\Program Files\\cloudflared\\cloudflared.exe",
  ];
  for (const candidat of candidats) {
    const essai = spawnSync(candidat, ["--version"], { stdio: "ignore", windowsHide: true });
    if (essai.status === 0) return candidat;
  }
  return null;
}

const enfants = [];
function arreterTout(code = 0) {
  for (const enfant of enfants) {
    if (enfant.exitCode !== null) continue;
    if (process.platform === "win32") {
      spawnSync("taskkill", ["/PID", String(enfant.pid), "/T", "/F"], { stdio: "ignore" });
    } else {
      enfant.kill("SIGTERM");
    }
  }
  fs.rmSync(FICHIER_LIEN, { force: true });
  process.exit(code);
}
process.on("SIGINT", () => arreterTout(0));
process.on("SIGTERM", () => arreterTout(0));

// 1. Le serveur Next.js
const serveur = spawn("npx", ["next", PROD ? "start" : "dev", "-p", PORT], {
  cwd: RACINE,
  stdio: "inherit",
  shell: process.platform === "win32",
});
enfants.push(serveur);
serveur.on("exit", (code) => arreterTout(code ?? 0));

// 2. Le tunnel Cloudflare, en parallèle
const cloudflared = trouverCloudflared();
if (!cloudflared) {
  console.warn("\n[mobile] cloudflared introuvable : pas de lien public (winget install Cloudflare.cloudflared).\n");
} else {
  const tunnel = spawn(cloudflared, ["tunnel", "--no-autoupdate", "--url", `http://localhost:${PORT}`], {
    cwd: RACINE,
    windowsHide: true,
  });
  enfants.push(tunnel);
  let annonce = false;
  const lire = (morceau) => {
    const lien = String(morceau).match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/)?.[0];
    if (!lien || annonce) return;
    annonce = true;
    fs.writeFileSync(FICHIER_LIEN, `${lien}\n`, "utf8");
    const ligne = "═".repeat(lien.length + 4);
    console.log(`\n╔${ligne}╗\n║  LIEN SMARTPHONE${" ".repeat(lien.length - 13)}║\n║  ${lien}  ║\n╚${ligne}╝`);
    console.log("[mobile] Le lien peut mettre ~1 min à répondre (propagation DNS).\n");
  };
  tunnel.stdout.on("data", lire);
  tunnel.stderr.on("data", lire);
  tunnel.on("exit", (code) => {
    if (code) console.warn(`[mobile] le tunnel Cloudflare s'est arrêté (code ${code}).`);
  });
}
