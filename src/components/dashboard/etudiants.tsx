import type { SVGProps } from "react";

/**
 * Dessins d'élèves du tableau de bord.
 *
 * Trois scènes dessinées à l'encre, façon bande dessinée : personnages cadrés
 * à mi-corps, trait souple, aplats francs avec une ombre, objets du quotidien
 * d'un élève. L'héroïne aux tresses travaille puis fête sa note ; son camarade
 * à lunettes révise dans son livre. Les couleurs sont fixes (indépendantes du
 * thème) : les fiches colorées qui les portent ne changent pas non plus.
 * Purement décoratives : `aria-hidden` et non focusables.
 *
 * Tout est en SVG dans la page : quelques kilo-octets, net sur tous les écrans,
 * et rien à télécharger en plus quand le réseau est faible.
 */

const ENCRE = "#17110d";
const PEAU = "#a56a46";
const PEAU_OMBRE = "#86502f";
const JOUE = "#d9705a";
const CHEVEU = "#1d1613";
const CHEVEU_REFLET = "#6a5347";
const VIOLET = "#7c6cf0";
const VIOLET_OMBRE = "#5a4bcb";
const VIOLET_CLAIR = "#9d91fa";
const JAUNE = "#ffd84d";
const CORAIL = "#f4604f";
const CORAIL_OMBRE = "#cf4335";
const MENTHE = "#7fe3c3";
const MENTHE_OMBRE = "#4fbf9c";
const PAPIER = "#fffaf0";
const PAPIER_OMBRE = "#e4dccb";

type Props = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: Props) {
  return (
    <svg
      fill="none"
      stroke={ENCRE}
      strokeWidth="3.4"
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

/**
 * Une tresse : des mailles qui suivent une courbe (points de Bézier cubique),
 * de plus en plus fines, terminées par une perle.
 */
function Tresse({
  points,
  mailles = 9,
  largeur = 8,
  perle = JAUNE,
}: {
  points: [number, number][];
  mailles?: number;
  largeur?: number;
  perle?: string;
}) {
  const [a, b, c, d] = points;
  const position = (t: number) => {
    const u = 1 - t;
    const axe = (i: 0 | 1) =>
      u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i];
    return [axe(0), axe(1)] as const;
  };
  const arrondi = (n: number) => Math.round(n * 10) / 10;
  return (
    <g>
      {Array.from({ length: mailles }, (_, i) => {
        const [x, y] = position((i + 0.5) / mailles);
        const [x2, y2] = position((i + 0.6) / mailles);
        const angle = arrondi((Math.atan2(y2 - y, x2 - x) * 180) / Math.PI);
        const l = arrondi(largeur * (1 - (i / mailles) * 0.35));
        return (
          <g key={i} transform={`translate(${arrondi(x)} ${arrondi(y)}) rotate(${angle})`}>
            <ellipse rx={arrondi(l * 0.95)} ry={arrondi(l * 0.78)} fill={CHEVEU} strokeWidth="2" />
            <path
              d={`M${arrondi(-l * 0.4)} ${arrondi(-l * 0.35)}L${arrondi(l * 0.25)} ${i % 2 ? arrondi(l * 0.25) : 0}`}
              stroke={CHEVEU_REFLET}
              strokeWidth="1.8"
            />
          </g>
        );
      })}
      <circle cx={d[0]} cy={d[1]} r={arrondi(largeur * 0.62)} fill={perle} strokeWidth="2.4" />
    </g>
  );
}

/** Étincelle à quatre branches. */
function Eclat({ x, y, r, fill = PAPIER }: { x: number; y: number; r: number; fill?: string }) {
  const c = r * 0.24;
  return (
    <path
      transform={`translate(${x} ${y})`}
      d={`M0 ${-r}L${c} ${-c}L${r} 0L${c} ${c}L0 ${r}L${-c} ${c}L${-r} 0L${-c} ${-c}Z`}
      fill={fill}
      strokeWidth="2.6"
    />
  );
}

/** L'héroïne aux tresses, joue dans la main, devant son ordinateur. */
export function FilleOrdinateur(props: Props) {
  return (
    <Base viewBox="0 0 360 300" {...props}>
      {/* Tresses dans le dos */}
      <Tresse points={[[238, 96], [272, 120], [270, 170], [284, 214]]} mailles={12} largeur={9} />
      <Tresse points={[[232, 104], [256, 130], [250, 176], [262, 222]]} mailles={12} largeur={9} perle={CORAIL} />

      {/* Capuche, cou, sweat */}
      <path d="M156 190C150 166 174 152 200 152C228 152 248 166 240 190C236 220 164 220 156 190Z" fill={VIOLET_OMBRE} />
      <path d="M181 140V190C188 206 212 204 217 188V138Z" fill={PEAU} />
      <path d="M182 158C194 166 208 162 217 150V168C206 178 192 176 182 168Z" fill={PEAU_OMBRE} stroke="none" />
      <path
        d="M118 300C118 240 132 200 160 186C170 206 186 214 200 214C216 214 232 204 240 185C272 198 290 236 292 300Z"
        fill={VIOLET}
      />
      <path d="M166 226C158 240 156 256 160 272" strokeWidth="2.6" />
      <path
        d="M160 186C158 204 180 224 200 225C222 224 244 204 240 185C234 200 216 211 200 211C184 211 166 202 160 186Z"
        fill={VIOLET_CLAIR}
      />
      <path d="M188 222C186 234 187 242 189 250M212 222C214 232 213 240 210 247" stroke={PAPIER} strokeWidth="3.6" />

      {/* Tête */}
      <g transform="rotate(7 196 150)">
        <circle cx="216" cy="34" r="25" fill={CHEVEU} />
        <path d="M199 30C204 18 220 14 230 22M202 42C212 46 226 42 232 32M208 32C212 26 220 26 222 32" stroke={CHEVEU_REFLET} strokeWidth="2.4" />
        <path
          d="M152 104C146 66 172 46 202 46C238 46 256 74 250 108C248 122 242 130 234 132L168 104Z"
          fill={CHEVEU}
        />
        <path
          d="M155 98C151 110 151 120 155 131C160 148 174 158 188 158C208 157 226 146 232 126C237 105 230 88 212 79C190 75 166 80 155 98Z"
          fill={PEAU}
        />
        <path d="M186 157C208 157 226 146 232 126C234 116 233 106 230 98C228 122 212 146 186 157Z" fill={PEAU_OMBRE} stroke="none" />
        {/* Nattes plaquées */}
        <path
          d="M151 106C147 68 172 46 202 46C228 46 244 60 249 82C250 100 244 112 236 116C234 98 226 86 212 80C190 77 164 84 151 106Z"
          fill={CHEVEU}
        />
        <path
          d="M160 88C166 72 180 60 198 54M176 82C182 70 192 62 206 56M194 78C198 68 206 62 216 58M212 79C214 70 220 64 228 60M226 90C230 80 234 74 240 70"
          stroke={CHEVEU_REFLET}
          strokeWidth="2.2"
        />
        <path d="M194 52C204 60 224 60 236 54" strokeWidth="9.5" />
        <path d="M195 52C204 59.5 224 59.5 235 54" stroke={JAUNE} strokeWidth="4.6" />
        {/* Oreille et créole */}
        <path d="M233 108C242 104 247 112 244 121C242 129 235 132 231 128Z" fill={PEAU} />
        <circle cx="240" cy="139" r="7.5" stroke={ENCRE} strokeWidth="5.4" />
        <circle cx="240" cy="139" r="7.5" stroke={JAUNE} strokeWidth="2.6" />
        {/* Visage */}
        <path d="M159 104C163 99 169 99 173 102M189 101C195 96 203 97 208 102" strokeWidth="3.6" />
        <path d="M160 115C163 110 171 110 174 115M190 115C194 109 203 109 207 115" strokeWidth="3.8" />
        <path d="M160 115L156.5 112M207 115L211 111.5" strokeWidth="2.6" />
        <ellipse cx="166" cy="117.5" rx="3.4" ry="4.6" fill={ENCRE} stroke="none" />
        <ellipse cx="197" cy="117.5" rx="3.6" ry="4.8" fill={ENCRE} stroke="none" />
        <circle cx="165" cy="115.8" r="1.2" fill={PAPIER} stroke="none" />
        <circle cx="196" cy="115.8" r="1.2" fill={PAPIER} stroke="none" />
        <path d="M178 116C175 122 172 127 177 129C179 130 181 129 182 128" strokeWidth="2.8" />
        <path d="M170 139C177 146 189 145 195 137" strokeWidth="3.2" />
        <path d="M195 137L198 135" strokeWidth="2.6" />
        <ellipse cx="205" cy="131" rx="8" ry="4.5" fill={JOUE} opacity="0.550" stroke="none" />
        <ellipse cx="159" cy="131" rx="4.5" ry="4" fill={JOUE} opacity="0.550" stroke="none" />
      </g>

      {/* Bras replié, joue dans la main */}
      <path d="M222 186L248 166C278 190 304 226 314 272H262C258 238 244 208 222 186Z" fill={VIOLET} />
      <path d="M262 184C286 206 304 238 310 272H294C288 240 274 210 252 188Z" fill={VIOLET_OMBRE} stroke="none" />
      <path d="M248 166C278 190 304 226 314 272" />
      <path d="M248 232C258 230 266 224 270 218M262 252C272 250 282 244 286 236" strokeWidth="2.6" />
      <path
        d="M206 160C204 150 211 144 219 148L222 144C228 139 235 142 236 147C242 146 247 150 246 156C250 162 249 168 246 172L226 188C214 182 208 172 206 160Z"
        fill={PEAU}
      />
      <path d="M219 148C222 152 223 157 222 161M236 147C234 151 233 155 234 159M246 156C242 158 240 161 240 165" strokeWidth="2.4" />
      <path d="M218 184L250 160L258 170L227 195Z" fill={VIOLET_CLAIR} />

      {/* Table */}
      <path d="M22 270H370V312H22C-2 312 -2 270 22 270Z" fill={PAPIER} />
      <path d="M8 285H360V302H14C7 298 5 291 8 285Z" fill={PAPIER_OMBRE} stroke="none" />

      {/* Bras posé sur le clavier */}
      <path d="M146 256C150 250 166 249 176 253C184 256 188 262 184 266L148 268C143 265 143 260 146 256Z" fill={PEAU} />
      <path d="M170 258C175 259 179 261 182 264M163 259C168 261 172 263 174 266" strokeWidth="2.2" />

      {/* Ordinateur */}
      <path d="M54 262L148 256L212 264C214 270 210 274 204 274L74 281C62 281 54 272 54 262Z" fill="#b9c0cd" />
      <path d="M34 176C33 170 36 167 42 166L120 159C126 159 129 161 130 167L148 256L54 264Z" fill="#e6eaf1" />
      <path d="M122 160C127 160 129 162 130 167L148 256L136 257L116 160Z" fill="#c5ccd8" stroke="none" />
      <path d="M34 176C33 170 36 167 42 166L120 159C126 159 129 161 130 167L148 256L54 264Z" />
      <Eclat x={90} y={211} r={13} fill={VIOLET} />

      {/* Cahier et stylo */}
      <path d="M216 280L258 269L318 278L282 296Z" fill={PAPIER} />
      <path d="M216 280L258 269L276 293L230 304Z" fill={JAUNE} />
      <path d="M232 282L254 276M238 289L260 283" strokeWidth="2.4" />
      <path d="M274 276L300 280M280 283L298 286" stroke={VIOLET} strokeWidth="2.2" />

      {/* Tasse */}
      <path d="M344 238C356 236 358 254 343 256" strokeWidth="6" />
      <path d="M318 230H346L343 268C342 273 322 273 321 268Z" fill={MENTHE} />
      <path d="M338 232H345L342 268C341 271 336 272 333 272Z" fill={MENTHE_OMBRE} stroke="none" />
      <path d="M318 230H346L343 268C342 273 322 273 321 268Z" />
      <path d="M327 220C322 214 332 210 327 203M338 220C333 214 343 210 338 203" strokeWidth="2.6" />

      {/* Étincelles */}
      <Eclat x={122} y={92} r={13} />
      <Eclat x={98} y={126} r={7} />
      <Eclat x={300} y={92} r={10} />
      <path d="M316 134L321 129M326 144L333 143" />
    </Base>
  );
}

/** Le camarade à lunettes, plongé dans son livre. */
export function GarconLivre(props: Props) {
  return (
    <Base viewBox="0 0 260 240" {...props}>
      {/* Bulle : une idée */}
      <path
        d="M14 46C14 28 28 16 46 16C64 16 78 28 78 46C78 58 72 67 62 72L66 86L50 76C28 78 14 64 14 46Z"
        fill={PAPIER}
      />
      <path d="M37 44C37 37 41 33 46.5 33C52 33 56 37 56 43C56 48 52 50 51 55H42C41 50 37 49 37 44Z" fill={JAUNE} strokeWidth="2.8" />
      <path d="M43 60H50M46.5 27V24M31 34L28.5 32M62 34L64.5 32" strokeWidth="2.6" />

      {/* Capuche, cou, sweat crème */}
      <path d="M90 168C86 148 108 138 134 138C160 138 180 148 174 168C168 194 98 194 90 168Z" fill={PAPIER_OMBRE} />
      <path d="M114 134V166C120 182 146 182 152 166V132Z" fill={PEAU_OMBRE} />
      <path
        d="M40 246C42 200 58 174 92 164C102 184 118 192 134 192C150 192 166 182 174 163C208 174 224 202 226 246Z"
        fill={PAPIER}
      />
      <path d="M200 184C214 200 218 222 218 246H198C200 224 198 204 188 180Z" fill={PAPIER_OMBRE} stroke="none" />
      <path
        d="M92 164C92 182 112 202 134 203C156 202 176 182 174 163C168 178 150 188 134 188C118 188 100 180 92 164Z"
        fill={CORAIL}
      />

      {/* Tête */}
      <g transform="rotate(-5 132 140)">
        <path d="M170 100C180 95 186 104 183 114C181 123 173 126 168 121Z" fill={PEAU} />
        <path
          d="M95 88C90 106 93 124 100 135C108 148 122 154 134 153C153 152 167 139 171 119C174 101 172 86 164 74C144 60 106 64 95 88Z"
          fill={PEAU}
        />
        <path d="M136 153C154 152 167 139 171 119C173 108 172 98 170 90C168 118 158 140 136 153Z" fill={PEAU_OMBRE} stroke="none" />
        {/* Cheveux : dégradé court et petites vanilles sur le dessus */}
        <path
          d="M92 98C84 62 106 36 136 36C168 36 186 62 175 104C172 104 169 98 167 90C158 82 148 80 138 82C122 78 106 80 98 88Z"
          fill={CHEVEU}
        />
        {(
          [
            [93, 70, -72],
            [97, 56, -52],
            [106, 45, -36],
            [118, 37, -20],
            [132, 33, -4],
            [147, 35, 14],
            [160, 43, 32],
            [170, 55, 50],
            [175, 69, 70],
            [106, 66, -40],
            [117, 55, -24],
            [131, 50, -4],
            [146, 53, 16],
            [159, 63, 36],
            [122, 71, -16],
            [140, 69, 8],
          ] as const
        ).map(([x, y, angle]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${angle})`}>
            <rect x="-6" y="-9" width="12" height="18" rx="6" fill={CHEVEU} strokeWidth="2" />
            <path d="M-2.5 -4L2.5 -6M-2.5 1L2.5 -1" stroke={CHEVEU_REFLET} strokeWidth="1.8" />
          </g>
        ))}
        {/* Crayon sur l'oreille */}
        <g transform="rotate(-32 176 98)">
          <path d="M172 91H212V101H172Z" fill={JAUNE} strokeWidth="2.8" />
          <path d="M204 91H212V101H204Z" fill={CORAIL} strokeWidth="2.8" />
        </g>
        <path d="M170 100C180 95 186 104 183 114C181 123 173 126 169 121" fill={PEAU} />
        {/* Lunettes et regard */}
        <circle cx="112" cy="107" r="15" fill={PAPIER} fillOpacity="0.3" strokeWidth="4" />
        <circle cx="146" cy="107" r="15" fill={PAPIER} fillOpacity="0.3" strokeWidth="4" />
        <path d="M127 105C129 103 130 103 131 105M161 104L172 101" strokeWidth="4" />
        <path d="M102 87C107 83 114 83 119 86M139 86C145 82 153 83 158 88" strokeWidth="3.8" />
        <ellipse cx="111" cy="110" rx="3.5" ry="4.6" fill={ENCRE} stroke="none" />
        <ellipse cx="144" cy="110" rx="3.5" ry="4.6" fill={ENCRE} stroke="none" />
        <circle cx="110" cy="108.3" r="1.2" fill={PAPIER} stroke="none" />
        <circle cx="143" cy="108.3" r="1.2" fill={PAPIER} stroke="none" />
        <path d="M127 112C124 119 122 123 127 125C129 126 131 125 132 124" strokeWidth="2.8" />
        <path d="M116 133C123 141 137 140 143 132" strokeWidth="3.2" />
        <ellipse cx="152" cy="129" rx="7" ry="4" fill={JOUE} opacity="0.5" stroke="none" />
        <ellipse cx="103" cy="129" rx="5" ry="4" fill={JOUE} opacity="0.5" stroke="none" />
      </g>

      {/* Livre ouvert, couverture vers nous */}
      <path d="M58 186C82 178 112 180 132 192C152 180 184 178 208 186V196H58Z" fill={PAPIER} />
      <path d="M70 187C92 183 114 186 132 196C150 186 174 183 196 187" strokeWidth="2.2" />
      <path d="M52 190C80 184 112 188 132 200V252H52Z" fill={VIOLET} />
      <path d="M214 190C186 184 152 188 132 200V252H214Z" fill={VIOLET} />
      <path d="M214 190C204 188 194 187 184 187V252H214Z" fill={VIOLET_OMBRE} stroke="none" />
      <path d="M214 190C186 184 152 188 132 200V252H214Z" />
      <path d="M72 206C86 204 100 206 112 211M72 218C82 217 92 218 100 221" stroke={JAUNE} strokeWidth="4" />

      {/* Mains */}
      <path d="M36 208C38 198 48 196 54 200L66 204C71 206 70 213 64 213L70 216C74 219 71 225 66 224L68 227C71 231 67 236 62 234L50 236C38 234 33 220 36 208Z" fill={PEAU} />
      <path d="M54 210L64 213M54 220L66 224" strokeWidth="2.4" />
      <path d="M230 208C228 198 218 196 212 200L200 204C195 206 196 213 202 213L196 216C192 219 195 225 200 224L198 227C195 231 199 236 204 234L216 236C228 234 233 220 230 208Z" fill={PEAU} />
      <path d="M212 210L202 213M212 220L200 224" strokeWidth="2.4" />

      <Eclat x={222} y={62} r={11} fill={JAUNE} />
      <path d="M212 34L216 40M236 40L231 45M240 88L233 86" />
    </Base>
  );
}

/** L'héroïne aux tresses fête sa note : 18 sur 20, ou celle qu'on lui donne. */
export function EleveFete({ note = 18, ...props }: Props & { note?: number }) {
  return (
    <Base viewBox="0 0 260 250" {...props}>
      {/* Tresses qui volent */}
      <Tresse points={[[92, 92], [58, 96], [48, 122], [22, 118]]} mailles={10} largeur={8.5} />
      <Tresse points={[[94, 106], [70, 118], [66, 142], [42, 146]]} mailles={9} largeur={8.5} perle={MENTHE} />
      <Tresse points={[[156, 100], [176, 112], [172, 132], [188, 146]]} mailles={7} largeur={8.5} perle={MENTHE} />

      {/* Capuche, cou */}
      <path d="M84 188C78 166 102 156 126 156C152 156 172 166 166 188C160 214 92 214 84 188Z" fill={VIOLET_OMBRE} />
      <path d="M108 146V186C114 202 140 202 146 186V144Z" fill={PEAU_OMBRE} />

      {/* Bras levé */}
      <path d="M158 188C178 166 188 130 190 84L224 86C228 140 220 196 194 232Z" fill={VIOLET} />
      <path d="M214 92L224 90C228 140 220 196 194 232L188 222C210 188 216 142 214 92Z" fill={VIOLET_OMBRE} stroke="none" />
      <path d="M224 86C228 140 220 196 194 232" />
      <path d="M190 124C198 128 206 128 212 124M184 148C190 152 196 153 202 151" strokeWidth="2.6" />
      <path d="M187 72H227V88H187Z" fill={VIOLET_CLAIR} />
      <path
        d="M190 72C184 60 184 46 188 38C190 32 197 31 200 35C202 29 210 28 212 33C215 29 222 30 223 36C229 36 231 42 230 48C230 58 228 66 224 72Z"
        fill={PEAU}
      />
      <path d="M200 35V47M212 33V46M223 36V48M190 54C198 50 208 51 212 56C208 62 200 62 194 62" strokeWidth="2.6" />

      {/* Sweat */}
      <path
        d="M52 256C52 216 62 194 84 184C94 204 110 212 126 212C142 212 158 202 166 184C190 196 202 220 202 256Z"
        fill={VIOLET}
      />
      <path d="M182 196C196 212 200 232 200 256H180C184 236 184 216 172 194Z" fill={VIOLET_OMBRE} stroke="none" />
      <path d="M166 184C190 196 202 220 202 256" />
      <path
        d="M84 184C84 202 104 222 126 223C148 222 168 202 166 184C160 198 142 209 126 209C110 209 92 200 84 184Z"
        fill={VIOLET_CLAIR}
      />
      <path d="M114 220C112 232 113 240 115 248M138 220C140 230 139 238 136 246" stroke={PAPIER} strokeWidth="3.6" />

      {/* Tête renversée de joie */}
      <g transform="rotate(-8 126 150)">
        <circle cx="122" cy="32" r="24" fill={CHEVEU} />
        <path d="M106 28C110 16 126 12 136 20M108 40C118 44 132 40 138 30M114 30C118 24 126 24 128 30" stroke={CHEVEU_REFLET} strokeWidth="2.4" />
        <path d="M103 52C112 60 132 60 141 52" stroke={JAUNE} strokeWidth="6" />
        <path d="M80 104C72 68 96 46 126 46C158 46 178 70 170 106L160 126H90Z" fill={CHEVEU} />
        <path d="M84 108C75 103 69 112 72 121C74 130 82 133 87 128Z" fill={PEAU} />
        <path d="M168 108C177 103 183 112 180 121C178 130 170 133 165 128Z" fill={PEAU} />
        <path
          d="M84 100C81 114 83 128 88 138C96 153 112 161 126 161C142 161 157 152 164 138C169 126 171 112 168 100C160 82 142 78 126 78C110 78 92 84 84 100Z"
          fill={PEAU}
        />
        <path d="M128 161C143 161 157 152 164 138C169 126 171 112 168 100C166 98 165 95 163 93C168 122 154 150 128 161Z" fill={PEAU_OMBRE} stroke="none" />
        <path
          d="M80 108C72 68 96 46 126 46C158 46 180 70 171 108C164 92 148 80 126 80C104 80 88 92 80 108Z"
          fill={CHEVEU}
        />
        <path
          d="M90 92C92 76 102 62 114 56M106 84C108 72 112 64 119 57M126 80V57M146 84C144 72 140 64 133 57M162 92C160 76 150 62 138 56"
          stroke={CHEVEU_REFLET}
          strokeWidth="2.2"
        />
        <circle cx="76" cy="139" r="6.5" stroke={ENCRE} strokeWidth="5.2" />
        <circle cx="76" cy="139" r="6.5" stroke={JAUNE} strokeWidth="2.5" />
        <circle cx="176" cy="139" r="6.5" stroke={ENCRE} strokeWidth="5.2" />
        <circle cx="176" cy="139" r="6.5" stroke={JAUNE} strokeWidth="2.5" />
        {/* Yeux plissés, grand rire */}
        <path d="M94 101C99 95 107 95 111 99M141 99C146 95 154 95 159 101" strokeWidth="3.6" />
        <path d="M95 115C99 107 108 107 112 115M140 115C144 107 153 107 157 115" strokeWidth="4" />
        <path d="M124 114C121 119 121 123 126 124C129 124 131 122 131 120" strokeWidth="2.8" />
        <path d="M103 129C114 133 138 133 149 129C149 146 139 154 126 154C113 154 103 146 103 129Z" fill="#6b1d18" strokeWidth="3.2" />
        <path d="M107 131.5C118 134.5 134 134.5 145 131.5C145 135 144 137 143 138C132 140 120 140 109 138C108 137 107 135 107 131.5Z" fill={PAPIER} stroke="none" />
        <path d="M114 150C119 144 133 144 138 150C134 153 118 153 114 150Z" fill={CORAIL} stroke="none" />
        <ellipse cx="94" cy="126" rx="7" ry="4.5" fill={JOUE} opacity="0.6" stroke="none" />
        <ellipse cx="158" cy="126" rx="7" ry="4.5" fill={JOUE} opacity="0.6" stroke="none" />
      </g>

      {/* Copie notée 18/20 */}
      <g transform="rotate(-10 44 200)">
        <path d="M12 164H64L76 176V244H12Z" fill={PAPIER} />
        <path d="M64 164V176H76Z" fill={PAPIER_OMBRE} />
        <path d="M20 232H50M56 186H66M56 196H66" stroke="#b9b0a0" strokeWidth="2.8" />
        <path d="M18 202H46" stroke={CORAIL_OMBRE} strokeWidth="3.2" />
        <g
          className="note-main"
          fill={CORAIL_OMBRE}
          stroke={CORAIL_OMBRE}
          strokeWidth="0.8"
          textAnchor="middle"
        >
          <text x="32" y="196" fontSize="30">
            {note}
          </text>
          <text x="32" y="224" fontSize="26">
            20
          </text>
        </g>
      </g>
      {/* Bras gauche et main sur la copie */}
      <path d="M76 190C62 200 56 218 60 240L96 250C92 236 93 226 97 216Z" fill={VIOLET} stroke="none" />
      <path d="M84 184C62 194 54 216 59 238M97 214C92 226 92 238 95 250" />
      <path d="M58 238C56 228 62 221 70 222L84 226C92 230 92 242 84 247C74 251 60 249 58 238Z" fill={PEAU} />
      <path d="M59 232L70 234M59 240L69 241" strokeWidth="2.4" />

      {/* Confettis */}
      <g strokeWidth="2.6">
        <path d="M34 40L46 34L49 42L37 48Z" fill={JAUNE} />
        <path d="M238 112L248 116L245 125L235 121Z" fill={JAUNE} />
        <path d="M66 28L76 24L79 32L69 36Z" fill={MENTHE} />
        <path d="M60 70L68 66L71 73L63 77Z" fill={PAPIER} />
        <path d="M236 162L246 158L249 166L239 170Z" fill={MENTHE} />
        <path d="M16 74C22 70 26 78 32 74M240 74C246 70 250 78 256 74" />
      </g>
      <path d="M182 30L175 23M206 18V8M234 24L240 16" />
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
