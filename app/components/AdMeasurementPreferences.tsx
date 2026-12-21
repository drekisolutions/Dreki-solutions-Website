"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type Choice = "allow" | "decline";
type Control = { available: () => boolean; get: () => Choice | null; set: (choice: Choice) => void; sync: () => void };
const control = () =>
  (window as Window & { drekiAdMeasurement?: Control }).drekiAdMeasurement;

export default function AdMeasurementPreferences() {
  const pathname = usePathname();
  const [available, setAvailable] = useState(false);
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<Choice | null>(null);
  useEffect(() => {
    const api = control();
    const isPublic = api?.available() ?? false;
    if (isPublic) api?.sync();
    const frame = window.requestAnimationFrame(() => {
      const saved = api?.get() ?? null;
      setAvailable(isPublic);
      setChoice(saved);
      setOpen(isPublic && !saved && new URLSearchParams(window.location.search).has("oppref"));
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);
  if (!available) return null;
  function choose(value: Choice) {
    control()?.set(value);
    setChoice(value);
    setOpen(false);
  }
  return (
    <div className="ad-measurement">
      <button type="button" className="ad-measurement-toggle" aria-expanded={open}
        aria-controls="ad-measurement-options" onClick={() => setOpen(!open)}>
        Ad measurement settings
      </button>
      {open && (
        <section id="ad-measurement-options" aria-label="Ad measurement settings">
          <p>Allow optional cookies that help Dreki measure ChatGPT ads? This won&apos;t affect access to the site.</p>
          {choice && <p>Current setting: {choice === "allow" ? "Allowed" : "Off"}</p>}
          <div className="ad-measurement-actions">
            <button type="button" onClick={() => choose("allow")}>Allow measurement</button>
            <button type="button" onClick={() => choose("decline")}>Keep it off</button>
          </div>
          <a href="/privacy#ad-measurement-privacy">Privacy details</a>
        </section>
      )}
    </div>
  );
}
