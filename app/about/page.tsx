import { PageSchema } from "../page-schema";
import type { Metadata } from "next";
import Image from "next/image";
import {
  LaunchFinalCta,
  LaunchSection,
  LaunchWorkflow,
} from "../components/marketing/LaunchPrimitives";
import { metadataFromRegistry } from "../content-registry";


export const metadata: Metadata = metadataFromRegistry("/about");

const principles = [
  {
    title: "Start with the real problem",
    copy: "We walk through a real workflow before recommending changes.",
  },
  {
    title: "People stay in control",
    copy: "You approve the workflow, safeguards and important decisions before implementation.",
  },
  {
    title: "Plain terms",
    copy: "Clear deliverables and plain language. No jargon and no surprises.",
  },
] as const;

export default function AboutPage() {
  return (
    <main className="page-main launch-page" id="main-content">
      <PageSchema path="/about" name="About Brett Moser and Dreki Solutions" description="Veteran-owned industrial business automation based in Manitou Beach, Michigan." kind="AboutPage" />
      <section className="about-hero launch-about-hero" aria-labelledby="about-title">
        <div className="about-portrait" aria-hidden="true">
          <Image
            src="/brand/dreki-icon-1024.webp"
            alt=""
            width={1024}
            height={1024}
            unoptimized
          />
          <span>Built in service</span>
        </div>
        <div className="about-hero__copy">
          <p className="eyebrow">Dreki Solutions LLC</p>
          <h1 id="about-title">Good work deserves to keep moving.</h1>
          <p>
            Based in Manitou Beach, Michigan, U.S. Army veteran <span id="brett-moser">Brett Moser</span> founded Dreki Solutions to help
            Michigan industrial businesses reduce delays, simplify repetitive work, and better serve their customers.
          </p>
          <p>
            Dreki Solutions LLC is an SBA-certified Service-Disabled Veteran-Owned
            Small Business (SDVOSB).
          </p>
          <p>
            Dreki focuses on industrial sales and service workflows. We use dependable automation first and AI when it genuinely helps. Digital presence and paid audit services remain available as a separate offering.
          </p>
          <a className="button button-primary" href="/book">
            Request a workflow consultation
          </a>
        </div>
      </section>

      <LaunchSection
        id="about-principles"
        eyebrow="How we work"
        title="You stay in charge."
        intro="You know your business. We identify an improvement together and keep your team in charge."
      >
        <div className="feature-grid feature-grid--three">
          {principles.map((principle, index) => (
            <article className="feature-card" key={principle.title}>
              <span>0{index + 1}</span>
              <h3>{principle.title}</h3>
              <p>{principle.copy}</p>
            </article>
          ))}
        </div>
      </LaunchSection>

      <LaunchSection
        id="about-process"
        eyebrow="How Dreki works"
        title="From a real bottleneck to a measurable improvement."
        intro="Start with a workflow consultation. Paid implementation requires a separate agreed scope."
        className="launch-section--contrast"
      >
        <LaunchWorkflow label="Dreki delivery process" steps={[{index:"01",title:"Discover",copy:"Walk through one recent workflow and identify where work waits."},{index:"02",title:"Design",copy:"Agree on scope, safeguards and a baseline."},{index:"03",title:"Verify",copy:"Implement the approved improvement and measure the outcome."}]} />
      </LaunchSection>

      <LaunchFinalCta eyebrow="Workflow consultation" title="Find what is slowing work down." copy="Bring one real example. We will discuss whether it is worth improving." href="/book" label="Request a workflow consultation" />
    </main>
  );
}
