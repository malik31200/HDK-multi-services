import { TapeMark } from "./tape-mark";

/** En-tête des pages intérieures : le seul H1 de la page, et une phrase courte. */
export function PageHero({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="page-hero">
      <div className="container">
        <TapeMark />
        <h1>{title}</h1>
        {children && <p className="page-lead">{children}</p>}
      </div>
    </header>
  );
}
