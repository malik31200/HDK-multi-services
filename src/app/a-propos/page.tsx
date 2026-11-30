import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/config/site";
import { sitePhotos } from "@/data/projects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "À propos",
  "HDK Multiservices, entreprise de rénovation intérieure créée en 2022, intervient à Toulouse et aux alentours : salle de bain, cuisine, séjour, peinture, placo, sols.",
  "/a-propos/",
);

export default function AboutPage() {
  return (
    <main>
      <PageHero title="À propos de HDK Multiservices">
        Une entreprise de rénovation intérieure, à {siteConfig.area}.
      </PageHero>
      <section className="section">
        <div className="container detail-layout">
          <div className="prose">
            <h2>Une histoire simple</h2>
            <p>
              {siteConfig.name} est née en {siteConfig.foundingYear}.
              L’idée : réunir sous un même nom les travaux qui transforment un
              intérieur, pour que vous n’ayez pas à chercher un artisan
              différent pour chaque étape.
            </p>
            <p>
              Salle de bain, cuisine, séjour, mais aussi peinture, placo,
              plomberie, parquet et montage de meubles : l’entreprise prend en
              charge les rénovations de la plus petite pièce à l’appartement
              entier.
            </p>

            <h2>Qualité, sérieux, satisfaction</h2>
            <p>
              Ces trois mots figurent sur le logo de l’entreprise. Ils résument
              sa façon de travailler : écouter votre projet, vous remettre un
              devis gratuit et clair, puis réaliser les travaux et les vérifier
              avec vous à la fin du chantier.
            </p>

            <h2>Près de chez vous</h2>
            <p>
              {siteConfig.name} intervient à {siteConfig.area}. Pour parler de
              votre projet, un appel ou quelques lignes dans le formulaire
              suffisent.
            </p>
          </div>
          <Image
            className="detail-photo"
            src={sitePhotos.bathroom.src}
            alt={sitePhotos.bathroom.alt}
            width={sitePhotos.bathroom.width}
            height={sitePhotos.bathroom.height}
            sizes="(min-width: 900px) 50vw, 100vw"
          />
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
