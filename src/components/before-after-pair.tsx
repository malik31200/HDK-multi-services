import Image from "next/image";
import type { Project } from "@/data/projects";
import { VisualPlaceholder } from "./visual-placeholder";

/**
 * Photos avant / après côte à côte (empilées sur mobile, sauf `compact`).
 * Sans réalisation fournie, affiche deux emplacements réservés.
 */
export function BeforeAfterPair({
  project,
  compact = false,
  priority = false,
}: {
  project?: Project;
  /** Toujours côte à côte, pour une colonne étroite. */
  compact?: boolean;
  /** Charger en priorité (premier élément visible de la page). */
  priority?: boolean;
}) {
  const items = [
    {
      label: project?.beforeLabel ?? "Avant",
      tagClass: "ba-tag-before",
      photo: project?.before,
      placeholder: "Photo avant à fournir",
    },
    {
      label: "Après",
      tagClass: "ba-tag-after",
      photo: project?.after,
      placeholder: "Photo après à fournir",
    },
  ];

  return (
    <div className={`ba-pair ${compact ? "ba-pair-compact" : ""}`}>
      {items.map((item) => (
        <figure key={item.label}>
          {item.photo ? (
            <Image
              src={item.photo.src}
              alt={item.photo.alt}
              width={item.photo.width}
              height={item.photo.height}
              sizes={compact ? "(min-width: 768px) 25vw, 50vw" : "(min-width: 768px) 50vw, 100vw"}
              priority={priority}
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
