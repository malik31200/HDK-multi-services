import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Politique de confidentialité",
  "Informations sur le traitement des données personnelles et le formulaire de contact.",
  "/politique-de-confidentialite/",
);

export default function PrivacyPolicyPage() {
  return (
    <main>
      <PageHero title="Politique de confidentialité" />
      <section className="section">
        <div className="container prose">
          <h2>Responsable du traitement</h2>
          <p>
            {siteConfig.name}. L’identité de l’éditeur figure dans les{" "}
            <Link href="/mentions-legales/">mentions légales</Link>.
          </p>
          <h2>Données concernées</h2>
          <p>
            Le formulaire de contact collecte les informations que vous
            renseignez pour permettre le traitement de votre demande : nom,
            téléphone, adresse e-mail, ville, type de travaux et message.
          </p>
          <h2>Finalité et durée de conservation</h2>
          <p>[FINALITÉ DÉTAILLÉE ET DURÉE DE CONSERVATION À CONFIRMER.]</p>
          <h2>Destinataires et sous-traitants</h2>
          <p>
            [PRESTATAIRES UTILISÉS POUR L’HÉBERGEMENT, LA PROTECTION ANTI-ROBOTS
            ET L’ENVOI DES E-MAILS À CONFIRMER.]
          </p>
          <h2>Vos droits</h2>
          <p>
            Pour toute question ou demande relative à vos données, appelez le{" "}
            {siteConfig.phone} ou utilisez le{" "}
            <Link href="/contact/">formulaire de contact</Link>. [MODALITÉS DE
            RÉCLAMATION AUPRÈS DE LA CNIL À VÉRIFIER.]
          </p>
          <p className="notice">
            Cette page contient des éléments à vérifier et compléter avant la
            mise en ligne.
          </p>
        </div>
      </section>
    </main>
  );
}
