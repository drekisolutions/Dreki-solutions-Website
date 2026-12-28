"use client";

import AdMeasurementPreferences from "./AdMeasurementPreferences";

import ServicesMenu, { type ServiceLink } from "./ServicesMenu";
import Image from "next/image";
import { giveawayEmail } from "@/lib/giveaway/content";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { contact, giveawayNavRemaining, navigation } from "../site-data";
import { siteConfig } from "../site-config";
import PageTurnLink from "./PageTurnLink";
import ForgeAtmosphere, { ForgeMotionControl } from "./ForgeAtmosphere";

export default function SiteChrome({ children, serviceLinks }: { children: ReactNode; serviceLinks: ServiceLink[] }) {
  const pathname = usePathname();
  const giveaway = pathname === "/food-makers-giveaway";
  const footerEmail = giveaway ? giveawayEmail : contact.email;
  const offer = pathname === "/" || pathname === "/snapshot" || pathname === "/watch" || pathname.startsWith("/marketing/");
  const action = offer ? "#snapshot" : "/snapshot";
  const navHref = (href: string) => pathname === "/" && href.startsWith("/#") ? href.slice(1) : href;
  // Keep time-limited links out of cached HTML. Refresh open and restored tabs.
  const [showGiveaway, setShowGiveaway] = useState(false);
  useEffect(() => {
    let timer: number | undefined;
    function refresh() {
      window.clearTimeout(timer);
      const remaining = giveawayNavRemaining(Date.now());
      setShowGiveaway(remaining > 0);
      if (remaining > 0) timer = window.setTimeout(refresh, Math.min(remaining, 86_400_000));
    }
    refresh();
    window.addEventListener("pageshow", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  const topLinks = navigation.filter(item =>
    item.href !== "/#services" && (item.href !== "/food-makers-giveaway" || showGiveaway)
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [visibleEntryPath, setVisibleEntryPath] = useState<string | null>(null);
  const entryActionVisible = visibleEntryPath === pathname;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const targets = giveaway
      ? document.querySelectorAll('#top a[href="#giveaway-entry"], #giveaway-entry')
      : pathname === "/free-audit" && document.querySelectorAll("#audit-request");
    if (!targets || !targets.length) return;

    // Avoid a duplicate sticky action while either entry point is on screen.
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setVisibleEntryPath(visible.size ? pathname : null);
    }, giveaway ? { rootMargin: "-68px 0px 0px" } : { threshold: 0.15 });
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, [pathname, giveaway]);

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
            {topLinks.map((item) => (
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
          {!offer && !giveaway && <ForgeMotionControl />}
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
        {topLinks.map((item) => (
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

      {!offer && !giveaway && <ForgeAtmosphere />}
      {pathname === "/free-audit" && (
        <PageTurnLink className={`mobile-sticky-cta${entryActionVisible ? " is-hidden" : ""}`} href="#audit-request">
          {siteConfig.primaryAction.label}
        </PageTurnLink>
      )}
      {giveaway && (
        <PageTurnLink className={`mobile-sticky-cta${entryActionVisible ? " is-hidden" : ""}`} href="#giveaway-entry">
          Enter the giveaway
        </PageTurnLink>
      )}
      {!offer && pathname !== "/free-audit" && !giveaway && !/^\/(billing|checkout)(\/|$)/.test(pathname) && (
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
            <PageTurnLink href="/watch">Watch the video</PageTurnLink>
            <PageTurnLink href="/about">About</PageTurnLink>
            <PageTurnLink href="/contact">Contact</PageTurnLink>
          </nav>
          <nav className="footer-nav" aria-label="Company navigation">
            <PageTurnLink href="/privacy">Privacy</PageTurnLink>
            <PageTurnLink href="/terms">Terms</PageTurnLink>
            <AdMeasurementPreferences />
          </nav>
          <div className="footer-contact">
            <a href={`mailto:${footerEmail}`}>{footerEmail}</a>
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
          <p>
            This site uses cookies and pixels from Meta and others to measure
            visits and to measure and target ads.{" "}
            <a href="/privacy#ad-measurement-privacy">Learn more or opt out</a>.
          </p>
        </div>
      </footer>

      <div className="page-turn-curtain" aria-hidden="true">
        <span />
      </div>
    </>
  );
}
