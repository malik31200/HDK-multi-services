/**
 * Informations de l'entreprise.
 * Tout ce qui est entre crochets reste à fournir par le client :
 * ces valeurs s'affichent telles quelles sur le site pour rester visibles.
 */
export const siteConfig = {
  name: "HDK Multiservices",
  area: "Toulouse et alentours",
  communes: "[COMMUNES À RENSEIGNER]",
  phone: "06 04 18 28 29",
  email: "haddouchekarim96@gmail.com",
  address: "[ADRESSE À RENSEIGNER]",
  postalCode: "[CODE POSTAL À RENSEIGNER]",
  city: "[VILLE À RENSEIGNER]",
  hours: "[HORAIRES À RENSEIGNER]",
  legalName: "[NOM LÉGAL À RENSEIGNER]",
  siret: "[SIRET À RENSEIGNER]",
  publicationDirector: "[DIRECTEUR DE PUBLICATION À RENSEIGNER]",
  host: "[HÉBERGEUR ET ADRESSE À RENSEIGNER]",
  domain: "[DOMAINE À RENSEIGNER]",
  /** Chemin du logo dans /public (ex. "/logo.svg"). null = emplacement réservé. */
  logo: "/logo.webp" as string | null,
  /** Lien vers la fiche d'avis Google. À renseigner seulement s'il existe. */
  googleReviewsUrl: null as string | null,
} as const;

/** Vrai si la valeur est encore un emplacement à compléter. */
export function isPlaceholder(value: string): boolean {
  return value.trim().startsWith("[");
}
