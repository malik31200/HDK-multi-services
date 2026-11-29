import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/seo";

export const dynamic = "force-static";

const paths = [
  "/",
  "/services/",
  "/services/renovation-salle-de-bain/",
  "/services/renovation-cuisine/",
  "/services/renovation-sejour/",
  "/realisations/",
  "/a-propos/",
  "/contact/",
  "/mentions-legales/",
  "/politique-de-confidentialite/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  if (!origin) {
    return [];
  }

  return paths.map((path) => ({
    url: new URL(path, origin).toString(),
  }));
}
