import { PageSchema } from "../page-schema";
import type { Metadata } from "next";
import Link from "next/link";
import { metadataFromRegistry } from "../content-registry";
import "../service-pages.css";

export const metadata: Metadata = metadataFromRegistry("/brand-development");

export default function BrandDevelopmentPage() {
  return (
    <main className="page-main legal-page service-page" id="main-content">
      <PageSchema path="/brand-development" name="Brand development for small businesses" description="Business brand kits, owner personal branding and ongoing content support." kind="WebPage" serviceType="Brand development" />
      <section
        className="page-section legal-section"
        aria-labelledby="brand-development-title"
      >
        <article className="legal-document">
          <p className="eyebrow">Dreki / Marketing &amp; Brand</p>
          <h1 id="brand-development-title">
            Brand development for small businesses
          </h1>
          <p>
            We give your company a clear look, voice, and story, so the business
            looks like the work you do. We can build a personal brand for you as
            the owner too. We work online, wherever your business is.
          </p>

          <section
            className="service-investment"
            aria-labelledby="brand-cost-title"
          >
            <h2 id="brand-cost-title">
              What’s included
            </h2>
            <div className="service-offer">
              <h3>Business brand kit</h3>
              <p>Logo, colors, type, and guidelines.</p>
              <p>
                <Link
                  className="button button-primary"
                  href="/contact"
                >
                  Request a quote
                </Link>
              </p>
            </div>
            <div className="service-offer">
              <h3>Owner personal brand development</h3>
              <p>Positioning and profile overhaul.</p>
              <p>
                <Link
                  className="button button-primary"
                  href="/contact"
                >
                  Request a quote
                </Link>
              </p>
            </div>
            <div className="service-offer">
              <h3>Monthly content retainer</h3>
              <p>Ongoing content support to keep your brand consistent.</p>
              <p>
                <Link
                  className="button button-primary"
                  href="/contact"
                >
                  Request a quote
                </Link>
              </p>
            </div>
          </section>

          <section aria-labelledby="brand-time-title">
            <h2 id="brand-time-title">How long does it take?</h2>
            <p>About 1 to 2 weeks, depending on the scope and time needed for your review.</p>
          </section>
          <section aria-labelledby="brand-identity-title">
            <h2 id="brand-identity-title">What is included in a brand identity?</h2>
            <p>A business brand kit includes the logo, color palette, typography and usage guidelines. Owner personal branding focuses on positioning and profiles. Ongoing content is a separate option.</p>
            <p>See how a fictional company's visual identity becomes marketing assets in our <Link href="/watch">74-second brand demonstration</Link>. It is a demonstration, not a client case study.</p>
          </section>

          <section aria-labelledby="brand-start-title">
            <h2 id="brand-start-title">How do I start?</h2>
            <p>
              Start with a free digital presence snapshot of your business. Get a quick
              look at what customers see online and what to improve first.
              A full audit is a separate, paid service.
            </p>
            <p>
              <a className="button button-primary" href="/snapshot">
                Request your free snapshot
              </a>
            </p>
          </section>
        </article>
      </section>
    </main>
  );
}
