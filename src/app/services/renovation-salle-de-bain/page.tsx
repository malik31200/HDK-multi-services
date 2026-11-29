import type { Metadata } from "next";
import Link from "next/link";
import { ServiceDetail } from "@/components/service-detail";
import { siteConfig } from "@/config/site";
import { sitePhotos } from "@/data/projects";
import { getPhoneHref } from "@/lib/phone";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Rénovation de salle de bain",
  "Un projet de rénovation de salle de bain à Toulouse ou aux alentours ? Présentez les travaux souhaités.",
  "/services/renovation-salle-de-bain/",
);

export default function BathroomRenovationPage() {
  return (
    <ServiceDetail
      title="Rénovation de salle de bain"
      lead="Une rénovation de salle de bain commence par les usages de la pièce et les travaux que vous souhaitez entreprendre. Présentez votre projet pour en préciser le périmètre."
      photo={sitePhotos.bathroomPage}
      blocks={[
        {
          title: "Un projet adapté à votre pièce",
          text: "Chaque salle de bain a ses particularités. Les besoins, les interventions envisagées et les finitions sont à discuter ensemble avant de définir le devis.",
        },
        {
          title: "Parlons des travaux",
          text: (
            <>
              Transmettez les grandes lignes de votre demande via le{" "}
              <Link href="/contact/">formulaire de devis</Link> ou par téléphone
              au <a href={getPhoneHref(siteConfig.phone)}>{siteConfig.phone}</a>.
            </>
          ),
        },
      ]}
    />
  );
}
