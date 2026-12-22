import { marketing } from "./marketing";
import Blueprint from "./Blueprint";
import ScrollEffects from "./ScrollEffects";
import Link from "next/link";
import { SearchCheck, Route, Handshake, ArrowRight, ArrowDown, Search, MessageCircleQuestion, Sparkles, ShieldCheck } from "lucide-react";
import { copy, service } from "./copy";
import SnapshotForm from "./SnapshotForm";
import VideoPlayer from "../watch/VideoPlayer";
import { steps as chapters, video } from "../watch/video";

export function Action() {
  return <a className="request" href="#snapshot">Request a free snapshot <ArrowRight aria-hidden /></a>;
}

type Intro = {label: string; title: string; intro?: string};
function Heading({ data, id, standalone }: { data: Intro; id: string; standalone?: boolean }) {
  const Tag = standalone ? "h1" : "h2";
  return <div className="offer-heading">
    <p className="kicker">{data.label}</p>
    <Tag id={id+"-title"}>{data.title}</Tag>
    {data.intro && <p>{data.intro}</p>}
    {id === "how-it-works" && <div className="plan-drawing" aria-hidden="true">
      <svg viewBox="0 0 420 116" fill="none">
        <defs>
          <path id="audit-connection" pathLength="1" d="M39 76H100C143 76 137 39 177 39H239C288 39 269 76 316 76H380"/>
        </defs>
        <use href="#audit-connection" stroke="#bedbee44" strokeDasharray="3 5"/>
        <use href="#audit-connection" stroke="var(--gold-bright)" strokeWidth="2" className="connection"/>
      </svg>
      <span><SearchCheck /></span><span><Route /></span><span><Handshake /></span>
    </div>}
  </div>;
}

export function Cards({ id, data }: {
  id: string; data: Intro & {items: readonly {title: string; text: string; label?: string}[]; note?: string};
}) {
  const icons = [Search, MessageCircleQuestion, Sparkles];
  return <section id={id} aria-labelledby={id+"-title"} data-sc-act="flow">
    <Heading id={id} data={data} />
    <div className="tiles">
      {data.items.map((item, i) => {
        const Icon = icons[i];
        return <div className="tile" key={item.title}>
          {item.label ? <p className="step">{item.label}</p> : <Icon aria-hidden />}
          <h3>{item.title}</h3><p>{item.text}</p>
          {item.label && i === 0 && <Action />}
        </div>;
      })}
    </div>
    {data.note && <p className="note">{data.note}</p>}
    {id === "search" && <Action />}
  </section>;
}

export function Snapshot({ standalone = false }) {
  return <section id="snapshot" aria-labelledby="snapshot-title">
    {standalone && <ScrollEffects />}
    <Heading id="snapshot" data={copy.snapshot} standalone={standalone} />
    <SnapshotForm />
  </section>;
}

export function Schema({ value }: {value: object}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, "\\u003c") }} />;
}

export default function Offer() {
  const { hero, services, search, steps, about, faq } = copy;
  return <main className="offer" id="main-content">
    <ScrollEffects />
    <Schema value={service} />
    <Schema value={{
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: faq.questions.map(({question,answer}) => ({
        "@type":"Question", name:question, acceptedAnswer:{"@type":"Answer", text:answer}
      }))
    }} />
    <section id="top" aria-labelledby="top-title">
      <div className="pitch">
        <p className="kicker">{hero.label}</p>
        <h1 id="top-title">{hero.title}</h1>
        <p>{hero.intro}</p>
        <div className="actions"><Action /><a href="#services">Explore services <ArrowDown aria-hidden /></a></div>
        <p className="fine">{hero.note}</p>
      </div>
      <Blueprint />
      <p className="trust"><ShieldCheck aria-hidden />{hero.trust}</p>
    </section>
    <section id="watch" aria-labelledby="watch-title">
      <Heading id="watch" data={copy.watch} />
      <VideoPlayer sources={video.sources} poster={video.poster} steps={chapters} preload="none" />
    </section>
    <section id="services" aria-labelledby="services-title">
      <Heading data={services} id="services" />
      {services.items.map(item => <Link className="capability" key={item.title} href={"/marketing/" + marketing[item.title].slug}
        aria-labelledby={marketing[item.title].slug}>
        <h3 id={marketing[item.title].slug}>{item.title}<ArrowRight aria-hidden /></h3><p>{item.text}</p>
      </Link>)}
      <div className="actions">
        <Link href="/brand-development">Brand development <ArrowRight aria-hidden /></Link>
        <Link href="/social-media-marketing">Social media marketing <ArrowRight aria-hidden /></Link>
      </div>
    </section>
    <Cards id="search" data={search} />
    <Cards id="how-it-works" data={steps} />
    <section id="about" aria-labelledby="about-title">
      <Heading data={about} id="about" />
      <div>{about.paragraphs.map(text => <p key={text}>{text}</p>)}
        <Link href="/about">More about Dreki <ArrowRight aria-hidden /></Link>
      </div>
    </section>
    {/* PLACEHOLDER, DISABLED: future proof section. Render nothing here until Brett
    supplies verified client proof with written permission. No testimonials,
    logos, case studies, ratings or statistics may be added without that. */}
    <section id="faq" aria-labelledby="faq-title">
      <Heading id="faq" data={faq} />
      <div>{faq.questions.map(({question,answer}) => <details key={question}>
        <summary>{question}</summary><p>{answer}</p>
      </details>)}</div>
    </section>
    <Snapshot />
    <div className="closing"><p>{copy.closing}</p><Action /></div>
  </main>;
}
