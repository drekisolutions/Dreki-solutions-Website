import type { Metadata, Viewport } from "next";
import AnalyticsGate from "./components/AnalyticsGate";
import MetaPixel from "./components/MetaPixel";
import { openAiAdsBootstrap } from "./openai-ads-pixel";
import { industrial } from "./offer/industrial";
import SiteChrome from "./components/SiteChrome";
import { getContentEntry } from "./content-registry";
import { absoluteUrl, siteConfig } from "./site-config";
import "@fontsource-variable/cinzel/wght.css";
import "@fontsource-variable/inter/wght.css";
import "./globals.css";
import "./forge-theme.css";
import "./offer/offer.css";
import "./offer/glass.css";

const defaultTitle =
  getContentEntry("/").title + " | Dreki Solutions";
const defaultDescription =
  getContentEntry("/").description;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Dreki Solutions",
  },
  description: defaultDescription,
  applicationName: siteConfig.name,
  authors: [{ name: "Dreki Solutions LLC", url: siteConfig.siteUrl }],
  creator: "Dreki Solutions LLC",
  publisher: "Dreki Solutions LLC",
  category: "Business services",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Dreki Solutions",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Dreki Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090909",
  colorScheme: "dark",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Manitou Beach",
    addressRegion: "MI",
    addressCountry: "US",
  },
  name: siteConfig.legalName,
  alternateName: siteConfig.name,
  description: "Veteran-owned industrial business automation company based in Manitou Beach, Michigan. Helps manufacturers and equipment service businesses simplify sales, customer support and operational workflows.",
  areaServed: { "@type": "State", name: "Michigan" },
  url: absoluteUrl("/"),
  logo: absoluteUrl("/brand/dreki-icon-1024.webp"),
  email: "brett@dreki-solutions.ai",
  telephone: "+1-517-215-7573",
  founder: { "@type": "Person", "@id": absoluteUrl("/about#brett-moser"), name: "Brett Moser", url: absoluteUrl("/about") },
  contactPoint: { "@type": "ContactPoint", contactType: "customer inquiries", email: "brett@dreki-solutions.ai", telephone: "+1-517-215-7573" },
};

const serializedStructuredData = JSON.stringify(structuredData).replace(
  /</g,
  "\\u003c",
);

const websiteStructuredData = {
  "@context": "https://schema.org", "@type": "WebSite", "@id": absoluteUrl("/#website"),
  url: absoluteUrl("/"), name: siteConfig.name, inLanguage: "en-US",
  publisher: { "@id": absoluteUrl("/#organization") }
};

const analyticsToken =
  process.env.NEXT_PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN?.trim();

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script id="openai-ads-pixel" dangerouslySetInnerHTML={{ __html: openAiAdsBootstrap }} />
      </head>
      <body className="dreki-forge">
        <SiteChrome serviceLinks={industrial.services.items.map(({title,id}) => ({area:title,path:"/#"+id}))}>
          {children}
        </SiteChrome>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData).replace(/</g, "\\u003c") }} />
        <AnalyticsGate cloudflareToken={analyticsToken} />
        <MetaPixel />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializedStructuredData }}
        />
      </body>
    </html>
  );
}
