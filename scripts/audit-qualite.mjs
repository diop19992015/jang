#!/usr/bin/env node
/**
 * Audit de qualité du rendu de tous les contenus, avec la chaîne de l'application
 * (remark-gfm + remark-math + rehype-katex, blocs `:::`).
 *
 * Usage : node scripts/audit-qualite.mjs [--json fichier]
 *
 * Contrôles :
 *  - formules KaTeX qui ne compilent pas ;
 *  - marqueurs Markdown restés visibles après rendu (`**`, `__`, `|---`, `:::`, `$`) ;
 *  - blocs `:::` non fermés ou de type inconnu ;
 *  - lignes de tableau dont le nombre de colonnes diffère de l'en-tête ;
 *  - exercices sans « ## Énoncé » ou « ## Solution » ;
 *  - badge « Session » (annee) sur un exercice hors Annales ;
 *  - frontmatter de cours.md / resume.md différent de chapitre.md (series, ordre, titre) ;
 *  - quiz : position de la bonne réponse (biais), options en double.
 *
 * Le script ne modifie aucun contenu.
 */
import fs from "node:fs";
import path from "node:path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import { toText } from "hast-util-to-text";
import { visit } from "unist-util-visit";

const ROOT = path.join(process.cwd(), "src", "content");
const DIRECTIVES = new Set(["demo", "methode", "erreur", "exemple", "remarque", "formule", "definition", "piege"]);
const jsonOut = process.argv.includes("--json") ? process.argv[process.argv.indexOf("--json") + 1] : null;

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath)
  .use(remarkRehype)
  .use(rehypeKatex, { strict: false, trust: false, throwOnError: false });

const issues = [];
const add = (file, kind, detail) => issues.push({ file: path.relative(ROOT, file).replace(/\\/g, "/"), kind, detail });

function body(raw) {
  return raw.replace(/\r\n/g, "\n").replace(/^---\n[\s\S]*?\n---\n?/, "");
}
function fm(raw) {
  const m = raw.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---/);
  const out = {};
  if (!m) return out;
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([a-zA-Z_]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].replace(/^["']|["']$/g, "").trim();
  }
  return out;
}

/** Découpe comme l'application : blocs `:::nom Titre` … `:::`. */
function segments(file, md) {
  const lines = md.split("\n");
  const out = [];
  let buf = [];
  let dir = null;
  let fence = false;
  lines.forEach((line, i) => {
    if (/^\s*```/.test(line)) fence = !fence;
    if (dir) {
      if (/^:::\s*$/.test(line.trim())) {
        out.push({ text: dir.title + "\n\n" + dir.lines.join("\n"), line: dir.line });
        dir = null;
      } else dir.lines.push(line);
      return;
    }
    const open = !fence && line.trim().match(/^:::\s*([a-zA-Z-]+)\s*(.*)$/);
    if (open) {
      if (!DIRECTIVES.has(open[1].toLowerCase())) add(file, "bloc-inconnu", `l.${i + 1} :::${open[1]}`);
      out.push({ text: buf.join("\n"), line: 1 });
      buf = [];
      dir = { title: open[2], lines: [], line: i + 1 };
      return;
    }
    if (!fence && /^:::\s*$/.test(line.trim())) add(file, "bloc-fermeture-orpheline", `l.${i + 1}`);
    buf.push(line);
  });
  if (dir) add(file, "bloc-non-ferme", `l.${dir.line} « ${dir.title} »`);
  out.push({ text: buf.join("\n"), line: 1 });
  return out;
}

function checkTables(file, md) {
  const lines = md.split("\n");
  for (let i = 0; i < lines.length - 1; i++) {
    if (/^\s*\|.*\|\s*$/.test(lines[i]) && /^\s*\|\s*:?-{3,}/.test(lines[i + 1])) {
      const cols = (s) => s.replace(/\\\|/g, "").trim().replace(/^\||\|$/g, "").split("|").length;
      const n = cols(lines[i]);
      for (let j = i + 2; j < lines.length && /^\s*\|/.test(lines[j]); j++) {
        // Comme GFM : une barre verticale, même dans une formule ($|x|$), coupe la cellule.
        const row = lines[j];
        if (cols(row) !== n) add(file, "tableau-colonnes", `l.${j + 1} : ${cols(row)} colonnes au lieu de ${n}`);
      }
    }
  }
}

function render(file, md) {
  for (const seg of segments(file, md)) {
    if (!seg.text.trim()) continue;
    let tree;
    try {
      tree = processor.runSync(processor.parse(seg.text));
    } catch (e) {
      add(file, "rendu-echec", String(e.message).slice(0, 120));
      continue;
    }
    visit(tree, "element", (node) => {
      const cls = node.properties?.className;
      if (Array.isArray(cls) && cls.includes("katex-error")) {
        add(file, "katex", (node.properties.title || toText(node)).toString().slice(0, 140));
      }
    });
    // Texte visible hors formules.
    visit(tree, "element", (node, idx, parent) => {
      const cls = node.properties?.className;
      if (Array.isArray(cls) && (cls.includes("katex") || cls.includes("katex-display"))) {
        if (parent && typeof idx === "number") parent.children[idx] = { type: "text", value: " " };
        return "skip";
      }
      if (node.tagName === "code" || node.tagName === "pre") {
        if (parent && typeof idx === "number") parent.children[idx] = { type: "text", value: " " };
        return "skip";
      }
    });
    const text = toText(tree);
    const show = (re, kind) => {
      const m = text.match(re);
      if (m) {
        const at = text.indexOf(m[0]);
        add(file, kind, text.slice(Math.max(0, at - 50), at + 50).replace(/\s+/g, " "));
      }
    };
    show(/\*\*/, "gras-visible");
    show(/\|\s*-{3,}/, "tableau-visible");
    show(/(^|\n):::/, "bloc-visible");
    // Un « $ » visible suivi d'une commande ou d'une lettre : formule mal fermée
    // (un dollar de devise, « 1 700 $ », est normal).
    show(/\$(?=\\[a-zA-Z]|[A-Za-z]_|[A-Za-z]\s*=)/, "formule-non-fermee");
  }
}

let chapitres = 0;
const positions = { total: [0, 0, 0, 0, 0, 0], byFile: [] };
for (const niveau of fs.readdirSync(ROOT)) {
  const nd = path.join(ROOT, niveau);
  if (!fs.statSync(nd).isDirectory()) continue;
  for (const matiere of fs.readdirSync(nd)) {
    const md = path.join(nd, matiere);
    if (!fs.statSync(md).isDirectory()) continue;
    for (const slug of fs.readdirSync(md)) {
      const dir = path.join(md, slug);
      const chap = path.join(dir, "chapitre.md");
      if (!fs.existsSync(chap)) continue;
      chapitres++;
      const chapFm = fm(fs.readFileSync(chap, "utf8"));
      for (const name of ["cours.md", "resume.md", "formules.md", "quiz.md"]) {
        const f = path.join(dir, name);
        if (!fs.existsSync(f)) continue;
        const raw = fs.readFileSync(f, "utf8");
        const b = body(raw);
        if (name === "cours.md" || name === "resume.md") {
          const own = fm(raw);
          for (const k of ["series", "ordre", "titre"]) {
            if (own[k] !== undefined && chapFm[k] !== undefined && own[k] !== chapFm[k]) {
              add(f, "frontmatter-divergent", `${k} : « ${own[k]} » ≠ chapitre « ${chapFm[k]} »`);
            }
          }
        }
        checkTables(f, b);
        if (name === "quiz.md") {
          const blocks = b.split(/^##\s+Question\s*$/gim).slice(1);
          const pos = [];
          blocks.forEach((blk, qi) => {
            const opts = [...blk.matchAll(/^\s*-\s*\[( |x|X)\]\s+(.+)$/gm)];
            const k = opts.findIndex((o) => o[1].toLowerCase() === "x");
            if (k >= 0) {
              positions.total[k]++;
              pos.push(k);
            }
            const seen = new Set();
            for (const o of opts) {
              const t = o[2].trim().toLowerCase();
              if (seen.has(o[2].trim())) add(f, "quiz-option-double", `question ${qi + 1} : « ${o[2].slice(0, 60)} »`);
              seen.add(o[2].trim());
            }
            render(f, blk.replace(/^\s*-\s*\[( |x|X)\]\s+/gm, "- "));
          });
          if (pos.length >= 4 && new Set(pos).size === 1) add(f, "quiz-biais", `bonne réponse toujours en position ${pos[0] + 1}`);
        } else {
          render(f, b);
        }
      }
      const exDir = path.join(dir, "exercices");
      if (fs.existsSync(exDir)) {
        for (const e of fs.readdirSync(exDir).filter((x) => x.endsWith(".md"))) {
          const f = path.join(exDir, e);
          const raw = fs.readFileSync(f, "utf8");
          const b = body(raw);
          const efm = fm(raw);
          if (!/^##\s+Énoncé/m.test(b)) add(f, "exercice-sans-enonce", "");
          if (!/^##\s+Solution/m.test(b)) add(f, "exercice-sans-solution", "");
          if (efm.annee && matiere !== "annales") add(f, "badge-session-hors-annales", `annee: ${efm.annee}`);
          checkTables(f, b);
          render(f, b);
        }
      }
    }
  }
}

const byKind = {};
for (const i of issues) byKind[i.kind] = (byKind[i.kind] || 0) + 1;
console.log(`Chapitres analysés : ${chapitres}`);
console.log(`Position de la bonne réponse dans les quiz : ${positions.total.map((n, i) => `${i + 1}→${n}`).join("  ")}`);
console.log("Problèmes par type :", byKind);
if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(issues, null, 1));
else for (const i of issues.filter((x) => x.kind !== "badge-session-hors-annales").slice(0, 80)) console.log(`- [${i.kind}] ${i.file} — ${i.detail}`);
