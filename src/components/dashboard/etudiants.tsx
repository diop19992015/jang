import type { SVGProps } from "react";

/**
 * Dessins d'élèves du tableau de bord.
 *
 * Trois saynètes à l'encre, dans l'esprit des carnets de notes : traits
 * épais, aplats francs, garçons et filles mélangés. Les vêtements reprennent
 * la palette Kayjang (violet, jaune, corail, menthe) pour s'harmonier avec les
 * fiches colorées et le reste de l'application. Les couleurs sont fixes
 * (indépendantes du thème) pour rester lisibles sur les fiches colorées.
 * Purement décoratives : `aria-hidden` et non focusables.
 */

const ENCRE = "#241f19";
const ENCRE_DOUCE = "#4a3a2f";
const PEAU = "#b97a56";
const PEAU_FONCEE = "#8a5534";
const PEAU_FONCEE_OMBRE = "#a86c48";
const CHEVEU = "#211a16";
/* Palette Kayjang — même famille que les variables --ia-* de globals.css. */
const VIOLET = "#7c6cf0";
const VIOLET_OMBRE = "#6657d6";
const VIOLET_PANTALON = "#5b4bd6";
const VIOLET_PANTALON_FONCE = "#4a3cc4";
const JAUNE = "#ffd84d";
const CORAIL = "#ff6f5e";
const MENTHE = "#7fe3c3";
const MENTHE_PANTALON = "#2b8f74";
const PAPIER = "#fff9ea";

type Props = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: Props) {
  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Élève assise, ordinateur sur les genoux. */
export function FilleOrdinateur(props: Props) {
  return (
    <Base {...props}>
      <ellipse cx="130" cy="240" rx="60" ry="7" fill={ENCRE} opacity="0.12" />

      {/* Jambes croisées */}
      <path
        d="M82 192c-12 12-8 26 10 32 12 4 26 4 38 4s26 0 38-4c18-6 22-20 10-32-14-10-82-10-96 0Z"
        fill={MENTHE_PANTALON}
        stroke={ENCRE}
        strokeWidth="5"
      />
      <path
        d="M104 196c8 12 17 20 26 24 9-4 18-12 26-24"
        stroke={ENCRE}
        strokeWidth="4"
        opacity="0.85"
      />
      <path
        d="M104 204c6 8 13 14 21 18M156 204c-6 8-13 14-21 18"
        stroke={ENCRE}
        strokeWidth="2.5"
        opacity="0.4"
      />
      <path d="M74 216c-9 1-12 8-6 12 5 4 16 3 22-1 4-3 3-9-3-11-4-1-9-1-13 0Z" fill={ENCRE} />
      <path d="M186 216c9 1 12 8 6 12-5 4-16 3-22-1-4-3-3-9 3-11 4-1 9-1 13 0Z" fill={ENCRE} />
      <path d="M78 222c5 2 11 2 16 0M166 222c5 2 11 2 16 0" stroke={PAPIER} strokeWidth="2" opacity="0.4" />

      {/* Cou */}
      <path d="M120 96h20v26h-20z" fill={PEAU} stroke={ENCRE} strokeWidth="5" />

      {/* Hoodie */}
      <path
        d="M101 116c-13 6-19 22-18 40l3 40c22 8 66 8 88 0l3-40c1-18-5-34-18-40-16-6-42-6-58 0Z"
        fill={VIOLET}
        stroke={ENCRE}
        strokeWidth="6"
      />
      <path
        d="M107 113c2-9 44-9 46 0 3 9-6 16-23 16s-26-7-23-16Z"
        fill={VIOLET_OMBRE}
        stroke={ENCRE}
        strokeWidth="5"
      />
      <path d="M108 166c14 7 30 7 44 0" stroke={ENCRE} strokeWidth="4" opacity="0.8" />
      <path d="M112 158c6 7 30 7 36 0" stroke={ENCRE} strokeWidth="3" opacity="0.4" />
      <path d="M121 128v18M139 128v18" stroke={ENCRE} strokeWidth="3.5" />
      <circle cx="121" cy="149" r="3" fill={JAUNE} stroke={ENCRE} strokeWidth="2" />
      <circle cx="139" cy="149" r="3" fill={JAUNE} stroke={ENCRE} strokeWidth="2" />

      {/* Bras */}
      <path
        d="M99 120c-14 12-16 30-6 44l13-6c-6-11-5-22 1-31Z"
        fill={VIOLET}
        stroke={ENCRE}
        strokeWidth="5"
      />
      <path
        d="M161 120c14 12 16 30 6 44l-13-6c6-11 5-22-1-31Z"
        fill={VIOLET}
        stroke={ENCRE}
        strokeWidth="5"
      />

      {/* Cheveux : deux chignons puis tête */}
      <circle cx="97" cy="45" r="15" fill={CHEVEU} stroke={ENCRE} strokeWidth="5" />
      <circle cx="163" cy="45" r="15" fill={CHEVEU} stroke={ENCRE} strokeWidth="5" />
      <path
        d="M90 42c2-4 6-7 11-8M156 42c2-4 6-7 11-8"
        stroke={ENCRE_DOUCE}
        strokeWidth="3"
      />
      <path d="M89 55c5 3 12 3 17 0M154 55c5 3 12 3 17 0" stroke={JAUNE} strokeWidth="4" />
      <circle cx="130" cy="68" r="33" fill={PEAU} stroke={ENCRE} strokeWidth="6" />
      <circle cx="96" cy="72" r="6" fill={PEAU} stroke={ENCRE} strokeWidth="4" />
      <circle cx="164" cy="72" r="6" fill={PEAU} stroke={ENCRE} strokeWidth="4" />
      <path
        d="M99 62c-1-25 13-38 31-38s32 13 31 38c-8-13-18-19-31-19s-23 6-31 19Z"
        fill={CHEVEU}
        stroke={ENCRE}
        strokeWidth="5"
      />
      <path
        d="M108 47c5-8 13-13 22-14M140 34c8 2 14 7 17 14"
        stroke={ENCRE_DOUCE}
        strokeWidth="3"
      />
      <circle cx="95" cy="85" r="4.5" stroke={JAUNE} strokeWidth="3" />
      <circle cx="165" cy="85" r="4.5" stroke={JAUNE} strokeWidth="3" />

      {/* Visage */}
      <circle cx="118" cy="70" r="2.8" fill={ENCRE} />
      <circle cx="142" cy="70" r="2.8" fill={ENCRE} />
      <path d="M112 62c4-3 9-3 13 0M135 62c4-3 9-3 13 0" stroke={ENCRE} strokeWidth="3" />
      <path d="M112 70l-4-2M148 70l4-2" stroke={ENCRE} strokeWidth="2.5" />
      <path d="M130 73c-1 2 0 4 3 4" stroke={ENCRE} strokeWidth="2.5" />
      <path d="M120 80c6 7 14 7 20 0" stroke={ENCRE} strokeWidth="3.5" />
      <path d="M124 84c4 3 8 3 12 0" stroke={PAPIER} strokeWidth="2" opacity="0.5" />
      <ellipse cx="109" cy="79" rx="6" ry="3.5" fill="#e08a6d" opacity="0.6" />
      <ellipse cx="151" cy="79" rx="6" ry="3.5" fill="#e08a6d" opacity="0.6" />

      {/* Ordinateur */}
      <path d="M101 132h58l6 40H95Z" fill="#24282e" stroke={ENCRE} strokeWidth="5" />
      <path d="M107 138h46l4 28h-54Z" fill="#30363e" />
      <rect x="111" y="141" width="14" height="9" rx="2" fill={VIOLET} opacity="0.8" />
      <rect x="129" y="141" width="17" height="3" rx="1.5" fill="#9aa7ad" />
      <rect x="129" y="147" width="12" height="2.5" rx="1.25" fill="#9aa7ad" opacity="0.55" />
      <polyline
        points="111,160 122,149 130,155 143,142 149,146"
        stroke={JAUNE}
        strokeWidth="3.5"
      />
      <circle cx="143" cy="142" r="2.5" fill={MENTHE} />
      <path d="M86 172h88l11 16H75Z" fill="#e6e1d5" stroke={ENCRE} strokeWidth="5" />
      <path d="M102 178h56M99 183h62" stroke={ENCRE} strokeWidth="2.5" opacity="0.45" />
      <rect x="118" y="180" width="24" height="5" rx="2" fill={ENCRE} opacity="0.18" />

      {/* Mains */}
      <circle cx="94" cy="168" r="8" fill={PEAU} stroke={ENCRE} strokeWidth="4" />
      <circle cx="166" cy="168" r="8" fill={PEAU} stroke={ENCRE} strokeWidth="4" />
      <path d="M91 164c-3 1-4 4-2 5M169 164c3 1 4 4 2 5" stroke={ENCRE} strokeWidth="2.5" />

      {/* Gribouillis */}
      <path d="M48 38l4 9 9 4-9 4-4 9-4-9-9-4 9-4Z" fill={JAUNE} stroke={ENCRE} strokeWidth="3.5" />
      <path d="M62 26l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill={MENTHE} stroke={ENCRE} strokeWidth="2.5" />
      <path d="M216 118c10 14 6 30-10 38" stroke={ENCRE} strokeWidth="3" />
      <path d="M208 157l-9 1 5-7" stroke={ENCRE} strokeWidth="3" />
      <circle cx="205" cy="86" r="2.5" fill={ENCRE} />
      <path d="M156 24l3 3M159 24l-3 3M205 190l4 4M209 190l-4 4" stroke={ENCRE} strokeWidth="2.5" opacity="0.5" />
    </Base>
  );
}

/** Élève assis, livre ouvert sur les genoux. */
export function GarconLivre(props: Props) {
  return (
    <Base {...props}>
      <ellipse cx="130" cy="240" rx="60" ry="7" fill={ENCRE} opacity="0.12" />

      {/* Jambes croisées */}
      <path
        d="M84 194c-12 12-8 26 10 31 12 4 26 4 36 4s24 0 36-4c18-5 22-19 10-31-14-10-78-10-92 0Z"
        fill={VIOLET_PANTALON}
        stroke={ENCRE}
        strokeWidth="5"
      />
      <path
        d="M106 198c8 12 16 20 24 24 8-4 16-12 24-24"
        stroke={ENCRE}
        strokeWidth="4"
        opacity="0.85"
      />
      <path
        d="M106 206c6 8 12 13 19 17M154 206c-6 8-12 13-19 17"
        stroke={ENCRE}
        strokeWidth="2.5"
        opacity="0.4"
      />
      <path d="M76 216c-9 1-12 8-6 12 5 4 16 3 22-1 4-3 3-9-3-11-4-1-9-1-13 0Z" fill={ENCRE} />
      <path d="M184 216c9 1 12 8 6 12-5 4-16 3-22-1-4-3-3-9 3-11 4-1 9-1 13 0Z" fill={ENCRE} />
      <path d="M80 222c5 2 11 2 16 0M164 222c5 2 11 2 16 0" stroke={PAPIER} strokeWidth="2" opacity="0.4" />

      {/* Cou */}
      <path d="M121 96h18v26h-18z" fill="#a66a45" stroke={ENCRE} strokeWidth="5" />

      {/* Pull menthe */}
      <path
        d="M101 116c-13 6-19 22-18 40l3 40c22 8 66 8 88 0l3-40c1-18-5-34-18-40-16-6-42-6-58 0Z"
        fill="#6fd3b6"
        stroke={ENCRE}
        strokeWidth="6"
      />
      <path d="M116 122c8 5 20 5 28 0" stroke={ENCRE} strokeWidth="4" opacity="0.7" />
      <path d="M121 114l9 12 9-12" stroke={ENCRE} strokeWidth="3" opacity="0.55" />
      <path d="M109 134l2 4 4 2-4 2-2 4-2-4-4-2 4-2Z" fill={CORAIL} stroke={ENCRE} strokeWidth="2" />

      {/* Bras */}
      <path
        d="M101 122c-12 10-16 24-10 36l13-4c-3-8-1-16 5-22Z"
        fill="#6fd3b6"
        stroke={ENCRE}
        strokeWidth="5"
      />
      <path
        d="M159 122c12 10 16 24 10 36l-13-4c3-8 1-16-5-22Z"
        fill="#6fd3b6"
        stroke={ENCRE}
        strokeWidth="5"
      />

      {/* Cheveux courts puis tête */}
      <circle cx="130" cy="64" r="31" fill="#a66a45" stroke={ENCRE} strokeWidth="6" />
      <circle cx="99" cy="68" r="6" fill="#a66a45" stroke={ENCRE} strokeWidth="4" />
      <circle cx="161" cy="68" r="6" fill="#a66a45" stroke={ENCRE} strokeWidth="4" />
      <path
        d="M100 58c-2-26 12-38 30-38s32 12 30 38c-8-12-18-18-30-18s-22 6-30 18Z"
        fill={CHEVEU}
        stroke={ENCRE}
        strokeWidth="5"
      />
      <circle cx="108" cy="30" r="8" fill={CHEVEU} stroke={ENCRE} strokeWidth="4" />
      <circle cx="128" cy="24" r="9" fill={CHEVEU} stroke={ENCRE} strokeWidth="4" />
      <circle cx="150" cy="30" r="8" fill={CHEVEU} stroke={ENCRE} strokeWidth="4" />
      <path
        d="M108 34c3-5 8-8 14-9M140 25c5 2 9 5 12 10"
        stroke={ENCRE_DOUCE}
        strokeWidth="3"
      />

      {/* Crayon glissé derrière l'oreille */}
      <g transform="rotate(20 170 52)">
        <rect x="166" y="30" width="8" height="34" rx="2" fill={JAUNE} stroke={ENCRE} strokeWidth="3" />
        <path d="M166 64l4 7 4-7Z" fill={PEAU} stroke={ENCRE} strokeWidth="2.5" />
        <path d="M166 36h8" stroke={ENCRE} strokeWidth="2" opacity="0.5" />
      </g>

      {/* Visage et lunettes */}
      <circle cx="117" cy="66" r="10" fill="#eaf6f1" fillOpacity="0.35" stroke={ENCRE} strokeWidth="3.5" />
      <circle cx="143" cy="66" r="10" fill="#eaf6f1" fillOpacity="0.35" stroke={ENCRE} strokeWidth="3.5" />
      <path d="M127 66h6M107 63l-7-3M153 63l7-3" stroke={ENCRE} strokeWidth="3.5" />
      <circle cx="117" cy="66" r="2.6" fill={ENCRE} />
      <circle cx="143" cy="66" r="2.6" fill={ENCRE} />
      <path d="M111 60l4-4M147 60l4-4" stroke={PAPIER} strokeWidth="2.5" opacity="0.8" />
      <path d="M120 82c6 5 14 5 20 0" stroke={ENCRE} strokeWidth="3.5" />
      <path d="M126 78c1 2 1 4 0 5" stroke={ENCRE} strokeWidth="2.5" />
      <ellipse cx="108" cy="79" rx="5" ry="3" fill="#c07a52" opacity="0.6" />
      <ellipse cx="152" cy="79" rx="5" ry="3" fill="#c07a52" opacity="0.6" />
      <circle cx="114" cy="78" r="1.1" fill={ENCRE} opacity="0.45" />
      <circle cx="120" cy="80" r="1.1" fill={ENCRE} opacity="0.45" />
      <circle cx="140" cy="80" r="1.1" fill={ENCRE} opacity="0.45" />
      <circle cx="146" cy="78" r="1.1" fill={ENCRE} opacity="0.45" />

      {/* Livre ouvert : couverture corail, pages crème */}
      <path
        d="M130 148c-14-10-30-10-43-4v39c13-6 29-5 43 4Z"
        fill={CORAIL}
        stroke={ENCRE}
        strokeWidth="5"
      />
      <path
        d="M130 148c14-10 30-10 43-4v39c-13-6-29-5-43 4Z"
        fill={CORAIL}
        stroke={ENCRE}
        strokeWidth="5"
      />
      <path
        d="M130 153c-12-8-26-8-37-3v29c11-4 25-3 37 3Z"
        fill={PAPIER}
        stroke={ENCRE}
        strokeWidth="3.5"
      />
      <path
        d="M130 153c12-8 26-8 37-3v29c-11-4-25-3-37 3Z"
        fill={PAPIER}
        stroke={ENCRE}
        strokeWidth="3.5"
      />
      <path d="M130 150v36" stroke={ENCRE} strokeWidth="4" />
      <path d="M100 160h19M100 167h17M141 160h19M143 167h17" stroke={ENCRE} strokeWidth="2.5" opacity="0.4" />
      <path d="M136 152v15l-4-3-4 3v-15" fill={JAUNE} stroke={ENCRE} strokeWidth="2.5" />
      <circle cx="92" cy="164" r="8" fill="#a66a45" stroke={ENCRE} strokeWidth="4" />
      <circle cx="168" cy="164" r="8" fill="#a66a45" stroke={ENCRE} strokeWidth="4" />
      <path d="M89 160c-3 1-4 4-2 5M171 160c3 1 4 4 2 5" stroke={ENCRE} strokeWidth="2.5" />

      {/* Ampoule */}
      <circle cx="202" cy="52" r="19" fill={JAUNE} opacity="0.16" />
      <circle cx="202" cy="52" r="11" fill={JAUNE} stroke={ENCRE} strokeWidth="3.5" />
      <path d="M198 63v5h8v-5M199 70h6" stroke={ENCRE} strokeWidth="3" />
      <path d="M202 33v-6M217 38l4-5M187 38l-4-5" stroke={ENCRE} strokeWidth="3" />
      <circle cx="48" cy="110" r="2.5" fill={ENCRE} />
      <path d="M44 92l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill={MENTHE} stroke={ENCRE} strokeWidth="3" />
      <path d="M222 76l3 3M225 76l-3 3M58 148l3 3M61 148l-3 3" stroke={ENCRE} strokeWidth="2.5" opacity="0.5" />
    </Base>
  );
}

/** Élève qui saute de joie, bulletin à la main. */
export function EleveFete(props: Props) {
  return (
    <Base {...props}>
      <ellipse cx="130" cy="244" rx="46" ry="6" fill={ENCRE} opacity="0.12" />

      {/* Jambes en l'air */}
      <path
        d="M138 176c10 12 20 28 14 40l-14 5c-2-14-8-26-16-35Z"
        fill={VIOLET_PANTALON_FONCE}
        stroke={ENCRE}
        strokeWidth="5"
      />
      <path
        d="M106 176c-8 14-14 28-6 38l13 4c4-14 8-26 15-35Z"
        fill={VIOLET_PANTALON}
        stroke={ENCRE}
        strokeWidth="5"
      />
      <path d="M136 216c10-1 15 5 9 10-5 4-16 3-21-2-3-3 0-8 6-8Z" fill={ENCRE} />
      <path d="M88 214c-9-1-14 5-8 10 5 4 16 3 21-2 3-3 0-8-6-8Z" fill={ENCRE} />
      <path d="M91 221c4 2 9 2 13 0M139 221c4 2 9 2 13-1" stroke={PAPIER} strokeWidth="2" opacity="0.45" />

      {/* Cou */}
      <path d="M120 94h20v26h-20z" fill={PEAU_FONCEE} stroke={ENCRE} strokeWidth="5" />

      {/* Hoodie violet */}
      <path
        d="M98 112c-12 8-16 26-12 50l6 24c20 8 56 8 76 0l6-24c4-24 0-42-12-50-16-6-48-6-64 0Z"
        fill={VIOLET}
        stroke={ENCRE}
        strokeWidth="6"
      />
      <path
        d="M107 110c2-8 44-8 46 0 2 8-7 14-23 14s-25-6-23-14Z"
        fill={VIOLET_OMBRE}
        stroke={ENCRE}
        strokeWidth="5"
      />
      <path d="M112 164c12 6 24 6 36 0" stroke={ENCRE} strokeWidth="4" opacity="0.8" />
      <path d="M121 122v16M139 122v16" stroke={ENCRE} strokeWidth="3.5" />
      <circle cx="121" cy="140" r="3" fill={JAUNE} stroke={ENCRE} strokeWidth="2" />
      <circle cx="139" cy="140" r="3" fill={JAUNE} stroke={ENCRE} strokeWidth="2" />
      <path d="M110 148l2 4 4 2-4 2-2 4-2-4-4-2 4-2Z" fill={JAUNE} stroke={ENCRE} strokeWidth="2" />

      {/* Bras gauche : bulletin */}
      <path
        d="M101 120c-14 8-22 20-24 32l14 6c3-10 8-18 18-24Z"
        fill={VIOLET}
        stroke={ENCRE}
        strokeWidth="5"
      />
      <circle cx="82" cy="156" r="8" fill={PEAU_FONCEE} stroke={ENCRE} strokeWidth="4" />
      <path d="M54 126l32-8 8 30-32 8Z" fill={PAPIER} stroke={ENCRE} strokeWidth="4" />
      <path d="M60 134l22-6M62 141l22-6M64 148l14-4" stroke={ENCRE} strokeWidth="2" opacity="0.35" />
      <path d="M70 136l3 6 6 3-6 3-3 6-3-6-6-3 6-3Z" fill={JAUNE} stroke={ENCRE} strokeWidth="2.5" />
      <circle cx="87" cy="149" r="6" fill={CORAIL} stroke={ENCRE} strokeWidth="2.5" />
      <circle cx="79" cy="160" r="2" fill={PEAU_FONCEE} stroke={ENCRE} strokeWidth="2" />

      {/* Bras droit levé */}
      <path
        d="M159 116c15-12 25-30 24-48l-17-2c1 16-6 30-18 40Z"
        fill={VIOLET}
        stroke={ENCRE}
        strokeWidth="5"
      />
      <circle cx="181" cy="54" r="9" fill={PEAU_FONCEE} stroke={ENCRE} strokeWidth="4" />
      <path d="M177 49v6M181 48v7M185 50v6" stroke={ENCRE} strokeWidth="2" opacity="0.55" />
      <path d="M196 40l8-6M198 54h10M192 28l4-8" stroke={ENCRE} strokeWidth="3" />
      <path d="M202 44c4 4 6 9 6 14" stroke={ENCRE} strokeWidth="2.5" opacity="0.45" />

      {/* Cheveux courts puis tête */}
      <circle cx="130" cy="66" r="30" fill={PEAU_FONCEE} stroke={ENCRE} strokeWidth="6" />
      <circle cx="99" cy="70" r="6" fill={PEAU_FONCEE} stroke={ENCRE} strokeWidth="4" />
      <circle cx="161" cy="70" r="6" fill={PEAU_FONCEE} stroke={ENCRE} strokeWidth="4" />
      <circle cx="99" cy="77" r="2.4" fill={JAUNE} stroke={ENCRE} strokeWidth="1.5" />
      <path
        d="M101 62c-1-24 12-36 29-36s30 12 29 36c-8-12-17-18-29-18s-21 6-29 18Z"
        fill={CHEVEU}
        stroke={ENCRE}
        strokeWidth="5"
      />
      <circle cx="111" cy="30" r="7" fill={CHEVEU} stroke={ENCRE} strokeWidth="3.5" />
      <circle cx="129" cy="25" r="8" fill={CHEVEU} stroke={ENCRE} strokeWidth="3.5" />
      <circle cx="148" cy="30" r="7" fill={CHEVEU} stroke={ENCRE} strokeWidth="3.5" />
      <path d="M108 40c4-6 10-10 17-11M144 30c5 2 9 6 12 11" stroke={ENCRE_DOUCE} strokeWidth="3" />

      {/* Visage joyeux */}
      <path d="M112 64c4-5 9-5 13 0M135 64c4-5 9-5 13 0" stroke={ENCRE} strokeWidth="3.5" />
      <path d="M118 76c6 10 18 10 24 0Z" fill="#5a1e16" stroke={ENCRE} strokeWidth="3.5" />
      <path d="M121 78c6 4 13 4 18 0" stroke={PAPIER} strokeWidth="3" />
      <ellipse cx="109" cy="76" rx="5.5" ry="3" fill={PEAU_FONCEE_OMBRE} opacity="0.8" />
      <ellipse cx="151" cy="76" rx="5.5" ry="3" fill={PEAU_FONCEE_OMBRE} opacity="0.8" />

      {/* Confettis */}
      <path d="M48 66l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill={JAUNE} stroke={ENCRE} strokeWidth="3" />
      <path d="M214 96l3 6 6 3-6 3-3 6-3-6-6-3 6-3Z" fill={MENTHE} stroke={ENCRE} strokeWidth="3" />
      <path d="M70 106l7 7M61 118l5 2M205 146l8 6" stroke={ENCRE} strokeWidth="3" />
      <path d="M52 34c7-4 15-3 20 3" stroke={CORAIL} strokeWidth="4" />
      <path d="M226 128c7 3 11 9 11 16" stroke={CORAIL} strokeWidth="4" />
      <path d="M198 172c5 2 8 6 9 11" stroke={MENTHE} strokeWidth="4" />
      <circle cx="196" cy="82" r="3" fill={ENCRE} />
      <circle cx="58" cy="88" r="2.5" fill={ENCRE} />
      <circle cx="222" cy="62" r="2.5" fill={ENCRE} />
      <circle cx="74" cy="158" r="2.5" fill={ENCRE} />
      <rect x="206" y="122" width="7" height="7" rx="1.5" fill={CORAIL} stroke={ENCRE} strokeWidth="2.5" transform="rotate(18 209 125)" />
      <rect x="46" y="118" width="6" height="6" rx="1.5" fill={MENTHE} stroke={ENCRE} strokeWidth="2.5" transform="rotate(-14 49 121)" />
    </Base>
  );
}

/** Petite étoile à quatre branches, pour les marges des fiches. */
export function Etoile(props: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}
