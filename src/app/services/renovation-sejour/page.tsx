import type { Metadata } from "next";
import Link from "next/link";
import { ServiceDetail } from "@/components/service-detail";
import { sitePhotos } from "@/data/projects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Rénovation de séjour",
  "Un projet de rénovation de séjour à Toulouse ou aux alentours ? Sols, murs, peinture : présentez les travaux souhaités. Devis gratuit.",
  "/services/renovation-sejour/",
);

export default function LivingRoomRenovationPage() {
  return (
    <ServiceDetail
      title="Rénovation de séjour"
      lead="Vous souhaitez faire évoluer votre séjour ? Décrivez les travaux envisagés et la façon dont vous voulez vivre cette pièce."
      photo={sitePhotos.livingRoomPage}
      blocks={[
        {
          title: "Faire évoluer votre pièce de vie",
          text: "Sols, murs, peinture : les travaux sont définis selon la pièce et vos attentes. Les options retenues sont précisées avec vous avant de préparer le devis.",
        },
        {
          title: "Parlez-nous de votre projet",
          text: (
            <>
              Indiquez les changements souhaités et la ville du chantier dans
              le <Link href="/contact/">formulaire de devis</Link> pour
              faciliter le premier échange.
            </>
          ),
        },
      ]}
    />
  );
}
