"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { applyMetaChoice, isMeasurablePath, isMetaAllowed } from "../meta-pixel";

type Choice = "allow" | "decline";
type Control = { available: () => boolean; get: () => Choice | null; set: (choice: Choice) => void; sync: () => void };
const control = () =>
  (window as Window & { drekiAdMeasurement?: Control }).drekiAdMeasurement;

export default function AdMeasurementPreferences() {
  const pathname = usePathname();
  const [available, setAvailable] = useState(false);
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [metaOn, setMetaOn] = useState(false);
  useEffect(() => {
    const api = control();
    const isPublic = isMeasurablePath(pathname);
    if (api?.available()) api.sync();
    const frame = window.requestAnimationFrame(() => {
      const saved = api?.get() ?? null;
      setAvailable(isPublic);
      setChoice(saved);
      setMetaOn(isMetaAllowed());
      setOpen(isPublic && !saved && new URLSearchParams(window.location.search).has("oppref"));
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);
  if (!available) return null;
  function choose(value: Choice) {
    control()?.set(value);
    applyMetaChoice(pathname);
    setChoice(value);
    setMetaOn(isMetaAllowed());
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
          <p>Choose whether Dreki may use cookies to measure and target its Meta ads and to measure its ChatGPT ads. This won&apos;t affect access to the site.</p>
          <p>Meta ads: {metaOn ? "On" : "Off"}. ChatGPT ads: {choice === "allow" ? "On" : "Off"}.</p>
          <div className="ad-measurement-actions">
            <button type="button" onClick={() => choose("allow")}>Allow both</button>
            <button type="button" onClick={() => choose("decline")}>Turn both off</button>
          </div>
          <a href="/privacy#ad-measurement-privacy">Privacy details</a>
        </section>
      )}
    </div>
  );
}
