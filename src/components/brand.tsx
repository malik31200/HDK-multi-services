import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

/** Logo + nom. Tant que le logo du client n'est pas fourni, un emplacement le signale. */
export function Brand({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <Link className={`brand brand-${tone}`} href="/">
      {siteConfig.logo ? (
        <Image className="brand-logo" src={siteConfig.logo} alt="" width={48} height={48} />
      ) : (
        <span className="logo-slot" aria-hidden="true">
          Logo
        </span>
      )}
      <span>{siteConfig.name}</span>
    </Link>
  );
}
