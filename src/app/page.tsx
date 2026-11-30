import Image from "next/image";
import Link from "next/link";
import { BeforeAfterPair } from "@/components/before-after-pair";
import { CallButton } from "@/components/call-button";
import { ContactForm } from "@/components/contact-form";
import { DrawOnView } from "@/components/draw-on-view";
import { ArrowIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { TapeMark } from "@/components/tape-mark";
import { siteConfig } from "@/config/site";
import { projects, sitePhotos } from "@/data/projects";
import { featuredServices, otherServices } from "@/data/services";

const steps = [
  {
    title: "Votre demande",
    description: "Décrivez votre projet par formulaire ou par téléphone.",
  },
  {
    title: "On fait le point",
    description: "Nous précisons ensemble vos besoins.",
  },
  {
    title: "Votre devis gratuit",
    description: "Vous le lisez et décidez librement.",
  },
  {
    title: "Les travaux",
    description: "Réalisation, puis vérification avec vous.",
  },
];

export default function Home() {
  const featuredProject = projects[0];

  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div className="hero-copy">
            <TapeMark className="tape-mark-desktop" />
            <h1 id="hero-title">Rénovation intérieure à Toulouse et alentours</h1>
            <p className="hero-lead">
              De la salle de bain au parquet, parlons de votre projet.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/contact/">
                Devis gratuit
              </Link>
              <CallButton />
            </div>
          </div>
          <div className="hero-frame">
            <Image
              className="hero-visual"
              src={sitePhotos.hero.src}
              alt={sitePhotos.hero.alt}
              width={sitePhotos.hero.width}
              height={sitePhotos.hero.height}
              sizes="(min-width: 768px) 55vw, 100vw"
              priority
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="section section-marine" aria-labelledby="avant-apres">
        <div className="container">
          <SectionHeading id="avant-apres" title="Avant / après" />
          <BeforeAfterPair project={featuredProject} />
          <div className="ba-footer">
            <p>{featuredProject?.summary ?? "[Pièce et travaux réalisés]"}</p>
            <Link className="link-arrow" href="/realisations/">
              Voir les réalisations
              <ArrowIcon size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="services">
        <div className="container">
          <SectionHeading id="services" title="Nos services" />
          <ul className="service-cards">
            {featuredServices.map((service) => (
              <li key={service.title}>
                <Link className="service-card" href={service.href!}>
                  {service.photo && (
                    <Image
                      className="service-card-photo"
                      src={service.photo.src}
                      alt=""
                      width={service.photo.width}
                      height={service.photo.height}
                      sizes="(min-width: 768px) 33vw, 100vw"
                    />
                  )}
                  <span className="service-card-body">
                    <span className="service-card-title">{service.shortTitle}</span>
                    <span className="service-card-summary">{service.summary}</span>
                  </span>
                  <span className="service-card-arrow">
                    <ArrowIcon size={20} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="service-rules">
            {otherServices.map((service) => (
              <li key={service.title}>
                <h3>{service.shortTitle}</h3>
                <p>{service.summary}</p>
              </li>
            ))}
          </ul>
          <Link className="button button-secondary" href="/services/">
            Tous les services
          </Link>
        </div>
      </section>

      <section className="section section-white" aria-labelledby="etapes">
        <div className="container">
          <SectionHeading id="etapes" title="Votre projet, étape par étape" />
          <DrawOnView>
            <ol className="steps">
              {steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </DrawOnView>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="devis">
        <div className="container quote-layout">
          <div className="quote-intro">
            <SectionHeading id="devis" title="Devis gratuit">
              Quelques informations suffisent pour commencer.
            </SectionHeading>
            <CallButton />
            <p className="quote-phone">{siteConfig.phone}</p>
          </div>
          <div className="form-card">
            <ContactForm siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""} />
          </div>
        </div>
      </section>
    </main>
  );
}
