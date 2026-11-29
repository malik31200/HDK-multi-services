"use client";

import Image from "next/image";
import { useId, useState } from "react";

type Photo = { src: string; alt: string };

/**
 * Curseur avant / après. À utiliser seulement avec deux photos prises sous le
 * même angle. Accessible : c'est un vrai champ de type range (clavier, lecteurs
 * d'écran), et les deux photos gardent leur texte alternatif.
 */
export function BeforeAfterSlider({
  before,
  after,
  width = 1200,
  height = 900,
  priority = false,
  beforeLabel = "Avant",
}: {
  before: Photo;
  after: Photo;
  width?: number;
  height?: number;
  priority?: boolean;
  beforeLabel?: string;
}) {
  const [position, setPosition] = useState(50);
  const inputId = useId();

  return (
    <div
      className="ba-slider"
      style={{ "--ba-position": `${position}%` } as React.CSSProperties}
    >
      <Image
        className="ba-image"
        src={after.src}
        alt={after.alt}
        width={width}
        height={height}
        priority={priority}
      />
      <div className="ba-before">
        <Image
          className="ba-image"
          src={before.src}
          alt={before.alt}
          width={width}
          height={height}
          priority={priority}
        />
      </div>
      <span className="ba-tag ba-tag-before">{beforeLabel}</span>
      <span className="ba-tag ba-tag-after">Après</span>
      <span className="ba-handle" aria-hidden="true" />
      <label className="sr-only" htmlFor={inputId}>
        Comparer les photos avant et après travaux
      </label>
      <input
        id={inputId}
        className="ba-range"
        type="range"
        min={0}
        max={100}
        step={1}
        value={position}
        aria-valuetext={`${position} % de la première photo`}
        onChange={(event) => setPosition(Number(event.target.value))}
      />
    </div>
  );
}
