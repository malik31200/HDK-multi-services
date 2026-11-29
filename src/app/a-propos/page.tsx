import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "À propos",
  "En savoir plus sur HDK Multiservices et ses travaux de rénovation intérieure à Toulouse et aux alentours.",
  "/a-propos/",
);

export default function AboutPage() {
  return (
    <main>
      <PageHero title="À propos de HDK Multiservices">
        Rénovation intérieure à {siteConfig.area}.
      </PageHero>
      <section className="section">
        <div className="container prose">
          <h2>Votre projet d’intérieur</h2>
          <p>
            Salle de bain, cuisine, séjour, peinture, placo, plomberie,
            parquet ou montage de meubles : chaque demande est étudiée selon le
            projet et les travaux nécessaires.
          </p>
          <h2>L’entreprise</h2>
          <p>[PRÉSENTATION DE L’ENTREPRISE, PARCOURS ET MÉTHODE DE TRAVAIL À FOURNIR]</p>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
