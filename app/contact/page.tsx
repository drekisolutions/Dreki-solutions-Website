import { PageSchema } from "../page-schema";
import type { Metadata } from "next";
import { isLeadCaptureConfigured } from "@/lib/leads/configuration";
import { LeadForm } from "../components/lead-form";
import { metadataFromRegistry } from "../content-registry";
import { contact } from "../site-data";

export const metadata: Metadata = metadataFromRegistry("/contact");

export default function ContactPage() {
  const leadCaptureConfigured = isLeadCaptureConfigured();

  return (
    <main className="page-main launch-page" id="main-content">
      <PageSchema path="/contact" name="Contact Dreki Solutions" description="Contact Dreki about industrial quote-flow, customer support and operations automation." kind="ContactPage" />
      <section className="contact-hero" aria-labelledby="contact-title">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h1 id="contact-title">Tell us about your business.</h1>
          <p>
            Tell us about a recent quote, service request or operational handoff that took longer than it should. We will discuss what you have already tried and whether an improvement makes sense.
          </p>
          <a className="button button-primary" href="#consultation">
            Request a workflow consultation
          </a>
        </div>
        <address className="contact-card">
          <span>Direct contact</span>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
          <p>
            Based in Manitou Beach, Michigan. Working with Michigan industrial manufacturers and equipment sales and service businesses. Direct email and phone are available.
          </p>
        </address>
      </section>

      <section
        className="form-section"
        id="consultation"
        aria-label={
          leadCaptureConfigured
            ? "Call request form"
            : "Direct call request"
        }
      >
        {leadCaptureConfigured ? (
          <LeadForm
            source="contact"
            successHref="/book"
            successLabel="Choose a call time"
          />
        ) : (
          <section className="form-unavailable" aria-labelledby="direct-request-title">
            <p className="eyebrow">Direct request // available</p>
            <h2 id="direct-request-title">Send us a note.</h2>
            <p>
              The secure online intake is not active yet. Email what your
              business does and what you want help with. Dreki will arrange
              the call directly.
            </p>
            <div className="button-row">
              <a
                className="button button-primary"
                href={`mailto:${contact.email}?subject=Call%20request`}
              >
                Email Dreki
              </a>
              <a className="button button-secondary" href={contact.phoneHref}>
                Call {contact.phoneDisplay}
              </a>
            </div>
          </section>
        )}
      </section>
    </main>
  );
}
