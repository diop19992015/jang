import { LienAccueil } from "@/components/account/sortie-accueil";

/**
 * Logo Kayjang (identité « Cahier ») : un « K » dans un carré à l'encre bleue,
 * le mot souligné d'un trait de stylo rouge. Les couleurs suivent le thème
 * (cahier ou tableau noir) grâce aux jetons --stylo, --logo-mot et --marge.
 * Connecté, un clic propose d'abord la déconnexion (voir `LienAccueil`).
 */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <LienAccueil className="group inline-flex items-center gap-2.5" ariaLabel="Kayjang — accueil">
      <span className="flex h-9 w-9 items-center justify-center rounded-[0.65rem] bg-[var(--stylo)] font-display text-[1.35rem] font-black text-[var(--stylo-contrast)] transition-transform group-hover:-rotate-6">
        K
      </span>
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
