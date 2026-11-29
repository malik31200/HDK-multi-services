import Link from "next/link";
import { CallButton } from "./call-button";

/** Bandeau de fin de page : devis et appel. */
export function CtaBand({
  title = "Un projet en tête ?",
  text = "Décrivez vos travaux, le devis est gratuit.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="section section-soft" aria-labelledby="cta-title">
      <div className="container cta-band">
        <div>
          <h2 id="cta-title">{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <Link className="button button-primary" href="/contact/">
            Devis gratuit
          </Link>
          <CallButton />
        </div>
      </div>
    </section>
  );
}
