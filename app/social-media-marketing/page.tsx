import { PageSchema } from "../page-schema";
import type { Metadata } from "next";
import Link from "next/link";
import { metadataFromRegistry } from "../content-registry";
import { monthlyContentOptions } from "../service-pricing";
import "../service-pages.css";

export const metadata: Metadata = metadataFromRegistry(
  "/social-media-marketing",
);

export default function SocialMediaMarketingPage() {
  return (
    <main className="page-main legal-page service-page" id="main-content">
      <PageSchema path="/social-media-marketing" name="Social media marketing for small businesses" description="Monthly content planning, production and approved posting for owner-led small businesses." kind="WebPage" serviceType="Social media marketing" />
      <section
        className="page-section legal-section"
        aria-labelledby="social-media-title"
      >
        <article className="legal-document">
          <p className="eyebrow">Dreki / Marketing &amp; Brand</p>
          <h1 id="social-media-title">
            Social media marketing for small businesses
          </h1>
          <p>
            We plan, produce, and post your social media content each month, so
            you stay in front of customers without giving up your evenings. It
            is built for owner-led small businesses where the owner still does
            the work and has little time left for marketing. We work online,
            wherever your business is.
          </p>

          <section aria-labelledby="social-media-monthly-title">
            <h2 id="social-media-monthly-title">What you get each month</h2>
            <p>Choose one monthly content option:</p>
            <ul>
              {monthlyContentOptions.map((option) => (
                <li key={option}>{option}</li>
              ))}
            </ul>
            <p>Both options include:</p>
            <ul>
              <li>A content calendar you approve before anything goes out</li>
              <li>Automated posting, once you approve</li>
              <li>A website audit report</li>
            </ul>
          </section>

          <section aria-labelledby="social-media-platforms-title">
            <h2 id="social-media-platforms-title">
              Which platforms do you cover?
            </h2>
            <p>Facebook, Instagram, YouTube, TikTok, X, and LinkedIn.</p>
          </section>

          <section
            className="service-investment"
            aria-labelledby="social-media-cost-title"
          >
            <h2 id="social-media-cost-title">
              Let’s talk about your social media
            </h2>
            <div className="service-offer">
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

          <section aria-labelledby="social-media-who-title">
            <h2 id="social-media-who-title">Who runs my social media?</h2>
            <p>
              We do. We plan and produce the content, you approve the calendar,
              and posting is automated after your approval. Nothing goes out
              without your say.
            </p>
          </section>

          <section aria-labelledby="social-media-measure-title">
            <h2 id="social-media-measure-title">How do you measure social media marketing?</h2>
            <p>Views and engagement help show what holds attention. Website visits and recorded inquiries help show whether the content supports a business goal. See our <Link href="/marketing/marketing-analytics">marketing analytics and conversion tracking</Link> service; a social interaction is not automatically a sale.</p>
            <p>For content that needs footage, see <Link href="/marketing/video-marketing">short-form video marketing</Link>. For paid distribution, see <Link href="/marketing/paid-ads-creative">Google and Meta advertising</Link>.</p>
          </section>
          <section aria-labelledby="social-media-start-title">
            <h2 id="social-media-start-title">How do I start?</h2>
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
