import type { Metadata } from "next";
import Link from "next/link";
import { ServiceDetail } from "@/components/service-detail";
import { sitePhotos } from "@/data/projects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Rénovation de cuisine",
  "Un projet de rénovation de cuisine à Toulouse ou aux alentours ? Présentez les travaux souhaités.",
  "/services/renovation-cuisine/",
);

export default function KitchenRenovationPage() {
  return (
    <ServiceDetail
      title="Rénovation de cuisine"
      lead="La cuisine doit répondre à vos habitudes et à la configuration de votre logement. Échangeons sur les travaux envisagés pour construire un projet qui correspond à vos besoins."
      photo={sitePhotos.kitchenPage}
      blocks={[
        {
          title: "Des travaux définis avec vous",
          text: "Décrivez les changements que vous souhaitez et les contraintes de la pièce. Les interventions à prévoir et leur périmètre seront précisés avant l’établissement du devis.",
        },
        {
          title: "Faites-nous part de votre demande",
          text: (
            <>
              Utilisez le <Link href="/contact/">formulaire de devis</Link> pour
              donner les premières informations sur votre projet de cuisine.
            </>
          ),
        },
      ]}
    />
  );
}
