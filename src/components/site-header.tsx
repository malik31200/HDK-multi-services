"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Brand } from "./brand";
import { CloseIcon, MenuIcon } from "./icons";
import { footerNavigation, mainNavigation, type NavItem } from "./navigation";

function NavLinks({ items, pathname }: { items: NavItem[]; pathname: string }) {
  return items.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      aria-current={pathname === item.href ? "page" : undefined}
    >
      {item.label}
    </Link>
  ));
}

export function SiteHeader() {
  const rawPathname = usePathname();
  const pathname = rawPathname.endsWith("/") ? rawPathname : `${rawPathname}/`;
  const [menuOpen, setMenuOpen] = useState(false);

  // Ferme le menu mobile après un changement de page.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Navigation principale">
          <NavLinks items={mainNavigation} pathname={pathname} />
        </nav>
        <Link className="button button-primary header-cta" href="/contact/">
          Devis gratuit
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          <span className="sr-only">
            {menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          </span>
        </button>
      </div>
      <nav
        id="menu-mobile"
        className="mobile-menu"
        aria-label="Navigation principale"
        hidden={!menuOpen}
      >
        <div className="container">
          <NavLinks items={footerNavigation} pathname={pathname} />
        </div>
      </nav>
    </header>
  );
}
