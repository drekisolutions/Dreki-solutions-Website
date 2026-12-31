import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { copy } from "../app/offer/copy.ts";
import { industrial, industrialService } from "../app/offer/industrial.ts";

import { marketingPages } from "../app/offer/marketing.ts";

const ORIGIN = "https://www.dreki-solutions.ai";

const routeExpectations = [
  {
    path: "/food-makers-giveaway",
    title: "New Year, New Marketing Giveaway | Dreki Solutions",
    h1: "New Year, New Marketing Giveaway",
    indexable: false,
    socialImage: true,
  },
  ...marketingPages.map(page => ({
    path: page.path, title: page.title + " | Dreki Solutions",
    h1: page.headline, indexable: true, socialImage: true
  })),
  {
    path: "/terms",
    title: "Terms and Conditions | Dreki Solutions",
    h1: "Terms and Conditions",
    indexable: true,
    socialImage: true,
  },
  {
    path: "/free-audit",
    title: "Digital Presence Snapshot Request | Dreki Solutions",
    h1: "See your business the way customers do.",
    indexable: false,
    socialImage: true,
  },
  {
    path: "/",
    title:
      "Industrial Workflow Automation in Michigan | Dreki Solutions",
    h1: "Keep your industrial business moving.",
    indexable: true,
    socialImage: true,
  },
  {
    path: "/snapshot",
    title: "Free Digital Presence Snapshot | Dreki Solutions",
    h1: "Request your free digital presence snapshot.",
    indexable: true,
    socialImage: true,
  },
  {
    path: "/watch",
    title: "Watch a Brand Get Built in 74 Seconds | Dreki Solutions",
    h1: "Can customers find you? Would they know you?",
    indexable: true,
    socialImage: true,
  },
  {
    path: "/social-media-marketing",
    title: "Social Media Marketing for Small Businesses | Dreki Solutions",
    h1: "Social media marketing for small businesses",
    indexable: true,
    socialImage: true,
  },
  {
    path: "/brand-development",
    title: "Brand Development for Small Businesses | Dreki Solutions",
    h1: "Brand development for small businesses",
    indexable: true,
    socialImage: true,
  },
  {
    path: "/about",
    title: "About Brett Moser & Dreki Solutions | Dreki Solutions",
    h1: "Good work deserves to keep moving.",
    indexable: true,
    socialImage: true,
  },
  {
    path: "/contact",
    title: "Contact Dreki for Industrial Workflow Automation | Dreki Solutions",
    h1: "Tell us about your business.",
    indexable: true,
    socialImage: true,
  },
  {
    path: "/book",
    title: "Request an Industrial Workflow Consultation | Dreki Solutions",
    h1: "Talk through your workflow.",
    indexable: true,
    socialImage: true,
  },
  {
    path: "/thank-you",
    title: "Thank You | Dreki Solutions",
    h1: "Thank you for reaching out.",
    indexable: false,
    socialImage: false,
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Dreki Solutions",
    h1: "Privacy Policy",
    indexable: true,
    socialImage: true,
  },
];

const primaryNavigation = ["/#services", "/#snapshot", "/#how-it-works", "/#faq", "/about"];

const retiredRoutes = [
  "/agents",
  "/agents/customer-response",
  "/industries",
  "/industries/service-businesses",
  "/services",
  "/products",
  "/portfolio",
  "/engagements",
  "/blog",
  "/blog/old-article",
];

const forbiddenPublicClaims = [
  "guaranteed results",
  "guaranteed rankings",
  "guaranteed savings",
  "trusted by",
  "proven roi",
  "customer success story",
  "customers include",
  "our clients have",
  "google partner",
  "google partnership",
  "google certified",
  "google endorsement",
  "google affiliation",
  "delivered in 30 days",
];

const retiredPublicTerms = [
  "LeadpulseAI",
  "ReviewShield",
  "SocialPulse",
  "Valkyrie 135",
  "Skyfar",
  "Declare Ready",
  "Squawk Sheet AD",
  "Trend Sentinel",
  "Rotor Log",
];

let workerPromise;
const responses = new Map();

function decodeHtml(value) {
  const namedEntities = {
    amp: "&",
    apos: "'",
    gt: ">",
    hellip: "…",
    ldquo: "“",
    lt: "<",
    mdash: "\u2014",
    middot: "·",
    nbsp: " ",
    ndash: "\u2013",
    quot: '"',
    rdquo: "”",
    rsquo: "’",
  };

  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, code) =>
      String.fromCodePoint(Number.parseInt(code, 16)),
    )
    .replace(/&#(\d+);/g, (_, code) =>
      String.fromCodePoint(Number.parseInt(code, 10)),
    )
    .replace(/&([a-z]+);/gi, (entity, name) =>
      Object.hasOwn(namedEntities, name.toLowerCase())
        ? namedEntities[name.toLowerCase()]
        : entity,
    );
}

function textContent(markup) {
  return decodeHtml(markup.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function visibleMarkup(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<template\b[\s\S]*?<\/template>/gi, " ");
}

function attributesFor(tag) {
  const attributes = new Map();
  const pattern = /([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;

  for (const match of tag.matchAll(pattern)) {
    attributes.set(
      match[1].toLowerCase(),
      decodeHtml(match[2] ?? match[3] ?? match[4] ?? ""),
    );
  }

  return attributes;
}

function tagsNamed(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map(
    (match) => match[0],
  );
}

function canonicalFor(path) {
  return new URL(path, `${ORIGIN}/`).toString();
}

async function fetchBuilt(path) {
  if (responses.has(path)) return responses.get(path);

  if (!workerPromise) {
    workerPromise = (async () => {
      const workerUrl = new URL("../dist/server/index.js", import.meta.url);
      workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
      return (await import(workerUrl.href)).default;
    })();
  }

  const worker = await workerPromise;
  const response = await worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: path.endsWith(".xml") ? "application/xml" : "*/*" },
    }),
    {
      ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );
  const result = {
    location: response.headers.get("location"),
    status: response.status,
    contentType: response.headers.get("content-type") ?? "",
    body: await response.text(),
  };
  responses.set(path, result);
  return result;
}

test("server-renders every published route with one specific H1 and canonical URL", async () => {
  for (const expected of routeExpectations) {
    const { status, contentType, body } = await fetchBuilt(expected.path);
    assert.equal(status, 200, `${expected.path} must return 200`);
    assert.match(
      contentType,
      /^text\/html\b/i,
      `${expected.path} must return HTML`,
    );
    assert.match(
      body,
      /<main\b/i,
      `${expected.path} must render a main landmark`,
    );

    const title = body.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    assert.equal(textContent(title?.[1] ?? ""), expected.title);

    const h1s = [...body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
    assert.equal(h1s.length, 1, `${expected.path} must render exactly one H1`);
    assert.equal(textContent(h1s[0]?.[1] ?? ""), expected.h1);

    const canonicalLinks = tagsNamed(body, "link")
      .map(attributesFor)
      .filter((attributes) => attributes.get("rel") === "canonical")
      .map((attributes) => attributes.get("href"));
    assert.deepEqual(
      canonicalLinks,
      [canonicalFor(expected.path)],
      `${expected.path} must declare its production www canonical once`,
    );

    const wordCount = textContent(visibleMarkup(body)).split(/\s+/).length;
    assert.ok(
      wordCount >= 120,
      `${expected.path} needs meaningful server-rendered copy; found ${wordCount} words`,
    );
  }
});

test("redirects retired agent, industry, product, and portfolio routes to the homepage", async () => {
  for (const path of retiredRoutes) {
    const { status, location } = await fetchBuilt(path);
    assert.ok([301, 308].includes(status), `${path} returned ${status}`);
    assert.equal(new URL(location, "http://localhost").pathname, "/");
  }
});

test("keeps primary navigation focused on industrial workflows and preserves the snapshot on legacy pages", async () => {
  for (const expected of routeExpectations) {
    const markup = visibleMarkup((await fetchBuilt(expected.path)).body);
    const hrefs = tagsNamed(markup, "a").map((tag) =>
      attributesFor(tag).get("href"),
    );

    for (const id of ["desktop-services", "mobile-services"]) {
      const trigger = tagsNamed(markup, "button").map(attributesFor).find(tag => tag.get("aria-controls") === id);
      assert.equal(trigger?.get("aria-expanded"), "false");
      const panel = markup.split('id="' + id + '"')[1]?.split("</div>")[0];
      assert.ok(panel, id);
      const paths = tagsNamed(panel, "a").map(tag => attributesFor(tag).get("href"));
      assert.deepEqual(paths, [...industrial.services.items.map(item => "/#" + item.id), expected.path === "/" ? "#services" : "/#services"]);
    }

    assert.ok(!hrefs.includes(expected.path === "/" ? "#search" : "/#search"), "SEO belongs under Services");
    for (const route of primaryNavigation) {
      assert.ok(hrefs.includes(expected.path === "/" && route.startsWith("/#") ? route.slice(1) : route), `${expected.path} is missing ${route}`);
    }

    assert.ok(
      hrefs.includes((["/snapshot", "/watch"].includes(expected.path) || expected.path.startsWith("/marketing/")) ? "#snapshot" : (["/social-media-marketing","/brand-development","/free-audit"].includes(expected.path) ? "/snapshot" : "/book")),
      `${expected.path} is missing the primary snapshot action`,
    );
  }

  const homeHrefs = tagsNamed(
    visibleMarkup((await fetchBuilt("/")).body),
    "a",
  ).map((tag) => attributesFor(tag).get("href"));
  assert.equal(
    homeHrefs.includes("/terms"),
    true,
    "published terms must be available from site navigation",
  );
});

test("renders exact contact details and preserves the complete governed lead form", async () => {
  const markup = visibleMarkup((await fetchBuilt("/contact")).body);
  const text = textContent(markup);
  const hrefs = tagsNamed(markup, "a").map((tag) =>
    attributesFor(tag).get("href"),
  );
  const leadFormSource = await readFile(
    new URL("../app/components/lead-form/LeadForm.tsx", import.meta.url),
    "utf8",
  );

  assert.ok(hrefs.includes("tel:+15172157573"));
  assert.ok(hrefs.includes("mailto:brett@dreki-solutions.ai"));
  assert.match(text, /\(517\) 215-7573/);
  assert.match(text, /brett@dreki-solutions\.ai/);

  const sourceFieldNames = [
    ...tagsNamed(leadFormSource, "input"),
    ...tagsNamed(leadFormSource, "select"),
    ...tagsNamed(leadFormSource, "textarea"),
  ]
    .map((tag) => attributesFor(tag).get("name"))
    .filter(Boolean)
    .sort();
  const expectedFieldNames = [
    "areaOfInterest",
    "company",
    "contactWebsite",
    "email",
    "fullName",
    "industry",
    "marketingConsent",
    "phone",
    "processingAcknowledgment",
    "timeline",
    "workflowChallenge",
  ].sort();

  assert.deepEqual(sourceFieldNames, expectedFieldNames);
  for (const retiredField of [
    "businessName",
    "contactMethod",
    "website",
    "workflow",
  ]) {
    assert.equal(
      sourceFieldNames.includes(retiredField),
      false,
      `retired form field ${retiredField} must not return`,
    );
  }
  assert.match(
    leadFormSource,
    /\bname="contactWebsite"[\s\S]*?\btabIndex=\{-1\}/i,
  );

  if (/<form\b/i.test(markup)) {
    const renderedFieldNames = [
      ...tagsNamed(markup, "input"),
      ...tagsNamed(markup, "select"),
      ...tagsNamed(markup, "textarea"),
    ]
      .map((tag) => attributesFor(tag).get("name"))
      .filter(Boolean)
      .sort();
    assert.deepEqual(renderedFieldNames, expectedFieldNames);
    assert.match(markup, /\bname="contactWebsite"[^>]*\btabindex="-1"/i);
  } else {
    assert.match(text, /The secure online intake is not active yet\./i);
    assert.match(text, /Dreki will arrange the call directly\./i);
    assert.ok(
      hrefs.includes("mailto:brett@dreki-solutions.ai?subject=Call%20request"),
      "unconfigured lead capture must retain a direct request path",
    );
  }
});

test("existing service pages retain deliverables without public prices", async () => {
  const socialTexts = [
    textContent(
      visibleMarkup((await fetchBuilt("/social-media-marketing")).body),
    ),
  ];
  for (const text of socialTexts)
    for (const expected of [
      "30 static ad posts",
      "20 posts and 8 videos",
    ])
      assert.ok(
        text.includes(expected),
        `social offer must include ${expected}`,
      );
  const brandTexts = [
    textContent(visibleMarkup((await fetchBuilt("/brand-development")).body)),
  ];
  for (const text of brandTexts)
    for (const expected of [
      "Business brand kit",
      "Owner personal brand development",
      "Monthly content retainer",
    ])
      assert.ok(
        text.includes(expected),
        `brand offer must include ${expected}`,
      );
  for (const text of [...socialTexts, ...brandTexts])
    assert.doesNotMatch(text, /\$\s*\d/);
});

test("Marketing copy without public pricing, actions, order, fields and FAQ schema", async () => {
  const { body } = await fetchBuilt("/");
  const markup = visibleMarkup(body);
  const text = textContent(markup);
  let position = -1;
  for (const id of ["top","services","search","how-it-works","about","faq","snapshot"]) {
    const index = markup.indexOf('id="'+id+'"');
    assert.ok(index > position, id);
    position = index;
  }
  const check = value => {
    if (typeof value === "string") assert.ok(text.includes(value), value);
    else Object.values(value).forEach(check);
  };
  check(industrial.hero); check(industrial.watch); check(industrial.search); check(industrial.steps); check(industrial.about); check(industrial.faq); check(industrial.closing); for (const {title,text:detail,id} of industrial.services.items) {check(title); check(detail); assert.ok(markup.includes('id="'+id+'"'));}
  assert.deepEqual(industrial.services.items.map(item => item.title), ["Quote and sales workflow", "Customer and product support", "Day-to-day operations"]);
  assert.doesNotMatch(text, /\$\s*\d|\bUSD\b|bank transfer|credited in full/i);
  assert.doesNotMatch(body, /\$3,?500|\$10,?000|"(?:price|priceCurrency|priceSpecification)"\s*:/i);
  assert.doesNotMatch(text, /commercial contractors|workflow diagnostic|AI revenue and operations partner|\$1,000 a month|\$1,500|\$750|coming soon|manage billing|owner editor|[\u2013\u2014]/i);
  assert.ok((text.match(/Request a workflow consultation/g) ?? []).length >= 4); assert.match(text, /full audit is separate paid work/i);
  assert.equal(tagsNamed(markup, "details").length, industrial.faq.questions.length);
  const schemas = Array.from(body.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs), m => JSON.parse(m[1]));
  assert.deepEqual(schemas.find(s => s["@type"] === "Service"), industrialService);
  assert.ok(schemas.some(s => s["@type"] === "Organization" && s["@id"] === industrialService.provider["@id"]));
  assert.doesNotMatch(JSON.stringify(schemas), /"(aggregateRating|review|award|foundingDate|streetAddress|numberOfEmployees|sameAs)":/);
  const questions = schemas.find(s => s["@type"] === "FAQPage").mainEntity;
  assert.deepEqual(questions.map(q => ({question:q.name,answer:q.acceptedAnswer.text})),industrial.faq.questions);
  for (const path of ["/snapshot"]) {
    const html = (await fetchBuilt(path)).body;
    assert.doesNotMatch(html, /operations and quote-flow snapshot|where do quotes or follow-up slow down/i);
    const page = visibleMarkup(html);
    assert.match(textContent(page), /Request your free digital presence snapshot\./);
    assert.match(textContent(page), /What would you like us to look at in your business\?/);
    assert.doesNotMatch(page, /class="kicker">\s*\d+\s*\//);
    const names = [...tagsNamed(page,"input"),...tagsNamed(page,"textarea")].map(t => attributesFor(t).get("name")).sort();
    assert.deepEqual(names, ["firstName","lastName","email","company","website","phone","bottleneck","company_url_confirm","termsAccepted"].sort());
    assert.doesNotMatch(textContent(page), /[\u2013\u2014]/);
  }
});

test("publishes only indexable routes in sitemap and protects utility paths in robots", async () => {
  const sitemap = await fetchBuilt("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.contentType, /(?:application|text)\/xml/i);

  for (const expected of routeExpectations) {
    const escapedUrl = canonicalFor(expected.path).replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&",
    );
    if (expected.indexable) {
      assert.match(sitemap.body, new RegExp(`<loc>${escapedUrl}</loc>`));
    } else {
      assert.doesNotMatch(sitemap.body, new RegExp(`<loc>${escapedUrl}</loc>`));
    }
  }
  assert.match(
    sitemap.body,
    /<loc>https:\/\/www\.dreki-solutions\.ai\/terms<\/loc>/i,
  );
  assert.doesNotMatch(sitemap.body, /https:\/\/dreki-solutions\.ai/i);

  const robots = await fetchBuilt("/robots.txt");
  assert.equal(robots.status, 200);
  assert.match(robots.contentType, /^text\/plain\b/i);
  assert.match(robots.body, /^User-Agent: \*/m);
  assert.match(robots.body, /^Allow: \/$/m);
  assert.match(robots.body, /^Disallow: \/api\/$/m);
  assert.doesNotMatch(
    robots.body,
    /^Disallow: \/thank-you$/m,
    "the crawler must be able to read thank-you's noindex directive",
  );
  assert.match(
    robots.body,
    /^Sitemap: https:\/\/www\.dreki-solutions\.ai\/sitemap\.xml$/m,
  );
  assert.match(robots.body, /^Host: https:\/\/www\.dreki-solutions\.ai\/$/m);

  const thankYouHtml = (await fetchBuilt("/thank-you")).body;
  const thankYouRobots = tagsNamed(thankYouHtml, "meta")
    .map(attributesFor)
    .filter((attributes) => attributes.get("name") === "robots")
    .map((attributes) => attributes.get("content")?.toLowerCase() ?? "");
  assert.ok(
    thankYouRobots.some(
      (content) => content.includes("noindex") && content.includes("nofollow"),
    ),
    "/thank-you must be noindex, nofollow",
  );

  const terms = await fetchBuilt("/terms");
  assert.equal(
    terms.status,
    200,
    "messaging terms must be publicly accessible",
  );
  const termsRobots = tagsNamed(terms.body, "meta")
    .map(attributesFor)
    .filter((attributes) => attributes.get("name") === "robots")
    .map((attributes) => attributes.get("content")?.toLowerCase() ?? "");
  assert.ok(
    termsRobots.every((content) => !content.includes("noindex")),
    "published terms must be indexable",
  );
});

test("serves the production social card at 1200x630", async () => {
  const image = await readFile(new URL("../public/og.png", import.meta.url));
  assert.equal(image.subarray(1, 4).toString("ascii"), "PNG");
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
});

test("references the production social card from every marketing route", async () => {
  for (const expected of routeExpectations.filter(
    (route) => route.socialImage,
  )) {
    const html = (await fetchBuilt(expected.path)).body;
    const metadataImages = tagsNamed(html, "meta")
      .map(attributesFor)
      .filter((attributes) =>
        ["og:image", "twitter:image"].includes(
          attributes.get("property") ?? attributes.get("name") ?? "",
        ),
      )
      .map((attributes) => attributes.get("content"));
    assert.ok(
      metadataImages.includes(`${ORIGIN}/og.png`),
      `${expected.path} must reference the production social card`,
    );
    assert.equal(
      metadataImages.some((value) => value?.includes("/og-wide.png")),
      false,
      `${expected.path} must not reference the retired social card`,
    );
  }
});

test("keeps unsupported claims and retired product names out of public copy", async () => {
  for (const expected of routeExpectations) {
    const text = textContent(
      visibleMarkup((await fetchBuilt(expected.path)).body),
    ).toLowerCase();

    assert.doesNotMatch(text, /lead\s+generation/i);
    for (const claim of forbiddenPublicClaims) {
      assert.equal(
        text.includes(claim),
        false,
        `${expected.path} contains unsupported public claim: ${claim}`,
      );
    }
    for (const term of retiredPublicTerms) {
      assert.equal(
        text.includes(term.toLowerCase()),
        false,
        `${expected.path} contains retired product name: ${term}`,
      );
    }
  }
});

test("audit opt-in displays disclosures and separates SMS from required policy agreement", async () => {
  const markup = visibleMarkup((await fetchBuilt("/free-audit")).body);
  const text = textContent(markup);
  for (const phrase of [
    "opt-in confirmations",
    "appointment reminders",
    "order and waitlist updates",
    "client project updates",
    "No marketing or promotional texts.",
    "Message frequency varies.",
    "Msg & data rates may apply.",
    "Reply HELP for help.",
    "Reply STOP to opt out.",
    "Consent is optional and not a condition of purchase.",
  ]) {
    assert.ok(text.includes(phrase), `Missing audit disclosure: ${phrase}`);
  }
  const inputs = tagsNamed(markup, "input").map(attributesFor);
  const sms = inputs.find((attrs) => attrs.get("name") === "smsConsent");
  const terms = inputs.find((attrs) => attrs.get("name") === "termsAccepted");
  assert.equal(sms.get("type"), "checkbox");
  assert.equal(terms.get("type"), "checkbox");
  const smsTag = tagsNamed(markup, "input").find((tag) =>
    tag.includes('name="smsConsent"'),
  );
  const termsTag = tagsNamed(markup, "input").find((tag) =>
    tag.includes('name="termsAccepted"'),
  );
  assert.doesNotMatch(smsTag, /\b(?:required|checked)(?:[\s=>])/);
  assert.match(termsTag, /\brequired(?:[\s=>])/);
  assert.doesNotMatch(termsTag, /\bchecked(?:[\s=>])/);
  for (const href of ["/terms", "/privacy"]) {
    assert.ok(
      tagsNamed(markup, "a")
        .map(attributesFor)
        .some(
          (attrs) =>
            attrs.get("href") === href && attrs.get("target") === "_blank",
        ),
    );
  }
});

test("SBA certification is visible in the shared footer and About content", async () => {
  const designation =
    "SBA-certified Service-Disabled Veteran-Owned Small Business (SDVOSB)";
  for (const path of ["/", "/about", "/contact"]) {
    const { status, body } = await fetchBuilt(path);
    assert.equal(status, 200);
    const footer =
      visibleMarkup(body).match(/<footer\b[\s\S]*?<\/footer>/i)?.[0] ?? "";
    assert.ok(
      textContent(footer).includes(designation),
      `${path} footer certification`,
    );
    if (path === "/about") {
      const main =
        visibleMarkup(body).match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? "";
      assert.ok(
        textContent(main).includes(`Dreki Solutions LLC is an ${designation}.`),
      );
    }
  }
});

test("old public checkout links offer an inquiry without tracking private billing links", async () => {
  for (const path of [
    "/checkout/social-media-marketing",
    "/checkout/monthly-content-retainer",
    "/checkout/business-brand-kit",
    "/checkout/owner-personal-brand",
    "/billing",
    "/billing/cancel?token=invalid",
  ]) {
    const { status, body } = await fetchBuilt(path);
    assert.equal(status, 200, path);
    const markup = visibleMarkup(body);
    assert.doesNotMatch(
      markup,
      /<script[^>]+src=["'][^"']*(googletagmanager|cloudflareinsights)/i,
      path,
    );
    assert.doesNotMatch(markup, /class=["'][^"']*mobile-sticky-cta/i, path);
    if (path.startsWith("/checkout/")) {
      assert.match(markup, /href="\/contact"/);
      assert.doesNotMatch(textContent(markup), /\$\s*\d/);
      assert.doesNotMatch(markup, /type="radio"/);
    }
    if (path.startsWith("/billing/cancel"))
      assert.ok(textContent(markup).includes("expired or is invalid"));
  }
});


test("distinguishes the free snapshot from the paid full audit", async () => {
  for (const path of ["/free-audit", "/social-media-marketing", "/brand-development"]) {
    const markup = visibleMarkup((await fetchBuilt(path)).body);
    assert.match(markup, /free digital presence snapshot/i);
    assert.match(markup, /a full audit is a separate, paid service/i);
    assert.doesNotMatch(markup, /free (?:digital presence )?audit\b/i);
  }
});

test("offers the free snapshot by email when JavaScript is disabled", async () => {
  for (const path of ["/free-audit"]) {
    const { body } = await fetchBuilt(path);
    const fallback = body.split("<noscript>").slice(1).map((part) => part.split("</noscript>")[0]);
    assert.ok(fallback.some((part) => part.includes("Free%20digital%20presence%20snapshot%20request") && part.includes("request your free snapshot by email")));
    assert.doesNotMatch(body, /request your audit by email/i);
  }
});

test("OpenAI Ads pixel is in the head and loads only after approval on marketing pages", async () => {
  const { body } = await fetchBuilt("/");
  const head = body.split("</head>")[0];
  const tag = head.split('id="openai-ads-pixel"')[1];
  assert.ok(tag, "bootstrap is not inside the head");
  const code = tag.slice(tag.indexOf(">") + 1).split("</script>")[0];
  function sandbox(pathname, saved) {
    const appended = [];
    const document = { createElement: () => ({}), head: { appendChild: (el) => appended.push(el) } };
    const window = { location: { pathname }, localStorage: {
      getItem: () => saved, setItem: (_key, value) => { saved = value; },
    } };
    runInNewContext(code, { window, document });
    return { window, appended, saved: () => saved };
  }

  const fresh = sandbox("/free-audit", null);
  assert.equal(fresh.appended.length, 0);
  fresh.window.drekiAdMeasurement.set("decline");
  assert.equal(fresh.appended.length, 0);
  fresh.window.drekiAdMeasurement.set("allow");
  assert.equal(fresh.saved(), "allow");
  assert.equal(fresh.appended[0].src, "https://bzrcdn.openai.com/sdk/oaiq.min.js");
  const q = fresh.window.oaiq.q;
  assert.equal(q[0][0], "consent");
  assert.equal(q[1][0], "init");
  assert.equal(q[1][1].pixelId, "K6iwLbsMeVuJ82eNgCtXPE");
  fresh.window.drekiAdMeasurement.set("allow");
  assert.equal(fresh.appended.length, 1);
  fresh.window.drekiAdMeasurement.set("decline");
  assert.equal(q.at(-1)[0], "consent");
  assert.equal(q.at(-1)[1], false);

  assert.equal(sandbox("/", "allow").appended.length, 1);
  for (const path of ["/billing/cancel", "/checkout/success", "/admin/blog", "/asgard"]) {
    const excluded = sandbox(path, "allow");
    excluded.window.drekiAdMeasurement.set("allow");
    assert.equal(excluded.appended.length, 0, path);
  }
});

test("five legacy marketing pages keep their visible service, FAQ and snapshot", async () => {
  const home = visibleMarkup((await fetchBuilt("/")).body);
  const links = tagsNamed(home, "a").map(attributesFor).filter(tag => tag.get("class") === "capability");
  assert.equal(links.length, 0);
  for (const key of ["path", "title", "description", "headline"]) {
    assert.equal(new Set(marketingPages.map(page => page[key])).size, 5);
  }
  for (const page of marketingPages) {
    // Legacy pages remain individually reachable; they are no longer the home service cards.
    const {body} = await fetchBuilt(page.path);
    const markup = visibleMarkup(body);
    const text = textContent(markup);
    const schemas = Array.from(body.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs), m => JSON.parse(m[1]));
    const schema = type => schemas.find(item => item["@type"] === type);
    assert.equal(schema("Service").url, ORIGIN + page.path);
    assert.equal(schema("Service").description, page.answer);
    assert.equal(schema("BreadcrumbList").itemListElement.at(-1).item, ORIGIN + page.path);
    assert.deepEqual(schema("FAQPage").mainEntity.map(q => [q.name,q.acceptedAnswer.text]),page.questions);
    for (const line of [page.answer, ...page.questions.flat(), copy.snapshot.title]) assert.ok(text.includes(line), line);
    assert.ok(tagsNamed(markup, "form").some(tag => attributesFor(tag).get("action") === "/api/snapshot-requests"));
    assert.ok(tagsNamed(body, "meta").map(attributesFor).some(tag => tag.get("name")==="description" && tag.get("content")===page.description));
  }
});

test("home page explains industrial bottlenecks before the services and keeps legacy video off the front page", async () => {
  const markup = visibleMarkup((await fetchBuilt("/")).body);
  const section = markup.split('id="watch"')[1]?.split("</section>")[0] ?? "";
  assert.ok(markup.indexOf('id="watch"') < markup.indexOf('id="services"'));
  assert.equal(tagsNamed(section, "video").length, 0);
  assert.ok(section.includes("Quotes waiting for details"));
  assert.ok(section.includes("Support questions repeated"));
});

test("video page serves its media, transcript, schema and snapshot form", async () => {
  const { body } = await fetchBuilt("/watch");
  const markup = visibleMarkup(body);
  const text = textContent(markup);
  const main = markup.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? "";
  const media = [
    ...tagsNamed(main, "source").map(tag => attributesFor(tag).get("src")),
    attributesFor(tagsNamed(main, "video")[0]).get("poster"),
    // Linked from emails already sent, so this path must keep working.
    "/video/dreki-services-preview.gif",
  ];
  assert.equal(media.length, 4);
  for (const path of media) {
    assert.ok((await readFile(new URL("../public" + path, import.meta.url))).length > 0, path);
  }
  assert.ok(main.indexOf('href="#snapshot"') > main.indexOf("</video>"), "the action sits under the video");
  assert.ok(tagsNamed(main, "form").some(tag => attributesFor(tag).get("action") === "/api/snapshot-requests"));
  const schemas = Array.from(body.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs), m => JSON.parse(m[1]));
  const schema = schemas.find(item => item["@type"] === "VideoObject");
  assert.equal(schema.contentUrl, ORIGIN + "/video/dreki-services-1080.mp4");
  assert.ok(text.includes("This is Little Tern Pool Company. We made it up."));
  assert.doesNotMatch(text, /[\u2013\u2014]/);
});

test("giveaway retains entry links, required controls, rules and scholarship disclosure", async () => {
  const markup = visibleMarkup((await fetchBuilt("/food-makers-giveaway")).body);
  const text = textContent(markup);
  assert.equal(tagsNamed(markup, "a").filter(tag => attributesFor(tag).get("href") === "#giveaway-entry").length, 2);
  assert.match(markup, /id="giveaway-entry"/);
  assert.match(markup, /href="mailto:brett@drekihq\.com"/);
  assert.doesNotMatch(markup, /brett@dreki-solutions\.ai/);
  assert.match(markup, /href="#giveaway-rules"/);
  assert.match(markup, /id="giveaway-rules"/);
  const fields = [...tagsNamed(markup, "input"), ...tagsNamed(markup, "textarea")];
  assert.deepEqual(fields.filter(tag => /\srequired\b/.test(tag)).map(tag => attributesFor(tag).get("name")).sort(),
    ["owner_name","business_name","email","website_or_instagram","product_category","biggest_marketing_goal","case_study_consent","rules_accepted"].sort());
  assert.match(text, /One entry per business/);
  assert.match(text, /The scholarship is optional/);
  assert.match(text, /After Month 12, the price returns to the standard monthly rate/);
  assert.match(text, /Thursday, Dec 31, 2026 at 11:59 PM ET/);
  assert.match(text, /Saturday, Jan 2, 2027/);
  assert.match(text, /Friday, Jan 15, 2027/);
});


test("keeps legacy snapshot and internal pages accessible but not indexable", async () => {
  for (const route of ["/free-audit", "/asgard", "/asgard/privacy", "/asgard/terms", "/billing", "/billing/cancel", "/checkout/success"]) {
    const response = await fetchBuilt(route);
    assert.equal(response.status, 200, route);
    assert.ok(tagsNamed(response.body, "meta").map(attributesFor).some(a => a.get("name") === "robots" && a.get("content")?.includes("noindex")), route);
  }
  const sitemap = await fetchBuilt("/sitemap.xml");
  assert.ok(!sitemap.body.includes("/free-audit</loc>"));
  assert.ok(!sitemap.body.includes("/asgard"));
  for (const route of ["/about", "/contact", "/book", "/social-media-marketing", "/brand-development"]) {
    const html = (await fetchBuilt(route)).body;
    assert.ok(!visibleMarkup(html).includes('href="/free-audit"'), route + " points to legacy snapshot");
    const schemas = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
    assert.ok(schemas.some(x => x["@type"] === "WebSite"));
    assert.ok(schemas.some(x => x["@graph"]?.some(n => n.url === ORIGIN+route)));
  }
});
