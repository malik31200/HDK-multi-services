import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import { MobileContactBar } from "@/components/mobile-contact-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/config/site";
import { getSiteOrigin } from "@/lib/seo";

// Polices servies par le site lui-même (pas d'appel à Google au chargement).
const titleFont = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-titre",
  display: "swap",
});

const textFont = Figtree({
  subsets: ["latin"],
  variable: "--font-texte",
  display: "swap",
});

const siteOrigin = getSiteOrigin();
const homeUrl = siteOrigin ? new URL("/", siteOrigin).toString() : undefined;
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: siteConfig.name,
  areaServed: { "@type": "City", name: "Toulouse" },
  telephone: siteConfig.phone,
  foundingDate: String(siteConfig.foundingYear),
  ...(homeUrl
    ? {
        url: homeUrl,
        logo: new URL("/logo.webp", homeUrl).toString(),
        image: new URL("/realisations/cuisine-ilot-apres.webp", homeUrl).toString(),
      }
    : {}),
};

export const metadata: Metadata = {
  title: {
    default: "Rénovation intérieure à Toulouse et alentours | HDK Multiservices",
    template: "%s | HDK Multiservices",
  },
  description:
    "Rénovation intérieure à Toulouse et alentours : salle de bain, cuisine, peinture, placo, plomberie, parquet et montage de meubles. Devis gratuit.",
  alternates: homeUrl ? { canonical: homeUrl } : undefined,
  // Démo sans domaine définitif : pas d'indexation (voir aussi robots.ts).
  robots: homeUrl ? undefined : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: siteConfig.name,
    title: "Rénovation intérieure à Toulouse et alentours",
    description:
      "De la salle de bain au parquet, parlons de votre projet. Devis gratuit.",
    url: homeUrl,
  },
};

export const viewport: Viewport = {
  themeColor: "#0f2147",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${titleFont.variable} ${textFont.variable}`}>
      <body>
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        <SiteHeader />
        <div id="contenu" tabIndex={-1}>
          {children}
        </div>
        <SiteFooter />
        <MobileContactBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessSchema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
