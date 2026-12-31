import { industrial, industrialService } from "./industrial";
import Blueprint from "./Blueprint";
import ScrollEffects from "./ScrollEffects";
import Link from "next/link";
import { SearchCheck, Route, Handshake, ArrowRight, ArrowDown, Search, MessageCircleQuestion, Sparkles, ShieldCheck } from "lucide-react";
import { copy } from "./copy";
import SnapshotForm from "./SnapshotForm";
import PageTurnLink from "../components/PageTurnLink";


function WorkflowAction() { return <PageTurnLink className="request" href="/book">Request a workflow consultation <ArrowRight aria-hidden /></PageTurnLink>; }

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
          {item.label && i === 0 && <WorkflowAction />}
        </div>;
      })}
    </div>
    {data.note && <p className="note">{data.note}</p>}
    {id === "search" && <WorkflowAction />}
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
  const { hero, services, search, steps, about, faq } = industrial;
  return <main className="offer" id="main-content">
    <ScrollEffects />
    <Schema value={industrialService} />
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
        <div className="actions"><WorkflowAction /><a href="#services">Explore services <ArrowDown aria-hidden /></a></div>
        <p className="fine">{hero.note}</p>
      </div>
      <Blueprint />
      <p className="trust"><ShieldCheck aria-hidden />{hero.trust}</p>
    </section>
    <section id="watch" aria-labelledby="watch-title">
      <Heading id="watch" data={industrial.watch} />
      <div className="tiles"><div className="tile"><h3>Quotes waiting for details</h3><p>A request can stall while a team tracks down missing information or the next approver.</p></div><div className="tile"><h3>Support questions repeated</h3><p>Customers need answers from the right manual, and staff need a clear escalation path.</p></div><div className="tile"><h3>Work handed off manually</h3><p>Repeated entry and unclear responsibility make the next step harder to see.</p></div></div>
    </section>
    <section id="services" aria-labelledby="services-title">
      <Heading data={services} id="services" />
      {services.items.map(item => <article className="capability" key={item.id} id={item.id}>
        <h3>{item.title}</h3><p>{item.text}</p>
      </article>)}
      <div className="actions"><WorkflowAction /></div>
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
    <section id="snapshot" aria-labelledby="snapshot-title"><Heading id="snapshot" data={{label:"ADDITIONAL SERVICES", title:"Improve your digital presence, too.", intro:"When online visibility is the next opportunity, we offer a free digital presence snapshot. A full audit is separate paid work."}} /><div className="actions"><Link href="/snapshot">Explore the free digital presence snapshot <ArrowRight aria-hidden /></Link><Link href="/marketing/seo-ai-search">Digital presence and search services <ArrowRight aria-hidden /></Link></div></section>
    <div className="closing"><p>{industrial.closing}</p><WorkflowAction /></div>
  </main>;
}
