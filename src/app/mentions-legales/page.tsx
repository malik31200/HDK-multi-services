import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Mentions légales",
  "Mentions légales du site HDK Multiservices.",
  "/mentions-legales/",
);

export default function LegalNoticePage() {
  return (
    <main>
      <PageHero title="Mentions légales" />
      <section className="section">
        <div className="container prose">
          <h2>Éditeur du site</h2>
          <dl className="info-list">
            <div>
              <dt>Entreprise</dt>
              <dd>
                {siteConfig.legalName}, {siteConfig.legalForm}
              </dd>
            </div>
            <div>
              <dt>Nom commercial</dt>
              <dd>{siteConfig.name}</dd>
            </div>
            <div>
              <dt>Adresse</dt>
              <dd>
                {siteConfig.address}, {siteConfig.postalCode} {siteConfig.city}
              </dd>
            </div>
            <div>
              <dt>SIRET</dt>
              <dd>{siteConfig.siret}</dd>
            </div>
            <div>
              <dt>N° TVA intracommunautaire</dt>
              <dd>{siteConfig.vatNumber}</dd>
            </div>
            <div>
              <dt>Téléphone</dt>
              <dd>{siteConfig.phone}</dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>{siteConfig.email}</dd>
            </div>
          </dl>
          <h2>Directeur de publication</h2>
          <p>{siteConfig.publicationDirector}</p>
          <h2>Hébergement</h2>
          <p>{siteConfig.host}</p>
          <h2>Propriété intellectuelle</h2>
          <p>
            [INFORMATIONS SUR LES DROITS APPLICABLES AUX TEXTES, PHOTOS ET AUTRES
            CONTENUS À CONFIRMER.]
          </p>
          <p className="notice">
            Les champs entre crochets doivent être complétés et vérifiés avant la
            mise en ligne.
          </p>
        </div>
      </section>
    </main>
  );
}
