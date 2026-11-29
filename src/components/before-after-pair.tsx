import Image from "next/image";
import type { Project } from "@/data/projects";
import { VisualPlaceholder } from "./visual-placeholder";

/**
 * Photos avant / après côte à côte (empilées sur mobile).
 * Sans réalisation fournie, affiche deux emplacements réservés.
 */
export function BeforeAfterPair({ project }: { project?: Project }) {
  const items = [
    {
      label: project?.beforeLabel ?? "Avant",
      tagClass: "ba-tag-before",
      src: project?.beforeImage,
      alt: project?.altText.before,
      placeholder: "Photo avant à fournir",
    },
    {
      label: "Après",
      tagClass: "ba-tag-after",
      src: project?.afterImage,
      alt: project?.altText.after,
      placeholder: "Photo après à fournir",
    },
  ];

  return (
    <div className="ba-pair">
      {items.map((item) => (
        <figure key={item.label}>
          {item.src && project ? (
            <Image
              src={item.src}
              alt={item.alt ?? ""}
              width={project.width}
              height={project.height}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          ) : (
            <VisualPlaceholder label={item.placeholder} tone="dark" />
          )}
          <figcaption className={`ba-tag ${item.tagClass}`}>{item.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
