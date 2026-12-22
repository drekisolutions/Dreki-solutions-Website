"use client";

import AdMeasurementPreferences from "./AdMeasurementPreferences";

import ServicesMenu, { type ServiceLink } from "./ServicesMenu";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { contact, navigation } from "../site-data";
import { siteConfig } from "../site-config";
import PageTurnLink from "./PageTurnLink";
import ForgeAtmosphere, { ForgeMotionControl } from "./ForgeAtmosphere";

export default function SiteChrome({ children, serviceLinks }: { children: ReactNode; serviceLinks: ServiceLink[] }) {
  const pathname = usePathname();
  const offer = pathname === "/" || pathname === "/snapshot" || pathname.startsWith("/marketing/");
  const action = offer ? "#snapshot" : "/snapshot";
  const navHref = (href: string) => pathname === "/" && href.startsWith("/#") ? href.slice(1) : href;
  const [menuOpen, setMenuOpen] = useState(false);
  const [visibleEntryPath, setVisibleEntryPath] = useState<string | null>(null);
  const entryFormVisible = visibleEntryPath === pathname;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const formId =
      pathname === "/free-audit"
        ? "audit-request"
        : pathname === "/food-makers-giveaway"
          ? "giveaway-entry"
          : null;
    if (!formId) return;
    const form = document.getElementById(formId);
    if (!form) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisibleEntryPath(entry.isIntersecting ? pathname : null),
      { threshold: 0.15 },
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 981px)");
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);

    const handleMenuKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.key === "Escape") {
        setMenuOpen(false);
        window.requestAnimationFrame(() => menuButtonRef.current?.focus());
        return;
      }

      if (event.key !== "Tab") return;

      const menuLinks = Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>("button, a[href]") ?? [],
      ).filter(element => !element.closest("[hidden]"));
      const focusable = menuButtonRef.current
        ? [menuButtonRef.current, ...menuLinks]
        : menuLinks;

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      } else if (!focusable.some((element) => element === active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleMenuKeyDown);
    document.body.dataset.menuOpen = "true";
    window.requestAnimationFrame(() => {
      menuRef.current?.querySelector<HTMLElement>("button, a[href]")?.focus();
    });

    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("keydown", handleMenuKeyDown);
      delete document.body.dataset.menuOpen;
    };
  }, [menuOpen]);

  if (pathname.startsWith("/admin"))
    return (
      <>
        <a className="skip-link" href="#main-content">
          Skip to editor
        </a>
        <div className="editor-motion-bar">
          <ForgeMotionControl />
        </div>
        {children}
        <ForgeAtmosphere />
      </>
    );

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header" aria-label="Primary">
        <PageTurnLink
          className="brand-link"
          href="/"
          aria-label="Dreki Solutions home"
          onNavigate={() => setMenuOpen(false)}
        >
          <Image
            src="/brand/dreki-logo-horizontal-768.webp"
            alt="Dreki Solutions"
            width={768}
            height={231}
            priority
            unoptimized
          />
        </PageTurnLink>

        <div className="header-right">
          <nav className="desktop-nav" aria-label="Main navigation">
            <ServicesMenu key={pathname} links={serviceLinks} pathname={pathname} />
            {navigation.filter(item => item.href !== "/#services").map((item) => (
              <PageTurnLink
                href={navHref(item.href)}
                key={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </PageTurnLink>
            ))}
          </nav>
          <PageTurnLink
            className="header-cta"
            href={action}
            onNavigate={() => setMenuOpen(false)}
          >
            Request a free snapshot
          </PageTurnLink>
          {!offer && <ForgeMotionControl />}
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>

        <span className="header-divider" aria-hidden="true">
          <span className="header-divider__glare" key={pathname} />
        </span>
      </header>

      <nav
        ref={menuRef}
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        id="mobile-menu"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <ServicesMenu key={String(menuOpen)} mobile links={serviceLinks} pathname={pathname}
          onNavigate={() => setMenuOpen(false)} />
        {navigation.filter(item => item.href !== "/#services").map((item) => (
          <PageTurnLink
            href={navHref(item.href)}
            key={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            onNavigate={() => setMenuOpen(false)}
          >
            {item.label}
          </PageTurnLink>
        ))}
      </nav>

      {children}

      {!offer && <ForgeAtmosphere />}
      {pathname === "/free-audit" && (
        <PageTurnLink className={`mobile-sticky-cta${entryFormVisible ? " is-hidden" : ""}`} href="#audit-request">
          {siteConfig.primaryAction.label}
        </PageTurnLink>
      )}
      {pathname === "/food-makers-giveaway" && (
        <PageTurnLink className={`mobile-sticky-cta${entryFormVisible ? " is-hidden" : ""}`} href="#giveaway-entry">
          Enter the giveaway
        </PageTurnLink>
      )}
      {!offer && pathname !== "/free-audit" && pathname !== "/food-makers-giveaway" && !/^\/(billing|checkout)(\/|$)/.test(pathname) && (
        <PageTurnLink className="mobile-sticky-cta" href={action}>Request a free snapshot</PageTurnLink>
      )}

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <PageTurnLink href="/" aria-label="Dreki Solutions home">
              <Image
                src="/brand/dreki-logo-horizontal-768.webp"
                alt="Dreki Solutions"
                width={768}
                height={231}
                unoptimized
              />
            </PageTurnLink>
            <p>
              SEO and AI search, ads and creative, video, outbound leads and analytics for small businesses.
            </p>
            <p className="footer-certification">
              SBA-certified Service-Disabled Veteran-Owned Small Business
              (SDVOSB)
            </p>
            <span>Manitou Beach, Michigan</span>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <PageTurnLink href={action}>Free snapshot</PageTurnLink>
            <PageTurnLink href="/about">About</PageTurnLink>
            <PageTurnLink href="/contact">Contact</PageTurnLink>
          </nav>
          <nav className="footer-nav" aria-label="Company navigation">
            <PageTurnLink href="/blog">Blog</PageTurnLink>
            <PageTurnLink href="/privacy">Privacy</PageTurnLink>
            <PageTurnLink href="/terms">Terms</PageTurnLink>
            <AdMeasurementPreferences />
          </nav>
          <div className="footer-contact">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
          </div>
        </div>

        <div className="footer-legal">
          <p>© 2026 Dreki Solutions LLC. All rights reserved.</p>
          <p>
            Dreki Solutions names, marks, original software concepts, and
            demonstration materials are proprietary to Dreki Solutions LLC
            unless otherwise stated. Unauthorized copying or redistribution is
            prohibited.
          </p>
          <p>
            Site information is general in nature and does not create a
            professional-services relationship.
          </p>
        </div>
      </footer>

      <div className="page-turn-curtain" aria-hidden="true">
        <span />
      </div>
    </>
  );
}
