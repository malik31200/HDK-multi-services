import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import type { Photo } from "@/data/projects";
import { CtaBand } from "./cta-band";
import { PageHero } from "./page-hero";

type Block = { title: string; text: React.ReactNode };

/** Gabarit commun aux pages Salle de bain, Cuisine et Séjour. */
export function ServiceDetail({
  title,
  lead,
  blocks,
  photo,
}: {
  title: string;
  lead: string;
  blocks: Block[];
  photo: Photo;
}) {
  return (
    <main>
      <PageHero title={title}>{lead}</PageHero>
      <section className="section">
        <div className="container detail-layout">
          <div className="prose">
            {blocks.map((block) => (
              <Fragment key={block.title}>
                <h2>{block.title}</h2>
                <p>{block.text}</p>
              </Fragment>
            ))}
            <p className="detail-links">
              <Link href="/realisations/">Voir les réalisations</Link>
              <Link href="/services/">Tous les services</Link>
            </p>
          </div>
          <Image
            className="detail-photo"
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 900px) 50vw, 100vw"
            priority
          />
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
