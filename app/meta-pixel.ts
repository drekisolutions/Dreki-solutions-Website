// Public identifier from Meta Events Manager.
export const META_PIXEL_ID = "1172332009007644";
export const AD_MEASUREMENT_KEY = "dreki.ad-measurement.v1";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
  disablePushState: boolean;
  allowDuplicatePageViews: boolean;
};
type PixelWindow = Window & { fbq?: Fbq; _fbq?: Fbq };

// Billing links carry private tokens, and admin and Asgard are internal.
export function isMeasurablePath(pathname: string | null | undefined) {
  return Boolean(pathname) && !/^\/(billing|checkout|admin|asgard|api)(\/|$)/.test(pathname!);
}

export function savedChoice() {
  try {
    return window.localStorage.getItem(AD_MEASUREMENT_KEY);
  } catch {
    return null;
  }
}

// On by default like Google Analytics, except where a visitor has opted out,
// the browser sends Global Privacy Control, or consent must come first.
export function isMetaAllowed() {
  const choice = savedChoice();
  if (choice === "decline") return false;
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return false;
  if (choice === "allow") return true;
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  return !/^(Europe\/|Atlantic\/(Azores|Canary|Madeira|Reykjavik|Faroe))/.test(zone);
}

function load(w: PixelWindow, pixelId: string) {
  const fbq = ((...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  }) as Fbq;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  // MetaPixel sends one PageView per route, so private routes stay excluded.
  fbq.disablePushState = true;
  // Without this, Meta drops every PageView after the first full page load.
  fbq.allowDuplicatePageViews = true;
  w.fbq = fbq;
  w._fbq ??= fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  // Do not let Meta collect button clicks or page metadata automatically.
  fbq("set", "autoConfig", false, pixelId);
  fbq("init", pixelId);
}

export function trackMetaPageView(pathname: string | null, pixelId = META_PIXEL_ID) {
  if (!pixelId || !isMeasurablePath(pathname) || !isMetaAllowed()) return;
  const w = window as PixelWindow;
  if (!w.fbq) load(w, pixelId);
  w.fbq!("track", "PageView");
}

// Call only after the server confirms a submission. Send no form details.
export function trackMetaConversion(
  event: "Lead" | "CompleteRegistration",
  form: string,
  eventID?: string,
) {
  const { fbq } = window as PixelWindow;
  if (!fbq || !isMeasurablePath(window.location.pathname) || !isMetaAllowed()) return;
  fbq("track", event, { content_name: form }, ...(eventID ? [{ eventID }] : []));
}

export function applyMetaChoice(pathname: string | null) {
  const { fbq } = window as PixelWindow;
  if (!isMetaAllowed()) fbq?.("consent", "revoke");
  else if (fbq) fbq("consent", "grant");
  else trackMetaPageView(pathname);
}
