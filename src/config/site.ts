/**
 * Informations de l'entreprise.
 * Tout ce qui est entre crochets reste à fournir par le client :
 * ces valeurs s'affichent telles quelles sur le site pour rester visibles.
 */
export const siteConfig = {
  name: "HDK Multiservices",
  area: "Toulouse et alentours",
  phone: "06 04 18 28 29",
  email: "haddouchekarim96@gmail.com",
  address: "[ADRESSE À RENSEIGNER]",
  postalCode: "[CODE POSTAL À RENSEIGNER]",
  city: "[VILLE À RENSEIGNER]",
  /** Horaires indicatifs choisis pour la démo : à faire confirmer par le client. */
  hours: "Du lundi au vendredi, 8 h – 18 h",
  /**
   * Nom du dirigeant : obligatoire pour un EI, affiché UNIQUEMENT dans les
   * mentions légales (choix du client). Ne pas l'utiliser ailleurs.
   * L'e-mail contient aussi son nom : même règle.
   */
  legalName: "Karim Haddouche",
  legalForm: "Entrepreneur individuel (EI)",
  foundingYear: 2022,
  siret: "911 212 967 00028",
  /** À afficher seulement si l'entreprise est assujettie à la TVA. */
  vatNumber: "[N° TVA À CONFIRMER : FR 45 911212967 si assujettie]",
  publicationDirector: "Karim Haddouche",
  host: "Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis",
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
