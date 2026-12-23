import { PageSchema } from "../page-schema";
import type { Metadata } from "next";
import Image from "next/image";
import {
  LaunchFinalCta,
  LaunchSection,
  LaunchWorkflow,
} from "../components/marketing/LaunchPrimitives";
import { metadataFromRegistry } from "../content-registry";
import { processSteps } from "../site-data";

export const metadata: Metadata = metadataFromRegistry("/about");

const principles = [
  {
    title: "Start with the snapshot",
    copy: "We look at how customers find you today before we recommend anything.",
  },
  {
    title: "Nothing posts without you",
    copy: "You approve the content calendar before anything goes out.",
  },
  {
    title: "Plain terms",
    copy: "Clear deliverables and plain language. No jargon and no surprises.",
  },
] as const;

export default function AboutPage() {
  return (
    <main className="page-main launch-page" id="main-content">
      <PageSchema path="/about" name="About Brett Moser and Dreki Solutions" description="Veteran-owned digital marketing agency based in Manitou Beach, Michigan." kind="AboutPage" />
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
          <h1 id="about-title">Good work deserves to be found.</h1>
          <p>
            Based in Manitou Beach, Michigan, U.S. Army veteran <span id="brett-moser">Brett Moser</span> founded Dreki Solutions to help
            owner-led small businesses get found, look the part, and stay in
            front of customers.
          </p>
          <p>
            Dreki Solutions LLC is an SBA-certified Service-Disabled Veteran-Owned
            Small Business (SDVOSB).
          </p>
          <p>
            Dreki serves small businesses nationwide with SEO, AI search optimization, ads and creative, video, outbound leads and analytics. We also provide social media and brand development. You approve the work before it goes out.
          </p>
          <a className="button button-primary" href="/snapshot">
            Start with a free snapshot
          </a>
        </div>
      </section>

      <LaunchSection
        id="about-principles"
        eyebrow="How we work"
        title="You stay in charge."
        intro="You know your business. We do the marketing work and bring it to you for approval."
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
        title="From a first look to a steady presence."
        intro="Start with a free digital presence snapshot. A full audit is a separate, paid service."
        className="launch-section--contrast"
      >
        <LaunchWorkflow label="Dreki delivery process" steps={processSteps} />
      </LaunchSection>

      <LaunchFinalCta />
    </main>
  );
}
