import assert from "node:assert/strict";
import test from "node:test";
import { applyMetaChoice, isMeasurablePath, trackMetaConversion, trackMetaPageView } from "../app/meta-pixel.ts";

const ID = "123456789";
const realZone = Intl.DateTimeFormat.prototype.resolvedOptions;

function browser({ path = "/", saved = null, gpc = false, zone = "America/Detroit" } = {}) {
  const scripts = [];
  const state = { saved };
  globalThis.window = {
    location: { pathname: path },
    localStorage: { getItem: () => state.saved },
  };
  globalThis.document = { createElement: () => ({}), head: { appendChild: (el) => scripts.push(el) } };
  Object.defineProperty(globalThis, "navigator", { value: { globalPrivacyControl: gpc }, configurable: true });
  Intl.DateTimeFormat.prototype.resolvedOptions = () => ({ timeZone: zone });
  return { scripts, state, calls: () => globalThis.window.fbq?.queue ?? [] };
}

test.afterEach(() => { Intl.DateTimeFormat.prototype.resolvedOptions = realZone; });

test("loads once and sends one PageView per public route", () => {
  const page = browser();
  trackMetaPageView("/", ID);
  trackMetaPageView("/snapshot", ID);
  trackMetaPageView("/billing/cancel", ID);
  assert.equal(page.scripts.length, 1);
  assert.equal(page.scripts[0].src, "https://connect.facebook.net/en_US/fbevents.js");
  assert.deepEqual(page.calls(), [
    ["set", "autoConfig", false, ID],
    ["init", ID],
    ["track", "PageView"],
    ["track", "PageView"],
  ]);
  assert.equal(globalThis.window.fbq.disablePushState, true);
  assert.equal(globalThis.window.fbq.allowDuplicatePageViews, true);
});

test("never loads on private routes, without an ID, or against a visitor's choice", () => {
  for (const path of ["/billing", "/checkout/success", "/admin/blog", "/asgard", "/asgard/privacy", null]) {
    assert.equal(isMeasurablePath(path), false, String(path));
  }
  const cases = [
    [{}, "/billing/cancel", ID],
    [{}, "/", ""],
    [{ saved: "decline" }, "/", ID],
    [{ gpc: true }, "/", ID],
    [{ gpc: true, saved: "allow" }, "/", ID],
    [{ zone: "Europe/Berlin" }, "/", ID],
  ];
  for (const [options, path, id] of cases) {
    const page = browser(options);
    trackMetaPageView(path, id);
    assert.equal(page.scripts.length, 0, JSON.stringify([options, path, id]));
  }
  const allowed = browser({ zone: "Europe/Berlin", saved: "allow" });
  trackMetaPageView("/", ID);
  assert.equal(allowed.scripts.length, 1);
});

test("sends conversions without form details and stops after an opt-out", () => {
  const page = browser({ path: "/snapshot" });
  trackMetaConversion("Lead", "Free snapshot request", "abc");
  assert.equal(page.calls().length, 0);
  trackMetaPageView("/snapshot", ID);
  trackMetaConversion("Lead", "Free snapshot request", "abc");
  assert.deepEqual(page.calls().at(-1), ["track", "Lead", { content_name: "Free snapshot request" }, { eventID: "abc" }]);
  page.state.saved = "decline";
  applyMetaChoice("/snapshot");
  assert.deepEqual(page.calls().at(-1), ["consent", "revoke"]);
  const count = page.calls().length;
  trackMetaPageView("/about", ID);
  trackMetaConversion("Lead", "Free snapshot request", "def");
  assert.equal(page.calls().length, count);
  page.state.saved = "allow";
  applyMetaChoice("/snapshot");
  assert.deepEqual(page.calls().at(-1), ["consent", "grant"]);
});
