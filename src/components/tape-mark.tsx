/** Signature du site : filet doré gradué comme un mètre ruban. Décoratif. */
export function TapeMark({ className = "" }: { className?: string }) {
  return <span className={`tape-mark ${className}`} aria-hidden="true" />;
}
