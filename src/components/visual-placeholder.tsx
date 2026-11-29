/**
 * Emplacement réservé à une photo à fournir.
 * Ne jamais le faire passer pour une réalisation.
 */
export function VisualPlaceholder({
  label,
  tone = "light",
  className = "",
}: {
  label: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={`visual-placeholder visual-placeholder-${tone} ${className}`}
      role="img"
      aria-label={label}
    >
      <svg
        aria-hidden="true"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="9" cy="10" r="1.6" />
        <path d="m21 16-5-5-9 8" />
      </svg>
      <span>{label}</span>
    </div>
  );
}
