import { giveawayNavRemaining } from "../app/site-data.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validateGiveawayEntry } from "../lib/giveaway/validation.ts";
import { POST } from "../app/api/giveaway-entry/route.ts";

const entry = (overrides = {}) => ({
  owner_name: " Avery Cole ",
  business_name: "Hearth Sauce",
  email: "AVERY@hearth.example",
  website_or_instagram: "https://hearth.example",
  product_category: "Hot sauce",
  biggest_marketing_goal: "Get the jar in front of more buyers in 2027.",
  case_study_consent: true,
  rules_accepted: true,
  company_website_confirm: "",
  utm_source: "instagram",
  ...overrides,
});

function requestFor(body, headers = {}) {
  return new Request("https://www.dreki-solutions.ai/api/giveaway-entry", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://www.dreki-solutions.ai",
      "x-forwarded-for": headers["x-forwarded-for"] ?? "203.0.113.10",
      ...headers,
    },
    body: JSON.stringify(body),
  });
}

test("giveaway entry normalizes fields and keeps an empty spam trap", () => {
  const data = validateGiveawayEntry(entry());
  assert.equal(data.owner_name, "Avery Cole");
  assert.equal(data.email, "avery@hearth.example");
  assert.equal(data.company_website_confirm, "");
  assert.equal(data.source, "food-makers-giveaway-page");
  assert.equal(data.utm_source, "instagram");
  assert.equal(data.case_study_consent, true);
  assert.equal(data.rules_accepted, true);
});

test("giveaway entry rejects incomplete or unsigned submissions", () => {
  for (const override of [
    { owner_name: " " },
    { email: "not-an-email" },
    { case_study_consent: false },
    { rules_accepted: "true" },
    { biggest_marketing_goal: "" },
    { company_website_confirm: "x".repeat(201) },
  ]) {
    assert.equal(validateGiveawayEntry(entry(override)), null);
  }
  assert.equal(validateGiveawayEntry(entry({ company_website_confirm: "https://spam.example" })).company_website_confirm, "https://spam.example");
});

test("closed giveaway rejects all submissions without reading data or forwarding the webhook", async () => {
  const previous = process.env.GIVEAWAY_WEBHOOK_URL;
  const originalFetch = global.fetch;
  let called = false;
  global.fetch = async () => {
    called = true;
    throw new Error("fetch must never run");
  };
  try {
    for (const configured of [undefined, "https://example.invalid/webhook"]) {
      if (configured === undefined) delete process.env.GIVEAWAY_WEBHOOK_URL;
      else process.env.GIVEAWAY_WEBHOOK_URL = configured;
      const validRequest = requestFor(entry());
      for (const request of [
        validRequest,
        requestFor({}),
        new Request("https://www.dreki-solutions.ai/api/giveaway-entry", { method: "POST" }),
      ]) {
        const response = await POST(request);
        assert.equal(response.status, 410);
        assert.equal(response.headers.get("cache-control"), "no-store");
        const body = await response.json();
        assert.equal(body.ok, false);
        assert.equal(body.code, "entry_closed");
        assert.match(body.message, /Entries are closed/);
        assert.equal(request.bodyUsed, false);
      }
    }
    assert.equal(called, false);
  } finally {
    global.fetch = originalFetch;
    if (previous === undefined) delete process.env.GIVEAWAY_WEBHOOK_URL;
    else process.env.GIVEAWAY_WEBHOOK_URL = previous;
  }
});

test("public giveaway copy uses the Saturday announcement date and stays plain", () => {
  const files = [
    "app/food-makers-giveaway/page.tsx",
    "app/food-makers-giveaway/GiveawayForm.tsx",
    "lib/giveaway/content.ts",
    "lib/giveaway/validation.ts",
    "app/api/giveaway-entry/route.ts",
  ];
  const text = files.map((file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8")).join("\n");
  assert.match(text, /Saturday, Jan 2, 2027/);
  assert.doesNotMatch(text, /Friday, Jan 2/);
  assert.doesNotMatch(text, /[\u2013\u2014]/u);
  assert.doesNotMatch(text, /lead generation/iu);
  assert.doesNotMatch(text, /FOODMAKER600/);
  assert.doesNotMatch(text, /Old Dog/iu);
  assert.match(text, /company_website_confirm/);
  assert.match(text, /13174 Hill Highway, Manitou Beach, Michigan 49253/);
  assert.doesNotMatch(text, /brett@drekihq\.com/);
});

test("giveaway navigation expires at the start of 11:59 PM Eastern, independent of the entry flow", () => {
  const cutoff = Date.parse("2027-01-01T04:59:00Z");
  assert.equal(giveawayNavRemaining(cutoff - 1), 1);
  assert.equal(giveawayNavRemaining(cutoff), 0);
  assert.equal(giveawayNavRemaining(cutoff + 1), 0);
});
