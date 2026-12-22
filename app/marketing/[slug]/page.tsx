import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowRight, ShieldCheck } from "lucide-react";
import { metadataFromRegistry } from "../../content-registry";
import { absoluteUrl } from "../../site-config";
import { Action, Cards, Schema, Snapshot } from "../../offer/Offer";
import Blueprint from "../../offer/Blueprint";
import ScrollEffects from "../../offer/ScrollEffects";
import { copy, service } from "../../offer/copy";
import { marketing, marketingPages } from "../../offer/marketing";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return marketingPages.map(({ slug }) => ({ slug }));
}

async function getPage({ params }: Props) {
  const { slug } = await params;
  return marketingPages.find(page => page.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return metadataFromRegistry((await getPage(props)).path);
}

export default async function MarketingPage(props: Props) {
  const page = await getPage(props);
  const url = absoluteUrl(page.path);
  const [example, explanation] = page.example;
  return <main className="offer" id="main-content">
    <ScrollEffects />
    <Schema value={{
      "@context": "https://schema.org", "@type": "Service", "@id": url + "#service",
      name: page.headline, serviceType: page.area, url, description: page.answer,
      provider: service.provider, areaServed: service.areaServed, audience: service.audience
    }} />
    <Schema value={{
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: page.area, item: url }
      ]
    }} />
    <Schema value={{
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: page.questions.map(([name, text]) => ({
        "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text }
      }))
    }} />
    <section id="top" aria-labelledby="top-title">
      <div className="pitch">
        <nav aria-label="Breadcrumb" className="kicker">
          <Link href="/">Home</Link><ArrowRight size={14} aria-hidden />{page.area}
        </nav>
        <h1 id="top-title">{page.headline}</h1>
        <p>{page.answer}</p>
        <div className="actions"><Action /><a href="#how-it-works">What’s included <ArrowDown aria-hidden /></a></div>
        <p className="fine">{copy.hero.note}</p>
      </div>
      <Blueprint focus={page.slug} />
      <p className="trust"><ShieldCheck aria-hidden />{copy.hero.trust}</p>
    </section>
    <Cards id="how-it-works" data={{
      label: "WHAT’S INCLUDED", title: page.focus,
      items: page.work.map(([title, text]) => ({title, text}))
    }} />
    <section id="about" aria-labelledby="example-title">
      <div className="offer-heading">
        <p className="kicker">EXAMPLE</p>
        <h2 id="example-title">{example}</h2>
      </div>
      <div><p>{explanation}</p><Action /></div>
    </section>
    <section id="faq" aria-labelledby="faq-title">
      <div className="offer-heading">
        <p className="kicker">{page.area}</p>
        <h2 id="faq-title">Common questions</h2>
      </div>
      <div>{page.questions.map(([question, answer]) =>
        <details key={question}><summary>{question}</summary><p>{answer}</p></details>
      )}</div>
    </section>
    <Snapshot />
    <nav className="closing" aria-label="Related marketing services">
      <Link href="/#services">All services <ArrowRight aria-hidden /></Link>
      {page.related.map(area => <Link key={area} href={"/marketing/" + marketing[area].slug}>
        {area} <ArrowRight aria-hidden />
      </Link>)}
    </nav>
  </main>;
}
