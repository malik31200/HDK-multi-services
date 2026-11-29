import { isPlaceholder } from "@/config/site";

/**
 * Lien d'appel pour un numéro. Tant que le numéro n'est pas renseigné,
 * renvoie vers les coordonnées de la page contact.
 */
export function getPhoneHref(phone: string): string {
  if (isPlaceholder(phone)) {
    return "/contact/#coordonnees";
  }

  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) {
    return "/contact/#coordonnees";
  }

  return `tel:${phone.trim().startsWith("+") ? "+" : ""}${digits}`;
}
