import type { SVGProps } from "react";

/**
 * Portraits d'élèves du tableau de bord et des résultats de quiz.
 *
 * Deux élèves sénégalais, dessinés façon manga réaliste : contours bruns et
 * fins, regard travaillé, ombres nettes. Elle : tresses relevées en chignon,
 * blouse en wax. Lui : l'intello à lunettes, tunique à motifs géométriques et
 * col brodé. Les tresses sont calculées, ce qui évite d'écrire des centaines
 * de tracés à la main.
 *
 * Couleurs fixes, indépendantes du thème : les fiches colorées qui les portent
 * ne changent pas non plus. Décoratifs : `aria-hidden` et non focusables.
 */

type Props = SVGProps<SVGSVGElement>;

const TRAIT = "#32170c";
const PEAU = "#84512f";
const OMBRE = "#5f361f";
const CLAIR = "#ad744b";
const CHEVEU = "#1f1310";
const CHEVEU_TRAIT = "#0d0706";
const CHEVEU_CLAIR = "#6b4a38";
const INDIGO = "#1a2160";
const BRIQUE = "#6b2114";
const OR = "#f2c14b";
const OR_TRAIT = "#8a5a14";
const PERLE = "#ef6a4c";
const PERLE_TRAIT = "#8c2f22";

const n = (valeur: number) => Math.round(valeur * 10) / 10;

/**
 * Une tresse le long d'une courbe : deux rangs de maillons inclinés, en épi.
 * `courbe` donne le point pour t de 0 à 1.
 */
function tresse(courbe: (t: number) => [number, number], maillons: number, largeur: number) {
  const pas = 1 / maillons;
  let ame = "";
  let mailles = "";
  let reflets = "";
  for (let i = 0; i <= maillons; i += 1) {
    const [x, y] = courbe(i * pas);
    ame += `${i ? "L" : "M"}${n(x)} ${n(y)}`;
    if (i === maillons) break;
    const [ax, ay] = courbe((i + 0.5) * pas);
    const [bx, by] = courbe((i + 1) * pas);
    const sens = Math.atan2(by - y, bx - x);
    const long = Math.hypot(bx - x, by - y) * 0.95;
    for (const cote of [-1, 1]) {
      const cx = ax - Math.sin(sens) * cote * largeur * 0.26;
      const cy = ay + Math.cos(sens) * cote * largeur * 0.26;
      const angle = sens - cote * 0.62;
      const dx = Math.cos(angle) * long * 0.62;
      const dy = Math.sin(angle) * long * 0.62;
      const forme = `${n(long * 0.62)} ${n(largeur * 0.25)} ${Math.round((angle * 180) / Math.PI)}`;
      mailles += `M${n(cx - dx)} ${n(cy - dy)}A${forme} 1 1 ${n(cx + dx)} ${n(cy + dy)}A${forme} 1 1 ${n(cx - dx)} ${n(cy - dy)}Z`;
      reflets += `M${n(cx - dx * 0.5)} ${n(cy - dy * 0.5)}L${n(cx + dx * 0.45)} ${n(cy + dy * 0.45)}`;
    }
  }
  return { ame, mailles, reflets, largeur };
}

/** Courbe de Bézier passant par un départ, deux poignées et une arrivée. */
function bezier(a: number[], b: number[], c: number[], d: number[]) {
  return (t: number): [number, number] => {
    const u = 1 - t;
    const mele = (i: number) =>
      u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i];
    return [mele(0), mele(1)];
  };
}

function Tresse({ ame, mailles, reflets, largeur }: ReturnType<typeof tresse>) {
  return (
    <g>
      <path d={ame} stroke={CHEVEU_TRAIT} strokeWidth={largeur * 0.8} />
      <path d={mailles} fill={CHEVEU} stroke={CHEVEU_TRAIT} strokeWidth="0.9" />
      <path d={reflets} stroke={CHEVEU_CLAIR} strokeWidth="1.3" />
    </g>
  );
}

/** Œil gauche ; `m = -1` donne le droit (la lumière reste du même côté). */
function Oeil({ x, y, m = 1, f, rieur, baisse }: { x: number; y: number; m?: 1 | -1; f?: boolean; rieur?: boolean; baisse?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${m * (f ? 1.14 : 1.06)} ${f ? 1.14 : 1.06})`} stroke="none">
      <path d={baisse ? "M-13 1C-7 -6 6 -6 12.5 2C6 11.5 -7 11.5 -13 1Z" : "M-12.5 1.5C-9 -7.5 4 -9.5 11.5 2.5C6 8 -7 8.5 -12.5 1.5Z"} fill="#fffaf5" />
      <path d="M-12.5 1.5C-9 -7.5 4 -9.5 11.5 2.5C4 -4.5 -6 -4 -12.5 1.5Z" fill="#d9c3b4" />
      <g transform={baisse ? `scale(${m} 1) translate(-0.5 3.5)` : `scale(${m} 1)`}>
        <ellipse cx={-0.5 * m} cy="0" rx="6" ry="7" fill="#3a1a0d" />
        <path d="M-5.5 2A6 7 0 0 0 5 2C2.5 -0.5 -3 -0.5 -5.5 2Z" fill="#8a4c25" />
        <circle cx={-0.5 * m} cy="0.2" r="3" fill="#160804" />
        <ellipse cx="-2.6" cy="-3" rx="2.1" ry="2.4" fill="#fff" />
        <circle cx="2.4" cy="3" r="1.1" fill="#fff" opacity="0.85" />
      </g>
      {/* Paupière baissée : le regard tombe sur le cahier */}
      {baisse && (
        <>
          <path d="M-13 1C-7 11.5 6 11.5 12.5 2L14 14H-15Z" fill={PEAU} />
          <path d="M-14 0C-10 -11 6 -12 13 1.5C7 4.6 -7 4.2 -14 0Z" fill="#744526" />
          <path d="M-14.5 0C-7 4.4 6 4.6 13.5 1.5" stroke="#25100a" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M-11 6.500C-5 10.2 5 10.2 10.5 6.5" stroke={TRAIT} strokeWidth="1.1" strokeLinecap="round" />
        </>
      )}
      {rieur && <path d="M-13 3.5C-7 5.5 5 5.8 12 3.5L11 9C4 10.5 -7 10.5 -13 7Z" fill={PEAU} />}
      {!baisse && <path d={f ? "M-18.5 -2.5C-15 -2 -13.5 -2 -12.5 -3.5C-8 -11.5 5 -13 12.5 3C6 -6 -5 -7 -12 1.5C-14.5 1 -16.5 0 -18.5 -2.5Z" : "M-14 1.5C-9 -10.5 5 -11.5 12.5 3C6 -6 -5 -6.5 -14 1.5Z"} fill="#25100a" />}
      {!baisse && <path d={rieur ? "M-11 4.5C-6 6 4 6.3 10 4.3" : "M-9 6C-5 8.3 3 8.3 8 5.5"} fill="none" stroke={TRAIT} strokeWidth="1.1" strokeLinecap="round" />}
      <path d="M-11 -9.5C-6 -14.5 4 -14 9 -8" fill="none" stroke={OMBRE} strokeWidth="1.3" strokeLinecap="round" />
    </g>
  );
}

/** Visage centré entre les yeux (0, 0), menton vers y = 68. `f` : l'étudiante. */
function Visage({ f = false, rieur = false, baisse = false }: { f?: boolean; rieur?: boolean; baisse?: boolean }) {
  const face = f
    ? "M-43 -26C-46 -4 -44 12 -39 26C-33 42 -18 58 -7 64C-2.5 66 2.5 66 7 64C18 58 33 42 39 26C44 12 46 -4 43 -26C40 -58 -40 -58 -43 -26Z"
    : "M-45 -26C-47 -4 -46 14 -43 30C-40 44 -28 58 -15 65.5C-7 69.5 7 69.5 15 65.5C28 58 40 44 43 30C46 14 47 -4 45 -26C42 -60 -42 -60 -45 -26Z";
  return (
    <g>
      <path d={face} fill={PEAU} stroke={TRAIT} strokeWidth="1.8" />
      <g stroke="none">
        <path d={f ? "M43 -26C46 -4 44 12 39 26C33 42 18 58 7 64C4 65.5 0 66 -3 65.5C13 56 26 42 30 26C35 9 36 -8 33 -26Z" : "M45 -26C47 -4 46 14 43 30C40 44 28 58 15 65.5C9 68.5 2 69 -3 68.5C15 61 31 46 34 29C37 10 38 -8 35 -26Z"} fill={OMBRE} opacity="0.6" />
        <path d="M-44 -30C-30 -52 30 -52 44 -30C45 -24 45 -18 45 -14C36 -34 -30 -36 -45 -12C-46 -18 -45 -24 -44 -30Z" fill={OMBRE} opacity="0.5" />
        <ellipse cx="-29" cy="17" rx="11" ry="7" fill="url(#kj-joue)" />
        <ellipse cx="29" cy="17" rx="11" ry="7" fill="url(#kj-joue)" />
        <path d="M-38 8C-34 5 -26 6 -23 9C-26 12 -34 13 -38 8Z" fill={CLAIR} opacity="0.65" />
      </g>
      {/* Tête penchée : les traits descendent et se resserrent */}
      <g transform={baisse ? "translate(0 10) scale(1 0.88)" : undefined}>
      {/* Nez */}
      <g transform={f ? "translate(0 4) scale(0.8 0.86)" : undefined}>
        <g stroke="none">
          <path d="M3 -2C4 8 6 16 10 21C12 25 9 28 5 27C4 18 1 8 0 0Z" fill={OMBRE} opacity="0.35" />
          <path d="M-3.5 4C-4.5 11 -5 16 -4 20C-2 22.5 1 22.5 2 20C1 15 0 9 -0.5 4Z" fill={CLAIR} opacity="0.55" />
          <path d="M-7 27C-5.5 25.5 -3.5 26 -2.5 27.8C-4 28.6 -6 28.5 -7 27ZM3.5 27.8C4.5 26 6.5 25.5 8 27C7 28.5 5 28.6 3.5 27.8Z" fill="#2a110a" />
        </g>
        <path d="M-11 20.5C-15.5 24 -14 29.5 -9 28.8M-3 29.8C-1 31 2 31 4 29.8M12 20.5C16.5 24 15 29.5 10 28.8" fill="none" stroke={TRAIT} strokeWidth="1.3" strokeLinecap="round" />
      </g>
      <Oeil x={-20.5} y={0} f={f} rieur={rieur} baisse={baisse} />
      <Oeil x={20.5} y={0} m={-1} f={f} rieur={rieur} baisse={baisse} />
      <path d={f ? "M-35 -12C-29 -20 -18 -21 -9 -16C-17 -17.5 -27 -16.5 -34 -11ZM35 -12C29 -20 18 -21 9 -16C17 -17.5 27 -16.5 34 -11Z" : "M-36 -12C-31 -20 -18 -21 -8 -15.5L-9 -12C-18 -15.5 -28 -15 -35 -9.5ZM36 -12C31 -20 18 -21 8 -15.5L9 -12C18 -15.5 28 -15 35 -9.5Z"} fill={CHEVEU_TRAIT} stroke="none" />
      {rieur ? (
        <g strokeLinecap="round">
          <path d="M-17 39C-8 42 9 42 18 39C16 51 8 56 0.5 56C-7 56 -15 51 -17 39Z" fill="#6b1f1b" stroke={TRAIT} strokeWidth="1.5" />
          <path d="M-15.5 40C-7 42.5 8 42.5 16.5 40C16 43.5 15 45.5 14 47C6 48.5 -6 48.5 -13 47C-14.5 45 -15.2 42.5 -15.5 40Z" fill="#fff" />
          <path d="M-7 54C-4 51 5 51 8 54C3 56.3 -2 56.3 -7 54Z" fill="#d8695f" />
          <path d="M-8 60C-3 61.5 4 61.5 9 60" fill="none" stroke={OMBRE} strokeWidth="1.5" />
          <path d="M-20 37C-19 39 -18 40 -16 40M21 37C20 39 19 40 17 40" fill="none" stroke={TRAIT} strokeWidth="1.5" />
        </g>
      ) : (
        <g strokeLinecap="round">
          <path d="M-14 41C-8 39.5 -3 37.8 0.5 39.3C4 37.8 9 39.5 15 41C9 44.5 -8 44.5 -14 41Z" fill={f ? "#8f3734" : "#6b3527"} />
          <path d="M-12 42.5C-6 44.5 7 44.5 13 42.5C9 49.5 4 51 0.5 51C-3 51 -8 49.5 -12 42.5Z" fill={f ? "#bf5a52" : "#8d5140"} />
          <path d="M-5 47.2C-2 46.4 3 46.4 6 47" stroke="#f0ab9c" strokeWidth="1.8" opacity={f ? 0.8 : 0.35} />
          <path d="M-18 38C-14 42.5 -7 44 0.5 44C8 44 15 42.5 19 38" stroke={TRAIT} strokeWidth="1.6" />
          <path d="M-4 55.5C-1 56.5 3 56.5 5 55.5" stroke={OMBRE} strokeWidth="1.5" />
        </g>
      )}
      </g>
    </g>
  );
}

/** Le crâne, des tempes au sommet ; la lisière du front est nette. */
const CALOTTE =
  "M-46.5 2C-54 -42 -40 -82 0 -82C40 -82 54 -42 46.5 2C46 -16 44 -26 39 -35C26 -44 13 -47 0 -47C-13 -47 -26 -44 -39 -35C-44 -26 -46 -16 -46.5 2Z";

/** Tresses collées, de la lisière du front jusqu'au chignon. */
const COLLEES = [-1, 1].flatMap((cote) =>
  [
    [45, -9, 57, -50, 45, -72],
    [42, -27, 50, -56, 36, -75],
    [34.5, -37, 40, -60, 28, -78],
    [25, -42, 29, -62, 20, -80],
    [15, -45, 17, -64, 12, -81],
    [5, -46.5, 6, -64, 4, -81],
  ].map(([x, y, px, py, qx, qy]) =>
    tresse(
      bezier([x * cote, y], [px * cote, py], [qx * cote, qy], [qx * cote * 0.6, -85]),
      6,
      10,
    ),
  ),
);

/** Le chignon : des tresses enroulées, de l'extérieur vers le cœur. */
const CHIGNON = [
  { rx: 32, ry: 24, maillons: 17, largeur: 17 },
  { rx: 18, ry: 13, maillons: 11, largeur: 15 },
  { rx: 6, ry: 3.5, maillons: 5, largeur: 11 },
].map(({ rx, ry, maillons, largeur }) =>
  tresse(
    (t) => [Math.cos(t * Math.PI * 2 + 2) * rx, -106 + Math.sin(t * Math.PI * 2 + 2) * ry],
    maillons,
    largeur,
  ),
);

/** Fines tresses laissées libres devant les oreilles. */
const LIBRES = [
  tresse(bezier([-44, -20], [-60, 4], [-50, 34], [-57, 72]), 12, 7.6),
  tresse(bezier([44, -20], [60, 4], [50, 34], [57, 72]), 12, 7.6),
];

function TeteElle({ rieur }: { rieur?: boolean }) {
  return (
    <g>
      <ellipse cy="-106" rx="39" ry="31" fill={CHEVEU} stroke={CHEVEU_TRAIT} strokeWidth="1.8" />
      {CHIGNON.map((t) => (
        <Tresse key={t.ame} {...t} />
      ))}
      <path d="M-44 -2C-53 -7 -56 4 -53 13C-51 20 -46 23 -42 18ZM44 -2C53 -7 56 4 53 13C51 20 46 23 42 18Z" fill={OMBRE} />
      <Visage f rieur={rieur} />
      <path d={CALOTTE} fill={OMBRE} stroke={CHEVEU_TRAIT} strokeWidth="1.8" />
      {COLLEES.map((t) => (
        <Tresse key={t.ame} {...t} />
      ))}
      {/* Foulard en wax noué au pied du chignon */}
      <path d="M-33 -88C-16 -77 16 -77 33 -88L37 -77C18 -65 -18 -65 -37 -77Z" fill="url(#kj-wax)" stroke={INDIGO} />
      <path d="M-33 -85.5C-16 -74.5 16 -74.5 33 -85.5M-36 -79.5C-17 -67.5 17 -67.5 36 -79.5" stroke={OR} strokeWidth="1.4" />
      {/* Boucles d'oreilles, puis les tresses libres et leurs bagues dorées */}
      <path d="M-51 21a9 9.5 0 1 0 0.1 0M51 21a9 9.5 0 1 0 0.1 0" stroke={OR_TRAIT} strokeWidth="4.4" />
      <path d="M-51 21a9 9.5 0 1 0 0.1 0M51 21a9 9.5 0 1 0 0.1 0" stroke={OR} strokeWidth="2.6" />
      {LIBRES.map((t) => (
        <Tresse key={t.ame} {...t} />
      ))}
      <path d="M-59 52L-51 53V59L-59 58ZM59 52L51 53V59L59 58ZM-61 71L-53 72V78L-61 77ZM61 71L53 72V78L61 77Z" fill={OR} stroke={OR_TRAIT} strokeWidth="1.2" />
    </g>
  );
}

/** Coupe de lui : boucles courtes sur le dessus, au contour bien net. */
const DESSUS = (() => {
  const bord = Array.from({ length: 12 }, (_, i) => {
    const angle = Math.PI * (1.02 + (i / 11) * 0.96);
    return [Math.cos(angle) * 49, -45 + Math.sin(angle) * 45];
  });
  let d = `M-41 -37L${n(bord[0][0])} ${n(bord[0][1])}`;
  for (let i = 1; i < bord.length; i += 1) {
    const rayon = n(Math.hypot(bord[i][0] - bord[i - 1][0], bord[i][1] - bord[i - 1][1]) * 0.6);
    d += `A${rayon} ${rayon} 0 0 1 ${n(bord[i][0])} ${n(bord[i][1])}`;
  }
  return `${d}L41 -37C27 -44 13 -46 0 -46C-13 -46 -27 -44 -41 -37Z`;
})();
const BOUCLES = [
  [-54, 40], [-62, 36], [-70, 29], [-78, 18],
]
  .flatMap(([y, demi], rang) =>
    Array.from({ length: Math.floor((demi * 2) / 10.5) + 1 }, (_, i) => {
      const x = -demi + i * 10.5 + (rang % 2) * 2;
      return `M${n(x - 3.6)} ${n(y + (x * x) / 260 + 1.5)}a3.8 3.6 0 1 1 5.6 2.2a2 2 0 0 1 -2.4 -2.6`;
    }),
  )
  .join("");

function TeteLui() {
  return (
    <g>
      <path d="M-45 -4C-54 -9 -57 2 -54 12C-52 20 -46 23 -42 18Z" fill={PEAU} />
      <path d="M45 -4C54 -9 57 2 54 12C52 20 46 23 42 18Z" fill={OMBRE} />
      <path d="M-50 1C-52 5 -50 11 -47 13M50 1C52 5 50 11 47 13" strokeWidth="1.2" />
      <Visage baisse />
      {/* Dégradé des tempes, puis les boucles */}
      <path d="M-46.5 4C-50 -16 -50 -36 -45 -50L-36 -40C-41 -30 -43 -12 -46.5 4ZM46.5 4C50 -16 50 -36 45 -50L36 -40C41 -30 43 -12 46.5 4Z" fill="#3a2217" stroke="none" />
      <g transform="translate(0 15) scale(1 1.17)">
        <path d={DESSUS} fill={CHEVEU} stroke={CHEVEU_TRAIT} strokeWidth="1.8" />
        <path d={BOUCLES} stroke={CHEVEU_CLAIR} strokeWidth="1.7" />
      </g>
      {/* Lunettes */}
      <g stroke="#17120f" transform="translate(0 13) scale(1 0.92)">
        <path d="M-37 -5L-50 -11M37 -5L50 -11" strokeWidth="3.4" />
        <rect x="-38" y="-12.5" width="33.5" height="29" rx="10.5" fill="#fff" fillOpacity="0.1" strokeWidth="2.6" />
        <rect x="4.5" y="-12.5" width="33.5" height="29" rx="10.5" fill="#fff" fillOpacity="0.1" strokeWidth="2.6" />
        <path d="M-4.5 -1C-2 -4 2 -4 4.5 -1" strokeWidth="3.4" />
        <path d="M-33 7L-27 -8M-29 11L-26.5 5M9.5 7L15.5 -8M13.5 11L16 5" stroke="#fff" strokeWidth="2" opacity="0.6" />
      </g>
    </g>
  );
}

/** Dégradé des joues et tissus, partagés par les trois dessins. */
function Defs() {
  return (
    <defs>
      <radialGradient id="kj-joue">
        <stop offset="0" stopColor="#c8553a" stopOpacity="0.38" />
        <stop offset="1" stopColor="#c8553a" stopOpacity="0" />
      </radialGradient>
      {/* Wax : médaillons perlés et feuilles sur indigo */}
      <pattern id="kj-wax" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(12)" stroke="none">
        <rect width="36" height="36" fill="#27318a" />
        <circle cx="18" cy="18" r="14" stroke="#fff1d6" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="0.1 6.183" />
        <circle cx="18" cy="18" r="10.5" fill="#f2a233" />
        <path d="M18 8.5L20.5 15.5L27.5 18L20.5 20.5L18 27.5L15.5 20.5L8.5 18L15.5 15.5Z" fill="#c93a2b" />
        <circle cx="18" cy="18" r="3.2" fill="#fff1d6" />
        <path d="M0 -7C5 -3 5 3 0 7C-5 3 -5 -3 0 -7ZM36 -7C41 -3 41 3 36 7C31 3 31 -3 36 -7ZM0 29C5 33 5 39 0 43C-5 39 -5 33 0 29ZM36 29C41 33 41 39 36 43C31 39 31 33 36 29Z" fill="#3fb9a4" />
      </pattern>
      {/* Motifs géométriques : triangles, chevrons et losanges */}
      <pattern id="kj-geo" width="24" height="46" patternUnits="userSpaceOnUse" stroke="none">
        <rect width="24" height="46" fill="#c2452b" />
        <path d="M0 0H24V13H0Z" fill="#221815" />
        <path d="M0 12L6 2L12 12ZM12 12L18 2L24 12Z" fill="#fff1d6" />
        <path d="M3.5 12L6 7.5L8.5 12ZM15.5 12L18 7.5L20.5 12Z" fill="#c2452b" />
        <path d="M0 13H24V16H0Z" fill="#f2a92f" />
        <path d="M0 26L6 20L12 26L18 20L24 26" stroke="#f2a92f" strokeWidth="2.6" />
        <path d="M12 30L18 36.5L12 43L6 36.5ZM0 30L6 36.5L0 43ZM24 30L18 36.5L24 43Z" fill="#221815" />
        <path d="M12 33L15 36.5L12 40L9 36.5ZM0 33L3 36.5L0 40ZM24 33L21 36.5L24 40Z" fill="#3fb9a4" />
      </pattern>
    </defs>
  );
}

function Dessin({ children, ...props }: Props) {
  return (
    <svg
      fill="none"
      stroke={TRAIT}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <Defs />
      {children}
    </svg>
  );
}

/** Collier de perles, ras de l'encolure. */
function Collier({ d }: { d: string }) {
  return (
    <>
      <path d={d} stroke={PERLE_TRAIT} strokeWidth="4.2" strokeDasharray="0.1 4.8" />
      <path d={d} stroke={PERLE} strokeWidth="3" strokeDasharray="0.1 4.8" />
    </>
  );
}

/** L'étudiante, ses cahiers contre elle. */
export function Etudiante(props: Props) {
  return (
    <Dessin viewBox="0 0 200 300" {...props}>
      {/* Cou */}
      <path d="M88 146C89 170 87 181 77 189L100 216L123 189C113 181 111 170 112 146Z" fill={PEAU} />
      <path d="M88 156C94 167 106 167 112 156C112 170 114 182 123 189L112 202C112 186 98 180 88 170Z" fill={OMBRE} stroke="none" opacity="0.85" />
      <path d="M82 192C87 196 92 198 96 198.5M118 192C113 196 108 198 104 198.5" strokeWidth="1" />

      {/* Bras le long du corps */}
      <path d="M33 246C30 268 30 288 31 306H46C47 288 50 268 53 248Z" fill={PEAU} />
      <path d="M46 248H53C50 268 47 288 46 306H40C41 286 43 266 46 248Z" fill={OMBRE} stroke="none" />

      {/* Blouse cintrée */}
      <path d="M74 190C62 195 50 197 46 207L60 238C64 252 67 264 67 276L60 306H140L133 276C133 264 136 252 140 238L154 207C150 197 138 195 126 190C118 213 82 213 74 190Z" fill="url(#kj-wax)" stroke={INDIGO} />
      <path d="M154 207C150 197 138 195 128 191C134 212 130 236 122 256C117 272 118 290 120 306H140L133 276C133 264 136 252 140 238Z" fill={INDIGO} stroke="none" opacity="0.38" />
      <path d="M74 190C82 213 118 213 126 190" stroke="#f2a93b" strokeWidth="4" />
      <path d="M71.8 191C80 216.5 120 216.5 128.2 191M76.5 189C84 209.5 116 209.5 123.5 189" stroke={INDIGO} strokeWidth="1.1" />
      <path d="M46 207C37 217 31 234 28 249C36 254 48 255 57 252L61 236Z" fill="url(#kj-wax)" stroke={INDIGO} />
      <path d="M29.5 245.5C38 250 49 251 58 248.5" stroke="#f2a93b" strokeWidth="2.6" />
      <Collier d="M83 187C88 206 112 206 117 187" />

      <g transform="translate(100 119) scale(0.7 0.75)">
        <TeteElle />
      </g>

      {/* Cahiers */}
      <g transform="rotate(-9 92 262)">
        <path d="M70 232H122V296H70Z" fill="#fff6e6" stroke="#7a5a3a" />
        <path d="M66 228H115C117 228 118 229 118 231V296H66Z" fill="#2ba596" stroke="#0f5a51" />
        <path d="M66 228H73V296H66Z" fill="#1d7f73" stroke="none" />
        <path d="M81 237H108V250H81Z" fill="#fff6e6" stroke="#0f5a51" strokeWidth="1.1" />
        <path d="M85 241.5H104M85 245.5H98" stroke="#0f5a51" strokeWidth="1.2" />
      </g>

      {/* Bras replié */}
      <path d="M169 246C175 266 176 282 170 290C163 297 152 293 142 289L104 279L107 265L146 272C149 265 148 256 146 250Z" fill={PEAU} />
      <path d="M173 262C176 276 175 284 170 290C163 297 152 293 142 289L104 279L105 274L146 283C160 287 170 280 173 262Z" fill={OMBRE} stroke="none" />
      <path d="M154 207C163 217 169 234 172 249C164 254 152 255 143 252L139 236Z" fill="url(#kj-wax)" stroke={INDIGO} />
      <path d="M154 207C163 217 169 234 172 249C168 251.5 163 253 158 253.5C160 238 158 222 150 209Z" fill={INDIGO} stroke="none" opacity="0.38" />
      <path d="M170.5 245.5C162 250 151 251 142 248.5" stroke="#f2a93b" strokeWidth="2.6" />
      <path d="M123 268L120 283.5" stroke={OR_TRAIT} strokeWidth="4.4" />
      <path d="M123 268L120 283.5" stroke={OR} strokeWidth="2.6" />
      <path d="M117 267L114 282" stroke={PERLE_TRAIT} strokeWidth="3.8" />
      <path d="M117 267L114 282" stroke={PERLE} strokeWidth="2.1" />
      <path d="M109 265.5C101 261.5 94 261 88 263L74 265C70.5 266 70.5 269.5 74 270L86 270L71 273C67.5 274 68 278 71.5 278L86 276.5L75 280C72 281.5 73.5 285 77 284.5C88 284 98 282.5 106 279.5Z" fill={PEAU} />
      <path d="M86 270L95 269.5M86 276.5L95 275.5M88 263C84 259 80 256.5 78 258C76 260 80 263.5 84 265.5" fill={PEAU} strokeWidth="1.2" />
    </Dessin>
  );
}

/** Doigts en traits épais : le contour d'abord, la peau par-dessus. */
function Doigts({ d }: { d: string }) {
  return (
    <>
      <path d={d} strokeWidth="6.6" />
      <path d={d} stroke={PEAU} strokeWidth="4.2" />
    </>
  );
}

/** L'intello à lunettes, penché sur son cahier, en train de faire ses devoirs. */
export function Etudiant(props: Props) {
  return (
    <Dessin viewBox="10 9 200 247" {...props}>
      <g transform="translate(12 8)">
        {/* Cou */}
        <path d="M86 98C87 117 84 126 73 132L100 162L127 132C116 126 113 117 114 98Z" fill={PEAU} />
        <path d="M86 108C93 120 107 120 114 109C113 119 116 126 127 132L114 146C114 132 98 128 86 121Z" fill={OMBRE} stroke="none" opacity="0.85" />
        {/* Tunique, col et plastron brodés */}
        <path d="M76 131C64 137 48 138 40 146C36 151 33 158 32 166L55 186C59 204 60 224 59 246H141C140 224 141 204 145 186L168 166C167 158 164 151 160 146C152 138 136 137 124 131C118 148 108 156 100 157C92 156 82 148 76 131Z" fill="url(#kj-geo)" stroke={BRIQUE} />
        <path d="M145 186L168 166C167 158 164 151 160 146C155 141 147 139 139 137C140 170 134 210 126 246H141C140 224 141 204 145 186Z" fill={BRIQUE} stroke="none" opacity="0.35" />
        <path d="M76 131C82 148 92 156 100 157C108 156 118 148 124 131L130 133.5C126 149 117 160 107.5 164V240H92.5V164C83 160 74 149 70 133.5Z" fill="#fff1d6" stroke={BRIQUE} strokeWidth="1.2" />
        <path d="M73.5 134C78 150 89 159 96 161.5V240M126.5 134C122 150 111 159 104 161.5V240" stroke="#d99a2b" strokeWidth="1.3" />
        <path d="M100 167V200" stroke="#d99a2b" strokeWidth="3.2" strokeDasharray="0.1 7" />
      </g>

      <g transform="translate(110 84) rotate(6) scale(0.64 0.69)">
        <TeteLui />
      </g>

      {/* Table et cahier ouvert, tourné vers lui : ses lignes finissent de notre côté */}
      <path d="M14 260V224C14 219 17 216 22 216H212V260Z" fill="#c88746" stroke="#6b3d17" />
      <path d="M15.5 246H212V260H15.5Z" fill="#a4672f" stroke="none" />
      <path d="M15 246H212" stroke="#6b3d17" strokeWidth="1.1" />
      <path d="M112 209C97 203 76 203 62 206L40 250C64 245 94 245 112 252C130 245 160 245 184 250L162 206C148 203 127 203 112 209Z" fill="#fffdf6" stroke="#24407a" />
      <path d="M112 209C127 203 148 203 162 206L184 250C160 245 130 245 112 252Z" fill="#e9e4d6" stroke="none" opacity="0.6" />
      <path d="M58 229C78 226 97 227 112 231C127 227 148 226 166 229M54.5 235.5C76 232 96 233 112 237C128 233 150 232 169.5 235.5M51 242C74 238.5 96 239 112 243.5C128 239 152 238.5 173 242" stroke="#b9c9e6" strokeWidth="0.8" />
      <path d="M68 206L49 248M156 206L175 248" stroke="#d2393f" strokeWidth="1" />
      <path d="M112 209V252" stroke="#24407a" strokeWidth="1.2" />
      {/* Ce qu'il a déjà écrit */}
      <path d="M62 233.5c2 -3 3 1 5 -1s3 1 5 -0.5 3 1 5 -0.5M81 232.5c2 -3 3 1 5 -1s3 1 5 0 3 1 5 0.5M58 240c2 -3 3 1 5 -1s3 1 5 -0.5M72 238.5c2 -3 3 1 5 -1s3 1 5 -0.5 3 1 5 0 3 1 5 0.5M96 239.5c2 -2 3 1 5 0.5" stroke="#1d3b8f" strokeWidth="1.3" />
      <path d="M119 234.5c2 -3 3 1 5 -1s3 1 5 -1M118 241.5c2 -3 3 1 5 -1s3 1 5 -1 3 1 5 -0.5" stroke="#1d3b8f" strokeWidth="1.3" />
      <path d="M142 241L163 242L148 229.5Z" fill="#ffe45c" stroke="#1d3b8f" strokeWidth="1.2" />

      {/* Bras posé sur la page */}
      <path d="M172 154C182 163 195 186 203 206C208 219 200 228 187 227L156 224L158 208L177 207L160 184Z" fill="url(#kj-geo)" stroke={BRIQUE} />
      <path d="M172 154C182 163 195 186 203 206C208 219 200 228 187 227L156 224L156.5 219L184 220C194 219 197 212 193 204C186 188 178 172 168 160Z" fill={BRIQUE} stroke="none" opacity="0.4" />
      <Doigts d="M150 211L135 208.5M148 214L129 214M148 218L128 219.5M150 221.5L132 224" />
      <path d="M157 208.5C151 207 145 208.5 143 212C141 217 144 223 155 224Z" fill={PEAU} stroke="none" />
      <path d="M157 208.5C153 207.5 150 207.8 148 208.7M155 224C152 224.2 149 224 147.5 223.5" />
      <path d="M157.5 207L155 224.5" stroke={BRIQUE} strokeWidth="6" />
      <path d="M157.5 207L155 224.5" stroke="#fff1d6" strokeWidth="3.8" />

      {/* Bras et main qui écrit */}
      <path d="M52 154C42 163 30 186 22 206C17 219 25 229 38 228L80 222L77 206L49 207L64 184Z" fill="url(#kj-geo)" stroke={BRIQUE} />
      <path d="M22 206C17 219 25 229 38 228L80 222L79 217L40 221C30 221 24 216 22 206Z" fill={BRIQUE} stroke="none" opacity="0.45" />
      <Doigts d="M88 219C93 222.5 98 223.5 102 222" />
      <path d="M79 206C86 200 95 199 100 203C104 207 103 215 99 219C94 223 86 223 81 221Z" fill={PEAU} />
      <path d="M109 227.5L106.5 221L89.5 184.5L94 182.5L110.5 219.5Z" fill="#2f5fd0" stroke="#14203a" strokeWidth="1.2" />
      <path d="M109 227.5L106.5 221L110.5 219.5Z" fill="#f2c14b" stroke="#14203a" strokeWidth="1" />
      <path d="M89.5 184.5L94 182.5L97 189L92.5 191Z" fill="#14203a" stroke="none" />
      <Doigts d="M96 203.5C103 204 107 210 107.5 217M88 213C94 211.5 100 213.5 104.5 218.5" />
      <path d="M85.5 208C89 204.5 94 202.5 97.5 203.5L98 207C93 208 90 211 88 215Z" fill={PEAU} stroke="none" />
      <path d="M78 204.5L81 222.5" stroke={BRIQUE} strokeWidth="6" />
      <path d="M78 204.5L81 222.5" stroke="#fff1d6" strokeWidth="3.8" />
    </Dessin>
  );
}

/** L'étudiante montre sa copie : 18 sur 20, ou la note qu'on lui donne. */
export function EtudianteBravo({ note = 18, ...props }: Props & { note?: number }) {
  return (
    <Dessin viewBox="0 0 210 250" {...props}>
      {/* Cou */}
      <path d="M116 136C117 159 115 169 105 177L128 202L151 177C141 169 139 159 140 136Z" fill={PEAU} />
      <path d="M116 146C122 156 134 156 140 146C140 159 142 170 151 177L140 189C140 174 126 169 116 160Z" fill={OMBRE} stroke="none" opacity="0.85" />

      {/* Bras le long du corps */}
      <path d="M173 236L175 256H193C194 248 194 242 193 234Z" fill={OMBRE} />

      {/* Blouse cintrée */}
      <path d="M102 178C90 182 79 185 75 193L88 226C91 236 93 244 93 256H163C163 244 165 236 168 226L181 193C177 185 166 182 154 178C146 200 110 200 102 178Z" fill="url(#kj-wax)" stroke={INDIGO} />
      <path d="M181 193C177 185 166 182 156 179C161 202 156 230 148 256H163C163 244 165 236 168 226Z" fill={INDIGO} stroke="none" opacity="0.38" />
      <path d="M102 178C110 200 146 200 154 178" stroke="#f2a93b" strokeWidth="3.8" />
      <path d="M100 179C108 203.5 148 203.5 156 179M104.5 177.5C112 196.5 144 196.5 151.5 177.5" stroke={INDIGO} strokeWidth="1" />
      <path d="M181 193C190 203 196 220 199 235C191 240 180 241 171 238L167 223Z" fill="url(#kj-wax)" stroke={INDIGO} />
      <path d="M181 193C190 203 196 220 199 235C195 237.5 190 239 185 239.5C187 224 185 208 177 195Z" fill={INDIGO} stroke="none" opacity="0.38" />
      <path d="M197.5 231.5C189 236 179 237 170 234.5" stroke="#f2a93b" strokeWidth="2.5" />
      <Collier d="M111 175C116 193 140 193 145 175" />

      <g transform="translate(128 111) scale(0.66 0.71)">
        <TeteElle rieur />
      </g>

      {/* Bras levé */}
      <path d="M54 218C51 226 48 231 46 233C45 220 45 208 45.5 196L31 197C30 214 31 236 38 249C47 260 64 254 76 234Z" fill={PEAU} />
      <path d="M45.5 196C45 208 45 220 46 233C48 231 51 226 54 218L60 222C54 236 48 243 43 241C39 230 38 212 39 196.5Z" fill={OMBRE} stroke="none" />
      <path d="M75 193C64 200 55 211 49 223C56 233 66 239 77 239L89 223Z" fill="url(#kj-wax)" stroke={INDIGO} />
      <path d="M51 220C58 229.5 68 235.5 79 235.5" stroke="#f2a93b" strokeWidth="2.5" />
      <path d="M30.5 207C35 209.5 41 209.5 45.5 207" stroke={OR_TRAIT} strokeWidth="4.4" />
      <path d="M30.5 207C35 209.5 41 209.5 45.5 207" stroke={OR} strokeWidth="2.6" />
      <path d="M30.5 213.5C35 216 41 216 45.5 213.5" stroke={PERLE_TRAIT} strokeWidth="3.8" />
      <path d="M30.5 213.5C35 216 41 216 45.5 213.5" stroke={PERLE} strokeWidth="2.1" />

      {/* Copie notée, tenue entre le pouce et les doigts */}
      <g transform="translate(2.5 40) scale(0.74)" strokeWidth="2">
        <path d="M38 212C32 202 32 188 37 182H60C63 192 62 204 58 213Z" fill={OMBRE} />
        <g transform="rotate(-6 48 150)">
          <path d="M8 104H64L80 120V198H8Z" fill="#fffdf8" stroke="#7a5a3a" />
          <path d="M64 104V120H80Z" fill="#e4d9c6" stroke="#7a5a3a" strokeWidth="1.6" />
          <path d="M16 184H34M16 176H40M60 134H72M60 143H72M60 152H72" stroke="#c9bca8" />
          <path d="M16 147H49" stroke="#cf3f33" strokeWidth="2.4" />
          <g className="note-main" fill="#cf3f33" stroke="none" textAnchor="middle">
            <text x="33" y="141" fontSize="33">
              {note}
            </text>
            <text x="33" y="171" fontSize="28">
              20
            </text>
          </g>
        </g>
        <path d="M39 213C35 202 38 191 45 181C49 175.5 55 178 53.5 184C51 192 54 201 58 212Z" fill={PEAU} />
      </g>
    </Dessin>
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
