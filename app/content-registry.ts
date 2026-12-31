import { marketingPages, marketing } from "./offer/marketing";
import type { Metadata } from "next";
import { monthlyContentOptions } from "./service-pricing";

export type PublicationStatus = "published" | "draft";
export type IndexingStatus = "index" | "noindex";
export type MarketingPageType =
  | "home"
  | "hub"
  | "agent"
  | "industry"
  | "service"
  | "product"
  | "proof"
  | "company"
  | "conversion"
  | "legal";
export type StructuredDataEligibility =
  | "organization"
  | "service"
  | "breadcrumb"
  | "none";

export type ContentRegistryEntry = {
  route: string;
  slug: string;
  title: string;
  description: string;
  publicationStatus: PublicationStatus;
  indexingStatus: IndexingStatus;
  pageType: MarketingPageType;
  audience: string;
  primaryIntent: string;
  relatedPages: readonly string[];
  updatedDate: `${number}-${number}-${number}`;
  structuredDataEligibility: readonly StructuredDataEligibility[];
  socialImage: string | null;
};

const updatedDate = "2026-07-23" as const;

export const contentRegistry = [
  ...marketingPages.map(page => ({
    route: page.path,
    slug: page.slug,
    title: page.title,
    description: page.description,
    publicationStatus: "published",
    indexingStatus: "index",
    pageType: "service",
    audience: "Small businesses",
    primaryIntent: "Request a free digital presence snapshot",
    relatedPages: ["/", "/snapshot", ...page.related.map(area => "/marketing/" + marketing[area].slug)],
    updatedDate: "2026-12-23",
    structuredDataEligibility: ["service", "breadcrumb"],
    socialImage: "/og.png",
  } as const)),
  {
    route: "/free-audit",
    slug: "free-audit",
    title: "Digital Presence Snapshot Request",
    description: "Request a free digital presence snapshot from Dreki Solutions. Review how customers find, trust, and contact your business online.",
    publicationStatus: "published",
    indexingStatus: "noindex",
    pageType: "conversion",
    audience: "Business owners",
    primaryIntent: "Request a free digital presence snapshot",
    relatedPages: ["/contact", "/social-media-marketing"],
    updatedDate: "2026-11-20",
    structuredDataEligibility: ["breadcrumb"],
    socialImage: "/og.png",
  },
  {
    route: "/",
    slug: "home",
    title: "Industrial Workflow Automation in Michigan",
    description: "Dreki Solutions helps Michigan manufacturers and industrial equipment service businesses reduce delays in quoting, customer support and routine operations. Request a workflow consultation.",
    publicationStatus: "published",
    indexingStatus: "index",
    pageType: "home",
    audience: "Michigan manufacturers and industrial equipment sales and service businesses",
    primaryIntent: "Request a workflow consultation",
    relatedPages: ["/book", "/contact", "/about", "/snapshot", "/marketing/seo-ai-search"],
    updatedDate: "2026-12-31",
    structuredDataEligibility: ["organization", "service"],
    socialImage: "/og.png",
  },
  {
    route: "/snapshot",
    slug: "snapshot",
    title: "Free Digital Presence Snapshot",
    description: "Get a free one-page digital presence snapshot of your business: search visibility, trust and contact options. A full audit is a separate paid service.",
    publicationStatus: "published",
    indexingStatus: "index",
    pageType: "conversion",
    audience: "Small businesses",
    primaryIntent: "Request a free snapshot",
    relatedPages: ["/", "/privacy", "/terms"],
    updatedDate: "2026-12-23",
    structuredDataEligibility: ["none"],
    socialImage: "/og.png",
  },
  {
    route: "/watch",
    slug: "watch",
    title: "Watch a Brand Get Built in 74 Seconds",
    description: "See Dreki Solutions build a made-up pool company's logo, guidelines, ads, video, posts, SEO and AEO in 74 seconds. Then request a free digital presence snapshot.",
    publicationStatus: "published",
    indexingStatus: "index",
    pageType: "conversion",
    audience: "Small businesses",
    primaryIntent: "Watch the services video and request a free snapshot",
    relatedPages: ["/brand-development", "/snapshot"],
    updatedDate: "2026-12-23",
    structuredDataEligibility: ["none"],
    socialImage: "/og.png",
  },
  {
    route: "/social-media-marketing",
    slug: "social-media-marketing",
    title: "Social Media Marketing for Small Businesses",
    description:
      `Managed social media for small businesses: ${monthlyContentOptions[0]} or ${monthlyContentOptions[1]} monthly, with an approved content calendar and posting.`,
    publicationStatus: "published",
    indexingStatus: "index",
    pageType: "service",
    audience: "Owner-led small businesses",
    primaryIntent: "Start with a free snapshot",
    relatedPages: ["/snapshot", "/brand-development"],
    updatedDate: "2026-12-23",
    structuredDataEligibility: ["breadcrumb"],
    socialImage: "/og.png",
  },
  {
    route: "/brand-development",
    slug: "brand-development",
    title: "Brand Development for Small Businesses",
    description:
      "Small business branding from Dreki Solutions: logo, visual identity, brand guidelines, owner positioning and ongoing content support. Request a quote.",
    publicationStatus: "published",
    indexingStatus: "index",
    pageType: "service",
    audience: "Owner-led small businesses",
    primaryIntent: "Start with a free snapshot",
    relatedPages: ["/snapshot", "/social-media-marketing"],
    updatedDate: "2026-12-23",
    structuredDataEligibility: ["breadcrumb"],
    socialImage: "/og.png",
  },
  {
    route: "/about",
    slug: "about",
    title: "About Brett Moser & Dreki Solutions",
    description:
      "Meet Brett Moser, Army veteran and founder of Dreki Solutions in Manitou Beach, Michigan. SBA-certified SDVOSB focused on secure, practical industrial workflow automation.",
    publicationStatus: "published",
    indexingStatus: "index",
    pageType: "company",
    audience: "Prospective clients and partners",
    primaryIntent: "Understand who Dreki is and how it works",
    relatedPages: ["/social-media-marketing", "/brand-development", "/book"],
    updatedDate: "2026-12-23",
    structuredDataEligibility: ["organization"],
    socialImage: "/og.png",
  },
  {
    route: "/contact",
    slug: "contact",
    title: "Contact Dreki for Industrial Workflow Automation",
    description:
      "Contact Dreki Solutions in Manitou Beach, Michigan, about quote-flow, product support or routine operations automation. Request a workflow consultation.",
    publicationStatus: "published",
    indexingStatus: "index",
    pageType: "conversion",
    audience: "Prospective clients and partners",
    primaryIntent: "Submit an inquiry",
    relatedPages: ["/book", "/snapshot", "/privacy"],
    updatedDate: "2026-12-23",
    structuredDataEligibility: ["none"],
    socialImage: "/og.png",
  },
  {
    route: "/book",
    slug: "book",
    title: "Request an Industrial Workflow Consultation",
    description:
      "Talk with Dreki about the real bottlenecks in your industrial sales, service or operations workflow and decide whether a focused improvement is worthwhile.",
    publicationStatus: "published",
    indexingStatus: "index",
    pageType: "conversion",
    audience: "Owner-led small businesses",
    primaryIntent: "Request a call",
    relatedPages: ["/contact", "/snapshot", "/privacy"],
    updatedDate: "2026-12-23",
    structuredDataEligibility: ["none"],
    socialImage: "/og.png",
  },
  {
    route: "/thank-you",
    slug: "thank-you",
    title: "Thank You",
    description:
      "Next steps after contacting Dreki Solutions.",
    publicationStatus: "published",
    indexingStatus: "noindex",
    pageType: "conversion",
    audience: "People who have contacted Dreki Solutions",
    primaryIntent: "Understand the next step",
    relatedPages: ["/book", "/snapshot", "/"],
    updatedDate,
    structuredDataEligibility: ["none"],
    socialImage: null,
  },
  {
    route: "/privacy",
    slug: "privacy",
    title: "Privacy Policy",
    description:
      "Privacy practices for Dreki Solutions website inquiries, service providers, analytics, and related internal software tools.",
    publicationStatus: "published",
    indexingStatus: "index",
    pageType: "legal",
    audience: "Website visitors",
    primaryIntent: "Review privacy practices",
    relatedPages: ["/terms", "/contact"],
    updatedDate,
    structuredDataEligibility: ["none"],
    socialImage: "/og.png",
  },
  {
    route: "/food-makers-giveaway",
    slug: "food-makers-giveaway",
    title: "New Year, New Marketing Giveaway",
    description:
      "One small-batch food maker can receive a $9,000 marketing package from Dreki Solutions. Other qualified entrants can use a $600 scholarship. Entries close Dec 31, 2026 at 11:59 PM ET.",
    publicationStatus: "published",
    indexingStatus: "noindex",
    pageType: "conversion",
    audience: "Small-batch food makers",
    primaryIntent: "Enter the New Year, New Marketing Giveaway",
    relatedPages: ["/privacy", "/terms", "/contact"],
    updatedDate: "2026-12-22",
    structuredDataEligibility: ["none"],
    socialImage: "/og.png",
  },
  {
    route: "/terms",
    slug: "terms",
    title: "Terms and Conditions",
    description:
      "Terms for Dreki Solutions website use, free snapshot requests, and optional text messages, including frequency, rates, help, and opt-out instructions.",
    publicationStatus: "published",
    indexingStatus: "index",
    pageType: "legal",
    audience: "Website visitors",
    primaryIntent: "Review website and text messaging terms",
    relatedPages: ["/privacy", "/contact"],
    updatedDate: "2026-10-10",
    structuredDataEligibility: ["none"],
    socialImage: "/og.png",
  },
] as const satisfies readonly ContentRegistryEntry[];

export type RegistryRoute = (typeof contentRegistry)[number]["route"];

export function getContentEntry(route: RegistryRoute) {
  const entry = contentRegistry.find((item) => item.route === route);

  if (!entry) {
    throw new Error(`No content registry entry exists for ${route}.`);
  }

  return entry;
}

export function metadataFromRegistry(route: RegistryRoute): Metadata {
  const entry = getContentEntry(route);
  const offer = route === "/" || route === "/snapshot";
  const socialTitle = offer ? entry.title + " | Dreki Solutions" : entry.title;
  const canonical = route === "/" ? "https://www.dreki-solutions.ai/" : route;
  const socialImage = route === "/" ? "https://www.dreki-solutions.ai/og.png" : entry.socialImage;
  const image = socialImage
    ? [{ url: socialImage, width: 1200, height: 630, alt: offer ? "Dreki Solutions" : `${entry.title} | Dreki Solutions` }]
    : undefined;

  return {
    // Preserve the trailing slash on the homepage when resolving absolute social URLs.
    ...(route === "/" ? { metadataBase: null } : {}),
    title:
      entry.route === "/"
        ? { absolute: `${entry.title} | Dreki Solutions` }
        : entry.title,
    description: entry.description,
    alternates: { canonical },
    robots:
      entry.indexingStatus === "noindex"
        ? { index: false, follow: route === "/free-audit" }
        : { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: "Dreki Solutions",
      title: socialTitle,
      description: entry.description,
      url: canonical,
      images: image,
    },
    twitter: {
      title: socialTitle,
      description: entry.description,
      images: socialImage ? [socialImage] : undefined,
    },
  };
}
