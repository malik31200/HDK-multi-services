import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { ArrowIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { services } from "@/data/services";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Services de rénovation intérieure",
  "Découvrez les services de rénovation intérieure proposés à Toulouse et aux alentours.",
  "/services/",
);

export default function ServicesPage() {
  return (
    <main>
      <PageHero title="Services de rénovation intérieure">
        Les principaux travaux pour votre intérieur. Le périmètre se précise
        avec vous selon votre projet.
      </PageHero>
      <section className="section">
        <div className="container">
          <ul className="service-index">
            {services.map((service) => (
              <li key={service.title}>
                <h2>{service.shortTitle}</h2>
                <p>{service.description}</p>
                {service.href && (
                  <Link className="link-arrow" href={service.href}>
                    En savoir plus
                    <span className="sr-only"> sur : {service.title.toLowerCase()}</span>
                    <ArrowIcon size={18} />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
