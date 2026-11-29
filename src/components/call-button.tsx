import { siteConfig } from "@/config/site";
import { getPhoneHref } from "@/lib/phone";
import { PhoneIcon } from "./icons";

/** Bouton « Appeler » : lien tel: dès que le numéro est renseigné. */
export function CallButton({
  className = "button button-secondary",
  label = "Appeler",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <a className={className} href={getPhoneHref(siteConfig.phone)}>
      <PhoneIcon size={18} />
      {label}
    </a>
  );
}
