import { useEffect, useRef, useState } from "react";
import { ChartColumn, ChevronDown, LayoutGrid, Megaphone, Play, Search, Users } from "lucide-react";
import PageTurnLink from "./PageTurnLink";

export type ServiceLink = { area: string; path: string };
const icons = [Search, Megaphone, Play, Users, ChartColumn];

export default function ServicesMenu({ links, pathname, mobile, onNavigate }: {
  links: ServiceLink[];
  pathname: string;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const [mode, setMode] = useState<"hover" | "open" | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = mobile ? "mobile-services" : "desktop-services";
  const expanded = mode !== null;
  const overview = pathname === "/" ? "#services" : "/#services";

  useEffect(() => {
    if (!expanded) return;
    if (mobile) {
      const collapse = (event: KeyboardEvent) => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        setMode(null);
        trigger.current?.focus();
      };
      document.addEventListener("keydown", collapse, true);
      return () => document.removeEventListener("keydown", collapse, true);
    }
    const dismiss = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setMode(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (root.current?.contains(document.activeElement)) trigger.current?.focus();
      setMode(null);
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded, mobile]);

  function select() {
    setMode(null);
    onNavigate?.();
  }

  return <div className="services-menu" ref={root}
    onPointerEnter={event => {
      if (!mobile && event.pointerType === "mouse") setMode(current => current ?? "hover");
    }}
    onPointerLeave={() => {
      if (mode === "hover" && !root.current?.querySelector("a:focus")) setMode(null);
    }}
  >
    <button ref={trigger} className="services-toggle" type="button"
      aria-controls={id} aria-expanded={expanded}
      data-active={pathname.startsWith("/marketing/") || undefined}
      onClick={() => setMode(current => current === "open" ? null : "open")}
      onKeyDown={event => {
        if (event.key !== "ArrowDown") return;
        event.preventDefault();
        setMode("open");
        requestAnimationFrame(() => root.current?.querySelector("a")?.focus());
      }}
    >
      Services <ChevronDown size={15} aria-hidden />
    </button>
    <div id={id} className="services-panel" hidden={!expanded}>
      {links.map(({area, path}, index) => {
        const Icon = icons[index] ?? LayoutGrid;
        return <PageTurnLink key={path} href={path} onNavigate={select}
          aria-current={pathname === path ? "page" : undefined}>
          <Icon size={18} aria-hidden />{area}
        </PageTurnLink>;
      })}
      <PageTurnLink href={overview} onNavigate={select}>
        <LayoutGrid size={18} aria-hidden />All services
      </PageTurnLink>
    </div>
  </div>;
}
