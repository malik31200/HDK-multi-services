import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * Tant que NEXT_PUBLIC_SITE_URL n'est pas défini (démo, site non terminé),
 * les moteurs de recherche sont bloqués. Le vrai domaine ouvre l'indexation.
 */
export default function robots(): MetadataRoute.Robots {
  const origin = getSiteOrigin();

  if (!origin) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", origin).toString(),
  };
}
