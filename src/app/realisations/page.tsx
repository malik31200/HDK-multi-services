import type { Metadata } from "next";
import Image from "next/image";
import { BeforeAfterPair } from "@/components/before-after-pair";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { gallery, galleryGroups, projects } from "@/data/projects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Réalisations",
  "Photos de chantiers de rénovation intérieure à Toulouse et aux alentours : salles de bain, cuisines, séjours, peinture, placo et mezzanine.",
  "/realisations/",
);

export default function ProjectsPage() {
  return (
    <main>
      <PageHero title="Réalisations">
        Des chantiers en photos : salles de bain, cuisines, séjours, finitions.
      </PageHero>

      <section className="section" aria-labelledby="avant-apres">
        <div className="container">
          <SectionHeading id="avant-apres" title="Avant / après" />
          <ul className="project-list">
            {projects.map((project, index) => (
              <li key={project.title}>
                <h3>{project.title}</h3>
                <p className="project-meta">{project.summary}</p>
                {project.display === "slider" ? (
                  <>
                    <BeforeAfterSlider
                      before={project.before}
                      after={project.after}
                      beforeLabel={project.beforeLabel}
                      width={project.after.width}
                      height={project.after.height}
                      priority={index === 0}
                    />
                    <p className="project-hint">
                      Faites glisser le curseur pour comparer.
                    </p>
                  </>
                ) : (
                  <BeforeAfterPair project={project} compact priority={index === 0} />
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-white" aria-labelledby="galerie">
        <div className="container">
          <SectionHeading id="galerie" title="Autres chantiers" />
          {galleryGroups.map((group) => {
            const photos = gallery.filter((item) => item.category === group.category);
            if (photos.length === 0) return null;
            return (
              <div className="gallery-group" key={group.category}>
                <h3>{group.title}</h3>
                <ul className="gallery">
                  {photos.map((item) => (
                    <li key={item.src}>
                      <figure>
                        <Image
                          src={item.src}
                          alt={item.alt}
                          width={item.width}
                          height={item.height}
                          sizes="(min-width: 1100px) 25vw, (min-width: 768px) 33vw, 50vw"
                        />
                        <figcaption>{item.caption}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBand title="Votre projet, le prochain ?" />
    </main>
  );
}
