import { TapeMark } from "./tape-mark";

/** Titre de section précédé du mètre ruban, avec une phrase facultative. */
export function SectionHeading({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <TapeMark />
      <h2 id={id}>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
