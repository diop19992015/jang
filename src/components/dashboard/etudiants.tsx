import type { SVGProps } from "react";

/**
 * Portraits d'élèves du tableau de bord et des résultats de quiz.
 *
 * Trois scènes, deux jeunes adultes : une étudiante aux longues nattes, un
 * étudiant à lunettes. Illustration éditoriale plutôt que dessin animé :
 * proportions réalistes, trait fin, trois valeurs de peau (ombre, ton, lumière)
 * et vêtements d'aujourd'hui. Les couleurs sont fixes (indépendantes du thème) :
 * les fiches colorées qui les portent ne changent pas non plus.
 * Purement décoratives : `aria-hidden` et non focusables.
 *
 * Tout est en SVG dans la page : quelques kilo-octets, net sur tous les écrans,
 * et rien à télécharger en plus quand le réseau est faible.
 */

const ENCRE = "#1c1310";
const PEAU = "#93593a";
const PEAU_OMBRE = "#6d3d26";
const PEAU_LUMIERE = "#b57650";
const LEVRE = "#7a3630";
const LEVRE_CLAIRE = "#a9574c";
const OEIL = "#f6eee4";
const CHEVEU = "#1a1412";
const CHEVEU_REFLET = "#57453b";
const VIOLET = "#6d5ce6";
const VIOLET_OMBRE = "#4a3cb8";
const VIOLET_CLAIR = "#8d80f7";
const OR = "#e9b949";
const CORAIL = "#e2574a";
const CORAIL_OMBRE = "#b83d33";
const PAPIER = "#fffaf0";
const PAPIER_OMBRE = "#ddd3c2";
const ARDOISE = "#2c2f3a";

type Props = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: Props) {
  return (
    <svg
      fill="none"
      stroke={ENCRE}
      strokeWidth="2"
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

/** Une natte : contour, mèche, puis la maille en pointillé clair. */
function Natte({ d, l = 6, bague }: { d: string; l?: number; bague?: [number, number] }) {
  return (
    <g>
      <path d={d} strokeWidth={l + 1.6} stroke="#000" />
      <path d={d} strokeWidth={l} stroke={CHEVEU} />
      <path
        d={d}
        strokeWidth={l * 0.62}
        stroke={CHEVEU_REFLET}
        strokeLinecap="butt"
        strokeDasharray="1.3 3.4"
      />
      {bague && (
        <circle cx={bague[0]} cy={bague[1]} r={l * 0.62} fill={OR} strokeWidth="1.4" />
      )}
    </g>
  );
}

/**
 * Visage de l'étudiante, centré entre les deux yeux (0, 0), menton vers y = 60.
 * `rire` : grand sourire franc ; sinon, sourire calme.
 */
function VisageEtudiante({ rire = false }: { rire?: boolean }) {
  return (
    <g>
      {/* Oreille et créole */}
      <path d="M34 -4C41 -8 43 2 41 10C40 17 35 20 32 16Z" fill={PEAU_OMBRE} strokeWidth="1.8" />
      <circle cx="38" cy="26" r="7.5" stroke={OR} strokeWidth="2.6" />
      {/* Ovale du visage */}
      <path
        d="M-34 -22C-37 0 -36 14 -32 30C-28 45 -16 61 -3 61C12 61 27 46 32 30C36 14 38 -2 35 -22C31 -48 -30 -48 -34 -22Z"
        fill={PEAU}
      />
      <g stroke="none">
        {/* Ombre du côté droit et sous la pommette */}
        <path
          d="M35 -22C38 -2 36 14 32 30C27 46 12 61 -3 61C10 55 18 44 21 32C24 20 29 10 28 -6C27 -18 27 -28 30 -36C33 -32 34 -28 35 -22Z"
          fill={PEAU_OMBRE}
        />
        {/* Lumière : front, pommette, menton */}
        <path d="M-26 -30C-20 -38 -6 -40 4 -36C-4 -32 -18 -28 -26 -20Z" fill={PEAU_LUMIERE} opacity="0.75" />
        <path d="M-31 12C-27 8 -19 9 -16 14C-18 21 -25 24 -29 22Z" fill={PEAU_LUMIERE} opacity="0.4" />
        <path d="M-10 53C-6 50 0 50 3 53C0 57 -7 57 -10 53Z" fill={PEAU_LUMIERE} opacity="0.55" />
        {/* Nez : arête claire, ombre du côté droit */}
        <path d="M-7 -4C-8 6 -9 13 -8 19C-5 21 -3 20 -2 18C-4 10 -4 4 -4 -4Z" fill={PEAU_LUMIERE} opacity="0.85" />
        <path d="M0 -6C0 4 1 12 5 18C8 22 5 26 1 25C-1 18 -3 6 -2 -6Z" fill={PEAU_OMBRE} opacity="0.7" />
      </g>
      <path d="M-14 21C-16 25 -12 28 -9 26C-6 29 -1 29 1 26C5 28 8 24 6 20" strokeWidth="1.7" />

      {/* Sourcils */}
      <path d="M-31 -11C-26 -18 -17 -18 -11 -13C-17 -15 -25 -14 -30 -9Z" fill={CHEVEU} stroke="none" />
      <path d="M3 -13C10 -19 21 -18 26 -9C20 -14 11 -15 4 -11Z" fill={CHEVEU} stroke="none" />

      {/* Yeux */}
      {rire ? (
        <>
          <path d="M-29 1C-25 -6 -16 -6 -12 1C-17 3.5 -24 3.5 -29 1Z" fill={OEIL} strokeWidth="1.2" />
          <path d="M4 1C8 -6 18 -6 23 1C18 3.5 9 3.5 4 1Z" fill={OEIL} strokeWidth="1.2" />
          <circle cx="-20.5" cy="-1" r="3.7" fill="#2b1710" stroke="none" />
          <circle cx="13" cy="-1" r="3.8" fill="#2b1710" stroke="none" />
          <circle cx="-21.7" cy="-2.3" r="1.1" fill="#fff" stroke="none" />
          <circle cx="11.8" cy="-2.3" r="1.1" fill="#fff" stroke="none" />
          <path d="M-31 1C-26 -7 -16 -7 -11 1.500M3 1.500C8 -7 19 -7 24 1L27.5 -2" strokeWidth="2.5" />
          <path d="M-25 6.500C-22 7.8 -18 7.8 -15 6.500M8 6.500C12 7.8 16 7.8 19 6.5" stroke={PEAU_OMBRE} strokeWidth="1.2" />
          <path d="M-28 -6.500C-24 -10.5 -17 -10.5 -13 -6.500M6 -6.500C11 -10.5 19 -10.5 23 -6.5" stroke={PEAU_OMBRE} strokeWidth="1.3" />
        </>
      ) : (
        <>
          <path d="M-29 1C-25 -6 -16 -6 -12 1C-16 5 -25 5 -29 1Z" fill={OEIL} strokeWidth="1.2" />
          <path d="M4 1C8 -6 18 -6 23 1C18 5 9 5 4 1Z" fill={OEIL} strokeWidth="1.2" />
          <circle cx="-21.5" cy="0" r="4.2" fill="#2b1710" stroke="none" />
          <circle cx="12" cy="0" r="4.3" fill="#2b1710" stroke="none" />
          <circle cx="-22.8" cy="-1.6" r="1.2" fill="#fff" stroke="none" />
          <circle cx="10.7" cy="-1.6" r="1.2" fill="#fff" stroke="none" />
          <path d="M-31 0C-26 -7 -16 -7 -12 1M4 1C8 -7 19 -7 24 0L27.5 -3" strokeWidth="2.5" />
          <path d="M-28 -6C-24 -10 -17 -10 -13 -6M6 -6C11 -10 19 -10 23 -6" stroke={PEAU_OMBRE} strokeWidth="1.3" />
        </>
      )}

      {/* Bouche */}
      {rire ? (
        <>
          <path d="M-21 35C-14 31.5 -7 31 -3 32.500C1 31 9 31.5 16 34.500C13 47 5 50 -2.5 50C-10 50 -18 47 -21 35Z" fill={LEVRE_CLAIRE} strokeWidth="1.3" />
          <path d="M-18.5 36C-10 34.5 6 34.5 13.5 35.500C11 43 4 45 -2.5 45C-9 45 -16 43 -18.5 36Z" fill="#fff" strokeWidth="1.3" />
          <path d="M-21 35C-14 31.5 -7 31 -3 32.500C1 31 9 31.5 16 34.500C6 34 -10 34 -21 35Z" fill={LEVRE} strokeWidth="1" />
          <path d="M-24 34L-21 35M16 34.500L19 32.5" strokeWidth="1.8" />
          <path d="M-26 31C-27 33 -27 36 -26 38M20 30C21.5 32 21.5 35 21 37" stroke={PEAU_OMBRE} strokeWidth="1.5" />
        </>
      ) : (
        <>
          <path d="M-17 38C-12 35 -7 33 -4 35C0 33 6 35 12 37C6 40 -10 41 -17 38Z" fill={LEVRE} strokeWidth="1.2" />
          <path d="M-16 38.500C-10 41 6 40.5 11 37.500C8 46 2 48 -3 48C-8 48 -13 45 -16 38.500Z" fill={LEVRE_CLAIRE} strokeWidth="1.2" />
          <path d="M-9 43C-6 44.5 -2 44.5 1 43.5" stroke="#c77a6c" strokeWidth="1.8" />
          <path d="M-19 36.500L-17 38.500C-10 41 6 40.5 12 37L14.5 34.5" strokeWidth="1.8" />
        </>
      )}
    </g>
  );
}

/** Racines tirées en arrière, chignon haut, raies fines. */
function CoiffureEtudiante() {
  return (
    <g>
      <path d="M-20 -58C-32 -74 -20 -95 3 -95C27 -95 37 -76 25 -58Z" fill={CHEVEU} />
      <path d="M-22 -72C-14 -60 18 -58 30 -72M-20 -80C-6 -68 20 -70 29 -80M-12 -89C-2 -80 14 -80 23 -88" stroke="#000" strokeWidth="1.8" />
      <path
        d="M-20 -67C-8 -58 16 -57 27 -67M-22 -76C-10 -64 19 -64 30 -76M-17 -85C-4 -74 16 -75 27 -84M-7 -92C0 -87 10 -87 17 -91"
        stroke={CHEVEU_REFLET}
        strokeWidth="2.2"
        strokeDasharray="3 2.4"
      />
      <path
        d="M-37 6C-46 -30 -36 -64 2 -66C40 -64 48 -28 38 8C37 -8 34 -22 24 -32C8 -40 -14 -38 -27 -28C-34 -20 -36 -8 -37 6Z"
        fill={CHEVEU}
      />
      <path
        d="M-33 -16C-34 -36 -24 -54 -8 -62M-24 -29C-22 -42 -14 -54 -3 -62M-11 -35C-9 -46 -4 -56 2 -63M3 -36C5 -46 6 -56 6 -63M16 -34C19 -44 16 -56 10 -62M28 -26C32 -38 26 -54 14 -62M36 -10C41 -28 36 -50 20 -61"
        stroke={CHEVEU_REFLET}
        strokeWidth="1.9"
        strokeDasharray="3 2.2"
      />
      <path d="M-17 -60C-6 -55 12 -55 23 -59" stroke={ENCRE} strokeWidth="5.6" />
      <path d="M-17 -60C-6 -55 12 -55 23 -59" stroke={OR} strokeWidth="3" />
    </g>
  );
}

/** L'étudiante au travail, devant son ordinateur. */
export function FilleOrdinateur(props: Props) {
  return (
    <Base viewBox="0 0 360 300" {...props}>
      <circle cx="226" cy="150" r="126" fill="#fff" opacity="0.2" stroke="none" />

      {/* Nattes dans le dos */}
      <Natte d="M252 96C274 120 272 160 282 206" />
      <Natte d="M248 100C266 126 262 166 270 214" />
      <Natte d="M192 104C178 130 184 166 172 208" />

      {/* Cou */}
      <path d="M203 132V178C210 200 238 200 245 178V130Z" fill={PEAU} />
      <path d="M203 146C214 160 234 158 245 140V168C236 176 214 172 203 158Z" fill={PEAU_OMBRE} stroke="none" />

      {/* Tee-shirt clair */}
      <path d="M176 196L202 176C208 194 238 196 246 176L276 196L270 300H180Z" fill={PAPIER} />
      <path d="M202 176C206 198 240 200 246 176" strokeWidth="5.5" strokeLinecap="butt" stroke={PAPIER_OMBRE} />
      <path d="M200 178C206 202 242 204 248 178" strokeWidth="1.6" />
      <path d="M206 184C212 206 234 208 241 184" stroke={OR} strokeWidth="1.6" />
      <circle cx="224" cy="203" r="2.6" fill={OR} strokeWidth="1" />

      {/* Veste violette */}
      <path d="M112 300C112 252 122 216 152 203C170 195 188 189 199 180C196 214 204 256 208 300Z" fill={VIOLET} />
      <path d="M340 300C338 252 330 216 300 203C282 195 262 189 249 180C254 214 246 256 240 300Z" fill={VIOLET} />
      <path d="M340 300C338 252 330 216 300 203C296 201 291 199 286 197C304 222 310 262 308 300Z" fill={VIOLET_OMBRE} stroke="none" />
      <path d="M208 300C204 256 196 214 199 180C194 184 188 187 182 190C182 222 188 262 192 300Z" fill={VIOLET_OMBRE} stroke="none" />
      <path d="M199 180C190 187 180 191 172 194L178 224L190 220L204 246C200 222 197 200 199 180Z" fill={VIOLET_CLAIR} />
      <path d="M249 180C258 187 270 192 278 195L274 224L261 220L246 246C250 222 252 200 249 180Z" fill={VIOLET_CLAIR} />
      <path d="M112 300C112 252 122 216 152 203M340 300C338 252 330 216 300 203" />
      <path d="M146 240C142 258 142 276 144 296M310 238C314 254 315 268 314 280" strokeWidth="1.7" />

      <Natte d="M190 92C172 128 178 158 164 188C158 204 162 220 158 236" bague={[161, 214]} />
      <Natte d="M256 88C278 124 270 154 284 184C292 202 286 222 292 240" bague={[288, 212]} />

      {/* Tête légèrement penchée vers l'écran */}
      <g transform="translate(222 100) rotate(-5)">
        <VisageEtudiante />
        <CoiffureEtudiante />
      </g>

      {/* Table */}
      <path d="M44 274H366V306H44C28 306 28 274 44 274Z" fill={PAPIER} />
      <path d="M36 290H366V306H44C38 304 35 298 36 290Z" fill={PAPIER_OMBRE} stroke="none" />

      {/* Cahier, avant-bras et main au stylo */}
      <path d="M196 284L214 268H292L286 286Z" fill="#fff" strokeWidth="1.7" />
      <path d="M212 280H232M216 275H238" stroke={VIOLET} strokeWidth="1.5" />
      <path d="M338 262C344 280 336 288 318 288L268 286C262 280 262 268 268 263L312 254Z" fill={VIOLET} />
      <path d="M340 272C341 282 334 288 318 288L268 286C265 283 264 279 264 276C288 280 318 280 340 272Z" fill={VIOLET_OMBRE} stroke="none" />
      <path d="M338 262C344 280 336 288 318 288L268 286C262 280 262 268 268 263L312 254" />
      <path d="M268 264C260 261 252 260 246 263L236 270C233 273 236 277 240 276L236 280C236 284 241 285 244 283C250 286 260 286 267 284Z" fill={PEAU} strokeWidth="1.8" />
      <path d="M240 276L250 272M244 283L252 278" strokeWidth="1.5" />
      <path d="M229 283L250 250" stroke={ENCRE} strokeWidth="5" />
      <path d="M232 278L249 251.5" stroke={CORAIL} strokeWidth="2.6" />
      <path d="M246 263C241 266 240 270 243 271C247 271 250 268 253 266" fill={PEAU} strokeWidth="1.7" />

      {/* Ordinateur vu de dos */}
      <path d="M82 278L178 274L196 278C196 282 192 284 188 284H92C86 284 82 282 82 278Z" fill="#8f96a5" />
      <path d="M62 196C61 191 64 188 69 188L156 184C161 184 164 186 165 191L180 277L78 281Z" fill="#d5dae3" />
      <path d="M150 184H156C161 184 164 186 165 191L180 277L168 277.500Z" fill="#aeb5c3" stroke="none" />
      <path d="M69 188L156 184C161 184 164 186 165 191L180 277L78 281L62 196C61 191 64 188 69 188Z" />
      <path d="M112 226L122 220L132 225L122 231ZM116 229V235C120 238 125 238 128 234.500V227.5" fill={VIOLET} strokeWidth="1.3" />

      {/* Tasse */}
      <path d="M344 246C356 244 357 262 343 263" strokeWidth="4.5" />
      <path d="M316 238H346L343 272C342 277 320 277 319 272Z" fill={ARDOISE} />
      <path d="M322 243L324 268" stroke="#6c7185" strokeWidth="2.4" />
      <path d="M326 230C322 225 331 221 327 215M336 230C332 225 341 221 337 215" strokeWidth="1.6" opacity="0.6" />
    </Base>
  );
}

/** L'étudiant à lunettes, plongé dans son livre. */
export function GarconLivre(props: Props) {
  return (
    <Base viewBox="0 0 260 240" {...props}>
      <circle cx="134" cy="128" r="104" fill="#fff" opacity="0.2" stroke="none" />

      {/* Cou */}
      <path d="M108 116V166H162V114Z" fill={PEAU_OMBRE} />

      {/* Pull à col montant */}
      <path d="M22 246C24 200 36 176 66 166C84 160 98 156 106 148C114 164 154 164 163 148C172 156 186 160 204 166C234 176 246 200 248 246Z" fill={PAPIER} />
      <path d="M248 246C246 200 234 176 204 166C200 165 196 163 192 162C212 184 218 214 218 246Z" fill={PAPIER_OMBRE} stroke="none" />
      <path d="M248 246C246 200 234 176 204 166" />
      <path d="M104 146C102 136 104 130 107 128C118 142 150 142 162 128C166 131 167 138 165 146C156 166 114 166 104 146Z" fill={PAPIER} />
      <path d="M112 142L115 152M122 146L124 157M135 148V159M147 146L145 157M157 141L154 152" stroke={PAPIER_OMBRE} strokeWidth="2.2" />

      {/* Tête */}
      <g transform="translate(134 78) rotate(3)">
        <path d="M-36 -2C-43 -6 -45 3 -43 11C-41 18 -37 20 -33 17Z" fill={PEAU} strokeWidth="1.8" />
        <path d="M37 -2C44 -6 46 3 44 11C42 18 38 20 34 17Z" fill={PEAU_OMBRE} strokeWidth="1.8" />
        <path
          d="M-36 -24C-39 0 -38 16 -35 30C-32 46 -18 62 0 62C18 62 32 46 35 30C38 16 39 0 36 -24C32 -50 -32 -50 -36 -24Z"
          fill={PEAU}
        />
        <g stroke="none">
          <path d="M36 -24C39 0 38 16 35 30C32 46 18 62 0 62C12 56 22 44 24 30C27 18 31 8 30 -6C29 -18 29 -28 32 -36C34 -32 35 -28 36 -24Z" fill={PEAU_OMBRE} />
          <path d="M-28 -28C-20 -36 -6 -38 4 -35C-6 -31 -20 -26 -28 -18Z" fill={PEAU_LUMIERE} opacity="0.75" />
          <path d="M-32 16C-28 12 -21 13 -18 17C-20 23 -26 25 -30 24Z" fill={PEAU_LUMIERE} opacity="0.7" />
          <path d="M-4 0C-5 8 -7 14 -6 20C-3 22 -1 21 0 19C-2 12 -1 6 -1 0Z" fill={PEAU_LUMIERE} opacity="0.85" />
          <path d="M3 -2C3 8 4 14 8 20C11 24 8 28 4 27C1 20 0 8 1 -2Z" fill={PEAU_OMBRE} opacity="0.7" />
          {/* Barbe courte et moustache */}
          <path
            transform="scale(0.95 0.97)"
            d="M-36 14C-34 24 -30 31 -23 33C-17 32 -12 29 -6 30.500C-2 32 4 32 8 30.500C14 29 19 32 24 33C31 31 34 24 36 14C38 30 34 46 22 56C10 66 -10 66 -22 56C-34 46 -38 30 -36 14Z"
            fill={CHEVEU}
            opacity="0.2"
          />
          <path d="M-15 35.500C-10 31 -4 31 1 32.500C6 31 12 31 17 35.500C11 34.5 -9 34.5 -15 35.500Z" fill={CHEVEU} opacity="0.75" />
          <path d="M-8 53C-4 50.5 6 50.5 10 53C10 59 5 62 1 62C-3 62 -8 59 -8 53Z" fill={CHEVEU} opacity="0.7" />
        </g>
        <path d="M-12 22C-14 27 -10 29 -7 27.500C-3 31 4 31 7 27.500C11 29 14 26 12 21" strokeWidth="1.7" />
        {/* Bouche */}
        <path d="M-13 39C-8 36.5 -3 35.5 1 37C5 35.5 10 36.5 15 38.500C9 41 -7 41.5 -13 39Z" fill={LEVRE} strokeWidth="1.1" />
        <path d="M-12 39.500C-7 41.5 9 41 14 39C11 46 5 47 1 47C-4 47 -9 45.5 -12 39.500Z" fill={LEVRE_CLAIRE} strokeWidth="1.1" />
        <path d="M-15 38L-13 39.300C-7 41.5 9 41 15 38.500L17 36.5" strokeWidth="1.7" />
        {/* Regard baissé vers le livre */}
        <path d="M-30 2C-26 -4 -17 -4 -12 2C-17 6 -26 6 -30 2Z" fill={OEIL} strokeWidth="1.2" />
        <path d="M11 2C16 -4 25 -4 29 2C25 6 16 6 11 2Z" fill={OEIL} strokeWidth="1.2" />
        <circle cx="-20" cy="2.5" r="3.9" fill="#2b1710" stroke="none" />
        <circle cx="19" cy="2.5" r="3.9" fill="#2b1710" stroke="none" />
        <path d="M-31 2C-26 -5 -17 -5 -11 2M10 2C16 -5 25 -5 30 2" strokeWidth="2.4" />
        <path d="M-33 -12C-27 -18 -17 -17 -10 -12C-17 -13 -26 -13 -32 -8Z" fill={CHEVEU} stroke="none" />
        <path d="M10 -12C17 -17 27 -18 33 -12L32 -8C26 -13 17 -13 10 -12Z" fill={CHEVEU} stroke="none" />
        {/* Lunettes fines */}
        <path
          d="M-36 -5C-30 -8 -14 -8 -7 -5C-6 6 -10 14 -21 14C-32 14 -36 6 -36 -5ZM7 -5C14 -8 30 -8 36 -5C36 6 32 14 21 14C10 14 6 6 7 -5Z"
          fill="#fff"
          fillOpacity="0.06"
          stroke={ENCRE}
          strokeWidth="2.4"
        />
        <path d="M-7 -3C-3 -6 3 -6 7 -3M-36 -3L-40 -1M36 -3L41 -1" strokeWidth="2.4" />
        <path d="M-31 -2L-25 -3M13 -2L19 -3" stroke="#fff" strokeWidth="1.6" opacity="0.8" />
        {/* Coupe courte, dégradé sur les tempes */}
        <path d="M-36.5 2C-38 -12 -38 -24 -34 -34L-27 -32C-31 -20 -33 -8 -33.5 2ZM36.5 2C38 -12 38 -24 34 -34L27 -32C31 -20 33 -8 33.5 2Z" fill={CHEVEU} opacity="0.75" stroke="none" />
        <path
          d="M-38 -18C-44 -36 -38 -50 -30 -56C-24 -66 -10 -70 0 -69C12 -71 26 -66 32 -56C40 -49 44 -36 38 -18C36 -26 33 -31 29 -33C12 -38 -12 -38 -29 -33C-33 -31 -36 -26 -38 -18Z"
          fill={CHEVEU}
        />
        <path
          d="M-31 -42C-29 -46 -25 -46 -24 -42M-25 -52C-23 -56 -18 -56 -17 -52M-18 -43C-16 -47 -11 -47 -10 -43M-12 -58C-10 -62 -5 -62 -4 -58M-6 -48C-4 -52 1 -52 2 -48M4 -60C6 -64 11 -63 12 -59M8 -44C10 -48 15 -48 16 -44M15 -54C17 -58 22 -57 23 -53M23 -43C25 -47 30 -46 31 -42"
          stroke={CHEVEU_REFLET}
          strokeWidth="2"
        />
      </g>

      {/* Manches */}
      <path d="M22 246C24 216 30 196 42 184C54 196 62 212 66 230V246Z" fill={PAPIER} />
      <path d="M248 246C246 216 240 196 228 184C216 196 208 212 204 230V246Z" fill={PAPIER_OMBRE} />

      {/* Livre ouvert, couverture vers nous */}
      <path d="M50 184C80 176 114 178 135 190C156 178 190 176 220 184V194H50Z" fill={PAPIER} strokeWidth="1.7" />
      <path d="M62 186C88 181 114 184 135 194C156 184 182 181 208 186" strokeWidth="1.4" />
      <path d="M44 189C78 182 112 186 135 199V250H48Z" fill={VIOLET} />
      <path d="M226 189C192 182 158 186 135 199V250H222Z" fill={VIOLET_OMBRE} />
      <path d="M135 199V250" strokeWidth="3.4" />
      <path d="M80 206C92 205 104 207 114 211M80 215C88 214.5 96 215.5 104 218" stroke={OR} strokeWidth="2.6" />

      {/* Doigts sur les bords du livre */}
      <g fill={PEAU} strokeWidth="1.7">
        <path d="M30 206C32 198 42 196 48 198L62 201C67 203 66 210 61 210L50 209Z" />
        <path d="M29 215C31 207 42 206 48 207L64 210C69 212 68 219 63 219L50 218Z" />
        <path d="M30 224C32 216 42 215 48 216L63 219C68 221 67 228 62 228L50 227Z" />
        <path d="M33 233C35 225 42 224 48 225L59 228C64 230 63 236 58 236L44 237Z" />
      </g>
      <g fill={PEAU_OMBRE} strokeWidth="1.7">
        <path d="M240 206C238 198 228 196 222 198L208 201C203 203 204 210 209 210L220 209Z" />
        <path d="M241 215C239 207 228 206 222 207L206 210C201 212 202 219 207 219L220 218Z" />
        <path d="M240 224C238 216 228 215 222 216L207 219C202 221 203 228 208 228L220 227Z" />
        <path d="M237 233C235 225 228 224 222 225L211 228C206 230 207 236 212 236L226 237Z" />
      </g>
    </Base>
  );
}

/** L'étudiante montre sa copie : 18 sur 20, ou la note qu'on lui donne. */
export function EleveFete({ note = 18, ...props }: Props & { note?: number }) {
  return (
    <Base viewBox="0 0 260 250" {...props}>
      <circle cx="142" cy="136" r="108" fill="#fff" opacity="0.18" stroke="none" />

      <Natte d="M168 92C186 116 182 150 190 192" />
      <Natte d="M112 96C98 122 104 156 94 196" />

      {/* Cou */}
      <path d="M120 124V170C126 190 154 190 161 170V122Z" fill={PEAU} />
      <path d="M120 138C130 152 150 150 161 132V160C152 168 130 164 120 150Z" fill={PEAU_OMBRE} stroke="none" />

      {/* Tee-shirt */}
      <path d="M94 188L119 168C126 186 154 188 162 168L190 188L186 256H98Z" fill={PAPIER} />
      <path d="M119 168C124 190 156 192 162 168" strokeWidth="5.5" strokeLinecap="butt" stroke={PAPIER_OMBRE} />
      <path d="M117 170C124 194 158 196 164 170" strokeWidth="1.6" />
      <path d="M124 176C130 198 150 200 157 176" stroke={OR} strokeWidth="1.6" />
      <circle cx="140" cy="194" r="2.6" fill={OR} strokeWidth="1" />

      {/* Bras levé, poing serré */}
      <path d="M190 192C206 178 212 152 211 118L245 114C252 156 246 206 214 240Z" fill={VIOLET} />
      <path d="M234 115L245 114C252 156 246 206 214 240L206 230C232 200 240 158 234 115Z" fill={VIOLET_OMBRE} stroke="none" />
      <path d="M190 192C206 178 212 152 211 118L245 114C252 156 246 206 214 240" />
      <path d="M212 146C220 150 228 150 234 147M208 166C214 170 220 171 226 169" strokeWidth="1.6" />
      <path d="M208 104H246V119C234 124 220 124 209 121Z" fill={VIOLET_CLAIR} />
      <path d="M212 104C206 94 204 82 208 74C210 66 217 64 221 67C224 62 231 62 234 66C238 64 243 66 244 71C249 72 250 78 249 84C249 92 247 99 243 104Z" fill={PEAU} />
      <path d="M243 104C247 99 249 92 249 84C250 78 249 72 244 71C246 84 243 96 236 104Z" fill={PEAU_OMBRE} stroke="none" />
      <path d="M221 67V80M234 66V80M244 71V82" strokeWidth="1.7" />
      <path d="M207 84C214 80 226 80 232 85C234 90 230 94 224 93C218 92 214 94 212 98" fill={PEAU} strokeWidth="1.7" />

      {/* Veste */}
      <path d="M34 256C36 222 46 204 72 194C90 187 106 181 116 172C113 204 118 230 122 256Z" fill={VIOLET} />
      <path d="M222 256C222 222 216 200 200 192C188 186 174 181 165 172C169 204 164 230 158 256Z" fill={VIOLET} />
      <path d="M222 256C222 222 216 200 200 192L190 188C200 210 204 232 202 256Z" fill={VIOLET_OMBRE} stroke="none" />
      <path d="M222 256C222 222 216 200 200 192" />
      <path d="M116 172C107 179 98 183 90 186L95 214L107 210L120 236C116 212 114 192 116 172Z" fill={VIOLET_CLAIR} />
      <path d="M165 172C174 179 184 184 191 187L188 214L176 210L161 236C166 212 168 192 165 172Z" fill={VIOLET_CLAIR} />

      <Natte d="M108 90C92 120 102 148 92 176C87 192 91 206 88 220" bague={[89, 202]} />
      <Natte d="M172 88C194 118 186 146 196 174C201 188 197 204 200 218" bague={[199, 192]} />

      {/* Tête */}
      <g transform="translate(140 98) rotate(4) scale(0.96)">
        <VisageEtudiante rire />
        <CoiffureEtudiante />
      </g>

      {/* Avant-bras gauche, main derrière la copie */}
      <path d="M22 256L40 212L74 220L82 256Z" fill={VIOLET} />
      <path d="M62 217L74 220L82 256H66Z" fill={VIOLET_OMBRE} stroke="none" />
      <path d="M36 220L41 204L78 212L76 230Z" fill={VIOLET_CLAIR} />
      <path d="M42 206C40 196 42 186 48 182H72C78 188 78 200 75 212Z" fill={PEAU_OMBRE} />

      {/* Copie notée */}
      <g transform="rotate(-7 50 150)">
        <path d="M12 104H68L82 118V198H12Z" fill="#fff" />
        <path d="M68 104V118H82Z" fill={PAPIER_OMBRE} strokeWidth="1.6" />
        <path d="M20 184H40M20 176H46M62 132H74M62 141H74M62 150H74" stroke="#c4bbab" strokeWidth="2" />
        <path d="M19 146H51" stroke={CORAIL_OMBRE} strokeWidth="2.4" />
        <g className="note-main" fill={CORAIL_OMBRE} stroke="none" textAnchor="middle">
          <text x="35" y="140" fontSize="33">
            {note}
          </text>
          <text x="35" y="170" fontSize="28">
            20
          </text>
        </g>
      </g>
      <path d="M48 207C46 198 50 184 56 176C60 171 67 174 66 180C64 188 66 198 70 211Z" fill={PEAU} strokeWidth="1.8" />
      <path d="M57 180C58 177 62 177 62 180" stroke={PEAU_LUMIERE} strokeWidth="1.6" />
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
