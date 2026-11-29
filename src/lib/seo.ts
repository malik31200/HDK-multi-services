import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function getSiteOrigin(): URL | null {
  const configuredDomain =
    process.env.NEXT_PUBLIC_SITE_URL ?? siteConfig.domain;

  if (!configuredDomain || configuredDomain.startsWith("[")) {
    return null;
  }

  try {
    const origin = new URL(configuredDomain);
    if (
      !["http:", "https:"].includes(origin.protocol) ||
      origin.pathname !== "/" ||
      origin.search ||
      origin.hash ||
      origin.username ||
      origin.password
    ) {
      throw new Error(
        "NEXT_PUBLIC_SITE_URL must contain only an http(s) origin.",
      );
    }

    return origin;
  } catch {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL must be an absolute http(s) origin, such as https://votre-domaine.fr.",
    );
  }
}

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const origin = getSiteOrigin();
  const canonical = origin ? new URL(path, origin) : undefined;

  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      locale: "fr_FR",
      siteName: siteConfig.name,
    },
  };
}
