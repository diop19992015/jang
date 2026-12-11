/**
 * Mise en forme des réponses de l'assistant avant affichage.
 *
 * Gemini n'écrit pas toujours le Markdown comme remark l'attend : formules
 * entre \( … \) ou \[ … \], formule seule collée à ses $$ sur une même ligne,
 * gras fermé juste avant une lettre (« **À retenir :**le… »). Sans retouche,
 * l'élève voit les symboles au lieu de la mise en forme. Ces fonctions ne
 * servent qu'aux réponses de l'IA : les cours sont rédigés pour remark.
 */

/** Blocs et segments de code : jamais retouchés. */
const CODE = /(```[\s\S]*?```|`[^`\n]*`)/g;

/** Applique `transform` hors du code (les captures de `split` sont impaires). */
function horsCode(texte: string, transform: (morceau: string) => string): string {
  return texte
    .split(CODE)
    .map((morceau, index) => (index % 2 === 1 ? morceau : transform(morceau)))
    .join("");
}

const MARQUE_LISTE = /^(\s*)([-*+]|\d{1,3}[.)])(\s+)/;

/** Retrait du contenu de la ligne : celui d'un élément de liste, sinon ses espaces. */
function retrait(ligne: string): string {
  const liste = MARQUE_LISTE.exec(ligne);
  if (liste) return " ".repeat(liste[0].length);
  return (/^[ \t]*/.exec(ligne)?.[0] ?? "").replace(/\t/g, "    ");
}

/**
 * Une formule `$$…$$` qui termine sa ligne devient un bloc centré : `$$` seul
 * sur sa ligne, la formule, puis `$$`. Écrite sur une seule ligne, remark la
 * lirait comme une formule dans la phrase (et plusieurs lignes de calcul se
 * colleraient bout à bout). Dans une liste, le bloc garde le retrait de
 * l'élément pour y rester.
 */
function formulesSeules(texte: string): string {
  const formule = /\$\$([\s\S]+?)\$\$/g;
  let sortie = "";
  let position = 0;

  for (let trouve = formule.exec(texte); trouve; trouve = formule.exec(texte)) {
    const debut = trouve.index;
    const fin = debut + trouve[0].length;
    const debutLigne = texte.lastIndexOf("\n", debut - 1) + 1;
    const finLigneBrute = texte.indexOf("\n", fin);
    const finLigne = finLigneBrute === -1 ? texte.length : finLigneBrute;

    // Du texte suit la formule sur la même ligne : elle reste dans la phrase.
    if (debutLigne < position || !/^\s*[.,;]?\s*$/.test(texte.slice(fin, finLigne))) continue;

    const avant = texte.slice(debutLigne, debut);
    const marge = retrait(avant);
    const corps = trouve[1]
      .trim()
      .split("\n")
      .map((ligne) => marge + ligne.trim())
      .join("\n");
    const bloc = `${marge}$$\n${corps}\n${marge}$$`;
    const prefixe = avant.trimEnd();

    sortie += texte.slice(position, debutLigne);
    if (!prefixe.trim()) {
      sortie += `\n${bloc}`;
    } else if (MARQUE_LISTE.test(`${prefixe} `) && !`${prefixe} `.replace(MARQUE_LISTE, "").trim()) {
      // « - $$…$$ » : le bloc ouvre l'élément de liste lui-même.
      sortie += `${prefixe} $$\n${corps}\n${marge}$$`;
    } else {
      sortie += `${prefixe}\n\n${bloc}`;
    }
    position = finLigne;
    formule.lastIndex = finLigne;
  }

  return fusionnerCalculs(sortie + texte.slice(position));
}

/** Deux blocs `$$` qui se suivent, séparés seulement par des lignes vides. */
const DEUX_BLOCS =
  /^([ \t]*)\$\$\n((?:(?!\$\$)[\s\S])*?)\n\1\$\$[ \t]*\n(?:[ \t]*\n)*\1\$\$\n((?:(?!\$\$)[\s\S])*?)\n\1\$\$/m;

/**
 * Les lignes d'un même calcul (« A = C + I », « A = 500 000 + 22 500 »…)
 * forment un seul bloc, une ligne sous l'autre, au lieu d'un cadre chacune.
 */
function fusionnerCalculs(texte: string): string {
  let avant: string;
  let resultat = texte;
  do {
    avant = resultat;
    resultat = resultat.replace(
      DEUX_BLOCS,
      (_, marge: string, premier: string, second: string) =>
        `${marge}$$\n${premier} \\\\[0.4em]\n${second}\n${marge}$$`,
    );
  } while (resultat !== avant);
  return resultat;
}

/**
 * `**Note :**suite` : remark ne ferme pas un gras qui finit par une
 * ponctuation collée à une lettre ; une espace suffit. Les `**` d'une ligne
 * sont associés deux à deux, dans l'ordre, comme le fait remark.
 */
function grasColle(texte: string): string {
  return texte
    .split("\n")
    .map((ligne) => {
      const morceaux = ligne.split("**");
      // Moins de deux `**`, ou un `**` sans partenaire : on ne touche à rien.
      if (morceaux.length < 3 || morceaux.length % 2 === 0) return ligne;
      for (let index = 1; index < morceaux.length - 1; index += 2) {
        if (/[\p{P}\p{S}]$/u.test(morceaux[index]) && /^[\p{L}\p{N}]/u.test(morceaux[index + 1])) {
          morceaux[index + 1] = ` ${morceaux[index + 1]}`;
        }
      }
      return morceaux.join("**");
    })
    .join("\n");
}

export function normaliserReponseIA(texte: string): string {
  return horsCode(texte, (morceau) => {
    let resultat = morceau
      // \[ … \] et \( … \) : délimiteurs que remark-math ne connaît pas.
      .replace(/(?<!\\)\\\[([\s\S]+?)(?<!\\)\\\]/g, (_, formule: string) => `$$${formule.trim()}$$`)
      .replace(/(?<!\\)\\\(([\s\S]+?)(?<!\\)\\\)/g, (_, formule: string) => `$${formule.trim()}$`)
      // « texte\n--- » ferait du texte un grand titre : on sépare le trait.
      .replace(/([^\n])\n([ \t]*[-*_]{3,}[ \t]*)(?=\n|$)/g, "$1\n\n$2");
    resultat = formulesSeules(resultat);
    return grasColle(resultat);
  });
}

/** Début du dernier bloc encore ouvert (code, formule `$$`, `\[`), sinon null. */
function debutBlocOuvert(texte: string): number | null {
  const barrieres = [...texte.matchAll(/```/g)];
  if (barrieres.length % 2 === 1) return barrieres.at(-1)?.index ?? null;

  // Le code est masqué sans changer les positions.
  const sansCode = texte.replace(CODE, (code) => " ".repeat(code.length));
  const doubles = [...sansCode.matchAll(/\$\$/g)];
  if (doubles.length % 2 === 1) return doubles.at(-1)?.index ?? null;

  const ouvrants = [...sansCode.matchAll(/(?<!\\)\\\[/g)];
  const fermants = [...sansCode.matchAll(/(?<!\\)\\\]/g)];
  if (ouvrants.length > fermants.length) return ouvrants.at(-1)?.index ?? null;
  return null;
}

/**
 * Ligne en cours d'écriture, montrée en texte simple : sans les symboles de
 * mise en forme et arrêtée avant une formule pas encore terminée.
 */
function texteProvisoire(ligne: string): string {
  if (/^\s*\|/.test(ligne) || /^\s*([-*_])\1{2,}\s*$/.test(ligne)) return "";
  const formule = ligne.search(/\$|\\\(|\\\[/);
  const texte = formule >= 0 ? ligne.slice(0, formule) : ligne;
  return texte
    .replace(/^\s*#{1,6}\s+/, "")
    .replace(/^\s*>\s?/, "")
    .replace(/^\s*[-*+]\s+/, "• ")
    .replace(/\*+|__|`/g, "");
}

/**
 * Pendant le flux : `stable` contient les lignes terminées, rendues en
 * Markdown ; `enCours` est la ligne en train d'arriver, en texte simple.
 * Une formule ou un bloc de code pas encore fermé attend sa fin : une
 * formule à moitié reçue n'est jamais affichée.
 */
export function decouperFlux(texte: string): { stable: string; enCours: string } {
  const finLigne = texte.lastIndexOf("\n");
  let stable = finLigne >= 0 ? texte.slice(0, finLigne) : "";
  let enCours = texte.slice(finLigne + 1);

  const coupe = debutBlocOuvert(stable);
  if (coupe !== null) {
    stable = stable.slice(0, coupe);
    enCours = "";
  }

  return { stable: stable.trimEnd(), enCours: texteProvisoire(enCours) };
}
