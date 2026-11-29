export type NavItem = { href: string; label: string };

/** Menu principal, dans l'ordre de la maquette. */
export const mainNavigation: NavItem[] = [
  { href: "/", label: "Accueil" },
  { href: "/services/", label: "Services" },
  { href: "/services/renovation-salle-de-bain/", label: "Salle de bain" },
  { href: "/services/renovation-cuisine/", label: "Cuisine" },
  { href: "/services/renovation-sejour/", label: "Séjour" },
  { href: "/realisations/", label: "Réalisations" },
  { href: "/a-propos/", label: "À propos" },
];

export const footerNavigation: NavItem[] = [
  ...mainNavigation,
  { href: "/contact/", label: "Devis gratuit" },
];

export const legalNavigation: NavItem[] = [
  { href: "/mentions-legales/", label: "Mentions légales" },
  { href: "/politique-de-confidentialite/", label: "Confidentialité" },
];
