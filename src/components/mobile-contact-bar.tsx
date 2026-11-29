import Link from "next/link";
import { CallButton } from "./call-button";

/** Barre fixe sur mobile. Sa hauteur est réservée en bas de page (voir CSS). */
export function MobileContactBar() {
  return (
    <nav className="mobile-contact-bar" aria-label="Actions rapides">
      <CallButton />
      <Link className="button button-primary" href="/contact/">
        Devis
      </Link>
    </nav>
  );
}
