import { absoluteUrl } from "./site-config";

export function PageSchema({ path, name, description, kind = "WebPage", serviceType }: {
  path: string; name: string; description: string; kind?: "WebPage" | "AboutPage" | "ContactPage"; serviceType?: string;
}) {
  const url = absoluteUrl(path);
  const org = { "@id": absoluteUrl("/#organization") };
  const service = serviceType ? { "@id": url + "#service" } : undefined;
  const graph = [
    { "@type": kind, "@id": url + "#webpage", url, name, description, inLanguage: "en-US",
      isPartOf: { "@id": absoluteUrl("/#website") }, publisher: org,
      ...(service ? { mainEntity: service } : {}),
      ...(kind === "AboutPage" ? { about: org, mainEntity: org } : {}),
      ...(kind === "ContactPage" ? { about: org } : {}) },
    ...(serviceType ? [{ "@type": "Service", "@id": url + "#service", name, description, url, serviceType, provider: org, areaServed: { "@type": "Country", name: "United States" } }] : []),
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} />;
}
