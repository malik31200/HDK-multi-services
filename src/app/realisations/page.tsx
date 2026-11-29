import type { Metadata } from "next";
import Image from "next/image";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { gallery, projects } from "@/data/projects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Réalisations",
  "Photos de chantiers de rénovation intérieure à Toulouse et aux alentours : salles de bain, cuisines, placo, sols et peinture.",
  "/realisations/",
);

export default function ProjectsPage() {
  return (
    <main>
      <PageHero title="Réalisations">
        Des chantiers en photos : salles de bain, cuisines, cloisons, sols.
      </PageHero>

      <section className="section" aria-labelledby="avant-apres">
        <div className="container">
          <SectionHeading id="avant-apres" title="Avant / après">
            Faites glisser le curseur pour comparer.
          </SectionHeading>
          <ul className="project-list">
            {projects.map((project, index) => (
              <li key={project.title}>
                <h3>{project.title}</h3>
                <p className="project-meta">{project.summary}</p>
                <BeforeAfterSlider
                  before={{ src: project.beforeImage, alt: project.altText.before }}
                  after={{ src: project.afterImage, alt: project.altText.after }}
                  beforeLabel={project.beforeLabel}
                  width={project.width}
                  height={project.height}
                  priority={index === 0}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-white" aria-labelledby="galerie">
        <div className="container">
          <SectionHeading id="galerie" title="Autres chantiers" />
          <ul className="gallery">
            {gallery.map((photo) => (
              <li key={photo.src}>
                <figure>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 1100px) 25vw, (min-width: 768px) 33vw, 50vw"
                  />
                  <figcaption>
                    <span className="gallery-category">{photo.category}</span>
                    {photo.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Votre projet, le prochain ?" />
    </main>
  );
}
