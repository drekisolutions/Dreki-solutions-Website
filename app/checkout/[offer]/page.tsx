import { notFound } from "next/navigation";
import { billingOffers, offerKey } from "@/lib/billing/catalog";
import "../../service-pages.css";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Service inquiry",
  robots: { index: false, follow: false },
};
export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ offer: string }>;
}) {
  const { offer } = await params;
  if (!offerKey(offer)) notFound();
  const service = billingOffers[offer];
  return (
    <main className="page-main legal-page service-page billing-page" id="main-content">
      <section className="page-section legal-section">
        <article className="legal-document">
          <p className="eyebrow">Dreki / Your next move</p>
          <h1>{service.name}</h1>
          <p>{service.description}</p>
          <p>Tell us what your business needs and we’ll talk through the right next step.</p>
          <p><a className="button button-primary" href="/contact">Request a quote</a></p>
        </article>
      </section>
    </main>
  );
}
