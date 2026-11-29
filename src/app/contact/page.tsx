import type { Metadata } from "next";
import { CallButton } from "@/components/call-button";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Contact et devis gratuit",
  "Contactez HDK Multiservices pour présenter votre projet de rénovation intérieure à Toulouse et aux alentours.",
  "/contact/",
);

export default function ContactPage() {
  return (
    <main>
      <PageHero title="Contact et devis gratuit">
        Quelques informations suffisent pour commencer.
      </PageHero>
      <section className="section section-soft">
        <div className="container contact-layout">
          <div className="prose" id="coordonnees">
            <h2>Coordonnées</h2>
            <dl className="info-list">
              <div>
                <dt>Téléphone</dt>
                <dd>{siteConfig.phone}</dd>
              </div>
              <div>
                <dt>E-mail</dt>
                <dd>{siteConfig.email}</dd>
              </div>
              <div>
                <dt>Zone d’intervention</dt>
                <dd>Toulouse et {siteConfig.communes}</dd>
              </div>
              <div>
                <dt>Horaires</dt>
                <dd>{siteConfig.hours}</dd>
              </div>
            </dl>
            <div>
              <CallButton />
            </div>
          </div>
          <div className="form-card">
            <h2 className="sr-only">Votre demande de devis</h2>
            <ContactForm siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""} />
          </div>
        </div>
      </section>
    </main>
  );
}
