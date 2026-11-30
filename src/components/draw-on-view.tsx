"use client";

import { useEffect, useRef, useState } from "react";

type State = "idle" | "wait" | "go";

/**
 * Déclenche une seule fois une animation CSS quand le bloc arrive à l'écran.
 * Sans JavaScript, avec « mouvement réduit » ou si le bloc est déjà visible
 * au chargement, rien n'est caché : le contenu s'affiche directement.
 */
export function DrawOnView({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      element.getBoundingClientRect().top < window.innerHeight
    ) {
      return;
    }

    // Le bloc est plus bas dans la page : on le prépare hors de la vue.
    setState("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("go");
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-draw={state}>
      {children}
    </div>
  );
}
