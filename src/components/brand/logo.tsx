import { LienAccueil } from "@/components/account/sortie-accueil";

/**
 * Marque Kayjang : « KJ » coiffé d'une toque de diplômé au pompon rouge, comme
 * public/icon.svg (icône de l'application), sans le trait souligné que porte
 * déjà le mot. Couleurs du thème : --stylo (carré), --stylo-contrast (dessin),
 * --marge (pompon).
 */
export function Marque({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 512 512"
      aria-hidden="true"
      className={className}
    >
      <rect width="512" height="512" rx="112" fill="var(--stylo)" />
      <g transform="translate(0 26)">
        <path d="M256 62L420 112L256 162L92 112Z" fill="var(--stylo-contrast)" />
        <path d="M168 136V172C200 192 312 192 344 172V136L256 162Z" fill="var(--stylo-contrast)" />
        <path d="M420 112V178" fill="none" stroke="var(--marge)" strokeWidth="12" strokeLinecap="round" />
        <circle cx="420" cy="186" r="16" fill="var(--marge)" />
        <path
          d="M139 207V396.2M240.5 207L147.6 303.3M180.3 274.1L230.2 396.2M288.7 207H374.7M348.9 207V332.6C348.9 377.3 330 397.9 305.9 397.9C295.6 397.9 288.7 392.8 283.5 382.4"
          fill="none"
          stroke="var(--stylo-contrast)"
          strokeWidth="42"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/**
 * Logo Kayjang (identité « Cahier ») : la marque KJ à la toque, puis le mot
 * souligné d'un trait de stylo rouge. Les couleurs suivent le thème (cahier
 * ou tableau noir) grâce aux jetons --stylo, --logo-mot et --marge.
 * Connecté, un clic propose d'abord la déconnexion (voir `LienAccueil`).
 */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <LienAccueil className="group inline-flex items-center gap-2.5" ariaLabel="Kayjang — accueil">
      <Marque className="h-9 w-9 transition-transform group-hover:-rotate-6" />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.3rem] font-black tracking-tight text-[var(--logo-mot)]">
            Kayjang
          </span>
          <svg
            width="100%"
            height="7"
            viewBox="0 0 58 8"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="mt-0.5 block text-[var(--marge)]"
          >
            <path
              d="M1 5 C 15 2, 32 1, 57 4"
              stroke="currentColor"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </span>
      )}
    </LienAccueil>
  );
}
