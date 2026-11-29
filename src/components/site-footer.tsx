import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getPhoneHref } from "@/lib/phone";
import { Brand } from "./brand";
import { footerNavigation, legalNavigation } from "./navigation";

export function SiteFooter() {
  const phoneHref = getPhoneHref(siteConfig.phone);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-intro">
          <Brand tone="dark" />
          <p>Rénovation intérieure à {siteConfig.area}. Devis gratuit.</p>
        </div>

        <nav className="footer-col" aria-labelledby="footer-pages">
          <h2 className="footer-title" id="footer-pages">
            Pages
          </h2>
          <ul className="footer-links footer-links-2col">
            {footerNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col">
          <h2 className="footer-title">Contact</h2>
          <dl className="footer-contact">
            <div>
              <dt>Téléphone</dt>
              <dd>
                {phoneHref.startsWith("tel:") ? (
                  <a href={phoneHref}>{siteConfig.phone}</a>
                ) : (
                  siteConfig.phone
                )}
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>{siteConfig.email}</dd>
            </div>
            <div>
              <dt>Zone</dt>
              <dd>
                Toulouse et {siteConfig.communes}
              </dd>
            </div>
            <div>
              <dt>Horaires</dt>
              <dd>{siteConfig.hours}</dd>
            </div>
          </dl>
        </div>

        <div className="footer-bottom">
          <ul className="footer-legal">
            {legalNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>SIRET : {siteConfig.siret}</li>
          </ul>
          <p>Site réalisé par YKA Dev</p>
        </div>
      </div>
    </footer>
  );
}
