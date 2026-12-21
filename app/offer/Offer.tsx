import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown, Check, Minus, Timer, Inbox, Network, Map, Workflow, Milestone, ShieldCheck } from "lucide-react";
import { copy, service } from "./copy";
import SnapshotForm from "./SnapshotForm";

function Action() {
  return <a className="request" href="#snapshot">Request a free snapshot <ArrowRight aria-hidden /></a>;
}

function Emblem() {
  return <div className="emblem" aria-hidden="true">
    <svg viewBox="0 0 500 500" fill="none" stroke="currentColor">
      <circle cx="250" cy="250" r="225" opacity=".45" />
      <circle cx="250" cy="250" r="207" opacity=".45" />
      <circle cx="250" cy="250" r="181" strokeDasharray="2 6" />
      {Array.from({ length: 96 }, (_, i) =>
        <path key={i} transform={"rotate("+i*3.75+" 250 250)"} d={i%4 ? "M250 30v5" : "M250 26v14"} opacity={i%4 ? ".45" : "1"}/>)}
      {[0,45,90,135,180,225,270,315].map(angle =>
        <g key={angle} transform={"rotate("+angle+" 250 250)"}>
          <path d="M196 51L250 81L304 51M224 57L250 115L276 57" opacity=".48"/>
          <path d="M250 5L259 35L250 70L241 35Z" fill="var(--obsidian)"/>
          <path d="M250 16L254 35L250 54L246 35Z" fill="currentColor"/>
        </g>)}
    </svg>
    <Image src="/brand/dreki-icon-512.webp" width={512} height={512} unoptimized alt="" />
  </div>;
}

type Intro = {label: string; title: string; intro?: string};
function Heading({ data, id, standalone }: { data: Intro; id: string; standalone?: boolean }) {
  const Tag = standalone ? "h1" : "h2";
  return <div className="offer-heading">
    <p className="kicker">{data.label}</p>
    <Tag id={id+"-title"}>{data.title}</Tag>
    {data.intro && <p>{data.intro}</p>}
  </div>;
}

function Cards({ id, data }: {
  id: string; data: Intro & {items: readonly {title: string; text: string; label?: string}[]; note?: string};
}) {
  const icons = id === "problem" ? [Timer, Inbox, Network] : [Map, Workflow, Milestone];
  return <section id={id} aria-labelledby={id+"-title"}>
    <Heading id={id} data={data} />
    <div className="tiles">
      {data.items.map((item, i) => {
        const Icon = icons[i];
        return <div className="tile" key={item.title}>
          {item.label ? <p className="step"><span>{item.label.split(" / ")[0]}</span> / {item.label.split(" / ")[1]}</p> : <Icon aria-hidden />}
          <h3>{item.title}</h3><p>{item.text}</p>
          {item.label && i === 0 && <Action />}
        </div>;
      })}
    </div>
    {data.note && <p className="note">{data.note}</p>}
    {id === "diagnostic" && <Action />}
  </section>;
}

function Comparison({ id, data }: {id:string; data: typeof copy.fit | typeof copy.retainer}) {
  return <section id={id} aria-labelledby={id+"-title"}>
    <Heading id={id} data={data} />
    <div className="comparison">{data.groups.map((group,i) => {
      const Icon = i ? Minus : Check;
      return <div key={group.title} className="tile">
        <h3>{group.title}</h3>
        <ul>{group.items.map(item => <li key={item}><Icon aria-hidden />{item}</li>)}</ul>
      </div>;
    })}</div>
  </section>;
}

export function Snapshot({ standalone = false }) {
  return <section id="snapshot" aria-labelledby="snapshot-title">
    <Heading id="snapshot" data={copy.snapshot} standalone={standalone} />
    <SnapshotForm />
  </section>;
}

function Schema({ value }: {value: object}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, "\\u003c") }} />;
}

export default function Offer() {
  const { hero, problem, steps, diagnostic, retainer, capabilities, fit, about, faq } = copy;
  return <main className="offer" id="main-content">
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
        <div className="actions"><Action /><a href="#how-it-works">See how it works <ArrowDown aria-hidden /></a></div>
        <p className="fine">{hero.note}</p>
      </div>
      <Emblem />
      <p className="trust"><ShieldCheck aria-hidden />{hero.trust}</p>
    </section>
    <Cards id="problem" data={problem} />
    <Cards id="how-it-works" data={steps} />
    <Cards id="diagnostic" data={diagnostic} />
    <Comparison id="retainer" data={retainer} />
    <section id="capabilities" aria-labelledby="capabilities-title">
      <Heading data={capabilities} id="capabilities" />
      {capabilities.items.map(item => <div className="capability" key={item.title}>
        <h3>{item.title}</h3><p>{item.text}</p>
      </div>)}
      <p className="note">{capabilities.note}</p>
    </section>
    <Comparison id="fit" data={fit} />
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
