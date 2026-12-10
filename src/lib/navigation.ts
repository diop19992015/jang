export interface NavItem {
  href: string;
  key: "accueil" | "tableau" | "cours" | "resumes" | "exercices" | "notes" | "reglages" | "compte";
  icon: "dashboard" | "book" | "file" | "dumbbell" | "note" | "settings" | "user";
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/tableau-de-bord", key: "tableau", icon: "dashboard" },
  { href: "/cours", key: "cours", icon: "book" },
  { href: "/resumes", key: "resumes", icon: "file" },
  { href: "/exercices", key: "exercices", icon: "dumbbell" },
  { href: "/notes", key: "notes", icon: "note" },
  { href: "/compte", key: "compte", icon: "user" },
];

/**
 * Barre du bas sur téléphone : cinq entrées au plus. « Compte » y figure car
 * c’est là qu’on s’abonne ; les réglages restent accessibles par l’avatar en
 * haut à droite.
 */
export const MOBILE_NAV: NavItem[] = [
  { href: "/tableau-de-bord", key: "accueil", icon: "dashboard" },
  { href: "/cours", key: "cours", icon: "book" },
  { href: "/exercices", key: "exercices", icon: "dumbbell" },
  { href: "/notes", key: "notes", icon: "note" },
  { href: "/compte", key: "compte", icon: "user" },
];
