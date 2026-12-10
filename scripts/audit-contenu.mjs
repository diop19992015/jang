#!/usr/bin/env node
/**
 * Audit du contenu avant commercialisation.
 *
 * Usage : npm run content:audit            → rapport dans la console
 *         npm run content:audit -- --md    → écrit docs/audit-contenu.md
 *
 * Contrôles :
 *  1. Chevauchements réels : deux chapitres du MÊME niveau, de la même
 *     matière, visibles par une même série, aux titres proches. (Des titres
 *     identiques pour des séries différentes sont voulus : S1/S3 ≠ S2/S4/S5.)
 *  2. Texte quasi identique entre chapitres (Jaccard sur des 6-grammes de mots).
 *  3. Coquilles connues et tournures fautives fréquentes.
 *  4. Textes « attribués » (« Après … », « D'après … ») dans les exercices :
 *     à vérifier, un élève peut citer un texte inventé comme authentique.
 *  5. Sources déclarées (`source:`) : répartition par domaine.
 *
 * Le script ne modifie aucun contenu.
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const ROOT = path.join(process.cwd(), "src", "content");
const OUT = path.join(process.cwd(), "docs", "audit-contenu.md");
const WRITE_MD = process.argv.includes("--md");

const STOP = new Set(
  "le la les l un une des de du d et ou a au aux en dans sur pour par avec sans the of and".split(" "),
);

function readIf(file) {
  try {
    return fs.readFileSync(file, "utf8");
  } catch {
    return "";
  }
}

function frontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const out = {};
  if (!match) return out;
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z_]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].replace(/^["']|["']$/g, "");
  }
  return out;
}

function normalize(text) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function titleTokens(title) {
  return new Set(
    normalize(title)
      .split(" ")
      .filter((word) => word.length > 2 && !STOP.has(word))
      .map((word) => word.replace(/s$/, "")),
  );
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const item of a) if (b.has(item)) inter += 1;
  return inter / (a.size + b.size - inter);
}

function shingles(text, size = 6) {
  const words = normalize(text.replace(/^---[\s\S]*?---/, "")).split(" ").filter(Boolean);
  const out = new Set();
  for (let index = 0; index + size <= words.length; index += 1) {
    out.add(words.slice(index, index + size).join(" "));
  }
  return out;
}

// ---------------------------------------------------------------------------
// Chargement
// ---------------------------------------------------------------------------

const chapitres = [];
for (const niveau of fs.readdirSync(ROOT)) {
  const niveauDir = path.join(ROOT, niveau);
  if (!fs.statSync(niveauDir).isDirectory()) continue;
  for (const matiere of fs.readdirSync(niveauDir)) {
    const matiereDir = path.join(niveauDir, matiere);
    if (!fs.statSync(matiereDir).isDirectory()) continue;
    for (const slug of fs.readdirSync(matiereDir)) {
      const dir = path.join(matiereDir, slug);
      const meta = frontmatter(readIf(path.join(dir, "chapitre.md")));
      if (!meta.titre) continue;
      const exercicesDir = path.join(dir, "exercices");
      const exercices = fs.existsSync(exercicesDir)
        ? fs.readdirSync(exercicesDir).map((file) => ({
            file: path.join(exercicesDir, file),
            texte: readIf(path.join(exercicesDir, file)),
          }))
        : [];
      chapitres.push({
        id: `${niveau}/${matiere}/${slug}`,
        niveau,
        matiere,
        slug,
        titre: meta.titre,
        series: (meta.series ?? "")
          .split(",")
          .map((serie) => serie.trim())
          .filter(Boolean),
        source: meta.source ?? "",
        cours: readIf(path.join(dir, "cours.md")),
        fichiers: ["resume.md", "cours.md", "formules.md", "quiz.md"].map((file) => ({
          file: path.join(dir, file),
          texte: readIf(path.join(dir, file)),
        })),
        exercices,
      });
    }
  }
}

// ---------------------------------------------------------------------------
// 1 & 2. Chevauchements et quasi-doublons
// ---------------------------------------------------------------------------

const chevauchements = [];
const quasiDoublons = [];
const groupes = new Map();
for (const chapitre of chapitres) {
  const key = `${chapitre.niveau}/${chapitre.matiere}`;
  if (!groupes.has(key)) groupes.set(key, []);
  groupes.get(key).push(chapitre);
}

for (const [cle, groupe] of groupes) {
  // Annales : une session par an, des titres proches sont normaux.
  if (cle.endsWith("/annales")) continue;
  const tokens = groupe.map((chapitre) => titleTokens(chapitre.titre));
  const textes = groupe.map((chapitre) => shingles(chapitre.cours));
  for (let i = 0; i < groupe.length; i += 1) {
    for (let j = i + 1; j < groupe.length; j += 1) {
      const a = groupe[i];
      const b = groupe[j];
      const seriesCommunes =
        a.series.length === 0 || b.series.length === 0
          ? ["toutes"]
          : a.series.filter((serie) => b.series.includes(serie));
      if (seriesCommunes.length === 0) continue;

      const titre = jaccard(tokens[i], tokens[j]);
      const contenu = jaccard(textes[i], textes[j]);
      const inclus =
        [...tokens[i]].every((token) => tokens[j].has(token)) ||
        [...tokens[j]].every((token) => tokens[i].has(token));
      if (titre >= 0.5 || (inclus && Math.min(tokens[i].size, tokens[j].size) > 0)) {
        chevauchements.push({ a, b, seriesCommunes, titre, contenu });
      }
      if (contenu >= 0.25) quasiDoublons.push({ a, b, contenu });
    }
  }
}

// ---------------------------------------------------------------------------
// 3. Coquilles connues
// ---------------------------------------------------------------------------

const COQUILLES = [
  { motif: /\best\s+hérédite\b/gi, conseil: "« est héréditaire »" },
  { motif: /\bhérédite\b(?!\s*:)/gi, conseil: "« hérédité » (nom) ou « héréditaire » (adjectif)" },
  { motif: /\bquelque soit\b/gi, conseil: "« quel que soit »" },
  { motif: /\bmalgré que\b/gi, conseil: "« bien que »" },
  { motif: /\bau jour d'aujourd'hui\b/gi, conseil: "« aujourd'hui »" },
  { motif: /\bpallier à\b/gi, conseil: "« pallier » (transitif direct)" },
  { motif: /\bsi il\b/gi, conseil: "« s'il »" },
  { motif: /\bparmis\b/gi, conseil: "« parmi »" },
  { motif: /\bdévelopp?ement limité\b/gi, conseil: "vérifier le programme (hors programme au BAC sénégalais ?)", info: true },
  { motif: /\bsoit disant\b/gi, conseil: "« soi-disant »" },
  { motif: /\bles?\s+différentes?\s+différent/gi, conseil: "répétition" },
  {
    // Même mot, même casse, deux fois de suite (« le le », « de de »…).
    // Hors anglais (« had had », « that that » sont corrects) et noms propres redoublés.
    motif: /(?<![\p{L}])([a-zàâçéèêëîïôûùüÿœ]{2,})\s+\1(?![\p{L}])/gu,
    conseil: "mot répété",
    filtre: (m, chapitre) => {
      if (chapitre.matiere === "anglais") return false;
      if (/^(nous|vous|maji|mau|tam|bora|en)$/i.test(m[1])) return false;
      const suite = m.input.slice(m.index + m[0].length, m.index + m[0].length + 8);
      const avant = m.input.slice(Math.max(0, m.index - 6), m.index);
      if (m[1] === "de" && suite.startsWith(" Gaulle")) return false; // « de de Gaulle »
      if (/^-même/.test(suite)) return false; // « toi toi-même », « elle elle-même »
      if (m[1] === "est" && /(nord|sud|-)$/i.test(avant.trimEnd())) return false; // « le sud-est est »
      return true;
    },
  },
  { motif: /\$\$[^$]*$/gm, conseil: "formule LaTeX non fermée", ligne: true },
];

const coquilles = [];
for (const chapitre of chapitres) {
  for (const { file, texte } of [...chapitre.fichiers, ...chapitre.exercices]) {
    if (!texte) continue;
    const lignes = texte.split(/\r?\n/);
    lignes.forEach((ligne, index) => {
      if (/^\s*(\$\$|```)/.test(ligne)) return;
      for (const regle of COQUILLES) {
        if (regle.ligne) continue;
        regle.motif.lastIndex = 0;
        let match;
        while ((match = regle.motif.exec(ligne))) {
          if (regle.filtre && !regle.filtre(match, chapitre)) continue;
          coquilles.push({
            file: path.relative(process.cwd(), file),
            ligne: index + 1,
            extrait: match[0],
            conseil: regle.conseil,
          });
        }
      }
    });
    // Formules $$ … $$ : nombre de délimiteurs pair.
    // « \$ » est un dollar littéral, pas un délimiteur.
    const delimiteurs = (texte.replace(/\\\$/g, "").match(/\$\$/g) ?? []).length;
    if (delimiteurs % 2 === 1) {
      coquilles.push({
        file: path.relative(process.cwd(), file),
        ligne: 0,
        extrait: "$$",
        conseil: "nombre impair de délimiteurs $$ (formule non fermée)",
      });
    }
  }
}

// ---------------------------------------------------------------------------
// 4. Textes attribués
// ---------------------------------------------------------------------------

const attributions = [];
for (const chapitre of chapitres) {
  for (const { file, texte } of chapitre.exercices) {
    const match = texte.match(/^\s*\((?:D'après|Après|Extrait de|Source\s*:)\s*([^)]{3,160})\)\s*$/im);
    // Déjà signalé comme texte réécrit pour l'exercice : rien à vérifier.
    if (match && /réécrit|entraînement/i.test(match[1])) continue;
    if (match) {
      attributions.push({ file: path.relative(process.cwd(), file), attribution: match[1].trim() });
    }
  }
}

// ---------------------------------------------------------------------------
// 5. Sources
// ---------------------------------------------------------------------------

const sources = new Map();
for (const chapitre of chapitres) {
  const domaine = chapitre.source.match(/^https?:\/\/([^/]+)/)?.[1] ?? "(aucune)";
  const type = chapitre.matiere === "annales" ? "annales" : "cours";
  const key = `${domaine} · ${type}`;
  sources.set(key, (sources.get(key) ?? 0) + 1);
}

// ---------------------------------------------------------------------------
// Rapport
// ---------------------------------------------------------------------------

const pct = (value) => `${Math.round(value * 100)} %`;
const lignes = [];
lignes.push("# Audit du contenu");
lignes.push("");
lignes.push(`*Généré par \`npm run content:audit -- --md\` le ${new Date().toISOString().slice(0, 10)}.*`);
lignes.push("");
lignes.push(
  `${chapitres.length} chapitres, ${chapitres.reduce((total, chapitre) => total + chapitre.exercices.length, 0)} exercices analysés.`,
);
lignes.push("");
lignes.push("## 1. Chevauchements pour une même série");
lignes.push("");
lignes.push(
  "Titres proches visibles par la même série (les titres répétés entre séries différentes sont voulus et ne sont pas listés). " +
    "Similarité du texte du cours entre parenthèses : au-dessus de ~25 %, il y a probablement du contenu en double à fusionner.",
);
lignes.push("");
if (chevauchements.length === 0) lignes.push("Aucun.");
for (const item of chevauchements.sort((x, y) => y.contenu - x.contenu)) {
  lignes.push(
    `- \`${item.a.id}\` ↔ \`${item.b.slug}\` — séries communes : ${item.seriesCommunes.join(", ")} — titres ${pct(item.titre)}, texte ${pct(item.contenu)}`,
  );
}
lignes.push("");
lignes.push("## 2. Textes de cours quasi identiques");
lignes.push("");
if (quasiDoublons.length === 0) lignes.push("Aucun (seuil : 25 % de 6-grammes communs).");
for (const item of quasiDoublons.sort((x, y) => y.contenu - x.contenu)) {
  lignes.push(`- \`${item.a.id}\` ↔ \`${item.b.id}\` — ${pct(item.contenu)}`);
}
lignes.push("");
lignes.push(`## 3. Coquilles et tournures à vérifier (${coquilles.length})`);
lignes.push("");
if (coquilles.length === 0) lignes.push("Aucune détectée par les règles connues.");
for (const item of coquilles.slice(0, 300)) {
  lignes.push(
    `- \`${item.file}${item.ligne ? `:${item.ligne}` : ""}\` — « ${item.extrait} » → ${item.conseil}`,
  );
}
if (coquilles.length > 300) lignes.push(`- … et ${coquilles.length - 300} autres.`);
lignes.push("");
lignes.push(`## 4. Textes attribués dans les exercices (${attributions.length})`);
lignes.push("");
lignes.push(
  "Vérifier que chaque texte est bien l'extrait authentique cité. Un texte rédigé pour l'entraînement doit le dire " +
    "(« texte d'entraînement inspiré de … ») pour qu'un élève ne le cite pas comme une vraie citation.",
);
lignes.push("");
for (const item of attributions) lignes.push(`- \`${item.file}\` — ${item.attribution}`);
lignes.push("");
lignes.push("## 5. Sources déclarées");
lignes.push("");
lignes.push("| Domaine · type | Chapitres |");
lignes.push("|---|---|");
for (const [key, count] of [...sources.entries()].sort((x, y) => y[1] - x[1])) {
  lignes.push(`| ${key} | ${count} |`);
}
lignes.push("");
lignes.push(
  "Pour les chapitres de **cours**, la source désigne le référentiel du programme (titres, ordre, objectifs). " +
    "Pour les **annales**, elle désigne la page du sujet et du corrigé : vérifier que chaque corrigé est une rédaction propre " +
    "avant de le vendre (les sujets officiels d'examen sont en principe réutilisables ; les corrigés d'un tiers ne le sont pas).",
);
lignes.push("");

const rapport = lignes.join("\n");
if (WRITE_MD) {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, rapport, "utf8");
  console.log(`Rapport écrit dans ${path.relative(process.cwd(), OUT)}`);
}
console.log(
  `Chevauchements : ${chevauchements.length} · quasi-doublons : ${quasiDoublons.length} · ` +
    `coquilles : ${coquilles.length} · textes attribués : ${attributions.length}`,
);
if (!WRITE_MD) console.log("Ajoutez --md pour écrire le rapport détaillé.");
