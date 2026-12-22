import { ArrowRight, CalendarDays, ClipboardCheck, Palette, Megaphone } from "lucide-react";
import Blueprint from "../offer/Blueprint";
import ScrollEffects from "../offer/ScrollEffects";
import type { Metadata } from "next";
import { metadataFromRegistry } from "../content-registry";
import { businessAddress, giveawaySchedule } from "@/lib/giveaway/content";
import GiveawayForm from "./GiveawayForm";
import styles from "./giveaway.module.css";

export const metadata: Metadata = metadataFromRegistry("/food-makers-giveaway");

export default function FoodMakersGiveawayPage() {
  return (
    <main className={`offer ${styles.page}`} id="main-content">
      <ScrollEffects />
      <section id="top" aria-labelledby="top-title">
        <div className="pitch">
          <p className="kicker">Small-batch food makers</p>
          <h1 id="top-title">New Year, New Marketing Giveaway</h1>
          <p>
            A $9,000 marketing package for 1 small-batch food maker. A $600 scholarship for 12 months for every other qualified entrant.
          </p>
          <p className={styles.dates}>
            <CalendarDays aria-hidden size={21} />
            <span>Entries open {giveawaySchedule.openLabel} and close {giveawaySchedule.closeLabel}.</span>
          </p>
          <div className="actions">
            <a className="request" href="#giveaway-entry">
              Enter the giveaway <ArrowRight aria-hidden />
            </a>
          </div>
        </div>
        <Blueprint focus="food-makers-giveaway" />
        <p className="trust">
          No purchase necessary to enter. One winner, selected by fit. The winner is announced {giveawaySchedule.winnerLabel}.
        </p>
      </section>

      <section id="giveaway-prizes" aria-labelledby="prize-title">
        <h2 id="prize-title">The $9,000 prize</h2>
        <p className={styles.intro}>
          One winner receives marketing work with a retail value of $9,000.
        </p>
        <div className={`tiles ${styles.prizes}`}>
          <article className="tile">
            <ClipboardCheck aria-hidden />
            <span aria-hidden="true" className={styles.prizeIndex}>01</span>
            <h3>Paid Full Audit</h3>
            <p className={styles.value}>$1,500 value</p>
            <p>A paid full audit of the business before the marketing work begins.</p>
          </article>
          <article className="tile">
            <Palette aria-hidden />
            <span aria-hidden="true" className={styles.prizeIndex}>02</span>
            <h3>Business Brand Development / Brand Kit</h3>
            <p className={styles.value}>$1,500 value</p>
            <p>Brand development and a business brand kit for the company.</p>
          </article>
          <article className="tile">
            <Megaphone aria-hidden />
            <span aria-hidden="true" className={styles.prizeIndex}>03</span>
            <h3>6 Months of Social Media Marketing</h3>
            <p className={styles.value}>$6,000 value</p>
            <p>Six months at the $1,000/mo tier.</p>
          </article>
        </div>
        <div className={`tile ${styles.panel}`}>
          <h3>What the winner agrees to</h3>
          <p>
            Before work begins, the winner signs a written agreement for a full video case study, metrics access, and warm referrals. The prize is not transferable and cannot be exchanged for cash.
          </p>
        </div>
        <div className={`tile ${styles.panel}`}>
          <h3>Runner-up scholarship</h3>
          <p>
            Every other qualified entrant can use $600 off 1 year of marketing. It is applied as $50/mo off for a 12-month period only. On the $1,000/mo plan, that is $950/mo, or $11,400 for those 12 months. After Month 12, the price returns to the standard monthly rate.
          </p>
          <p>
            The scholarship is optional. Nobody has to buy anything to enter. Redemption stays open through {giveawaySchedule.scholarshipLabel}.
          </p>
          <p>
            Mercury ACH is preferred, and Dreki Solutions charges no fee for it. Card payment is available on request.
          </p>
        </div>
      </section>

      <section id="giveaway-selection" aria-labelledby="selection-title">
        <h2 id="selection-title">How selection works</h2>
        <p className={styles.intro}>
          Dreki Solutions selects 1 small-batch food maker by fit. This is not a random drawing.
        </p>
        <div className={styles.split}>
          <div>
            <h3>What we look at</h3>
            <ul className={styles.criteria}>
              <li><strong>Product readiness.</strong> The product is ready for a real marketing push.</li>
              <li><strong>Marketing upside.</strong> Clear room for the audit, brand work, and social media marketing to matter.</li>
              <li><strong>Case study readiness.</strong> Willingness to sign the written agreement for a full video case study, metrics access, and warm referrals.</li>
            </ul>
            <p className="fine">
              Open to US-based small-batch food makers: sauces, spices, snacks, baked goods, and other specialty packaged food. You must be 18 or older and the owner or an authorized representative. One entry per business. Void where prohibited.
            </p>
          </div>
          <ol className={`tile ${styles.steps}`} aria-label="Giveaway timeline">
            <li>
              <span className={styles.stepIndex}>Opens</span>
              <strong>{giveawaySchedule.openLabel}</strong>
            </li>
            <li>
              <span className={styles.stepIndex}>Closes</span>
              <strong>{giveawaySchedule.closeLabel}</strong>
            </li>
            <li>
              <span className={styles.stepIndex}>Winner</span>
              <strong>Announced {giveawaySchedule.winnerLabel}</strong>
            </li>
            <li>
              <span className={styles.stepIndex}>Scholarship</span>
              <strong>Open through {giveawaySchedule.scholarshipLabel}</strong>
            </li>
          </ol>
        </div>
      </section>

      <GiveawayForm />

      <section className={styles.rules} id="giveaway-rules" aria-labelledby="rules-title">
        <div className={styles.rulesHeading}>
          <h2 id="rules-title">Basic giveaway rules</h2>
          <p className={styles.intro}>
            Plain-English rules. This giveaway is judged by fit. There is 1 winner. No purchase necessary to enter.
          </p>

        </div>
        <div className={styles.ruleText}>
          <h3>1. Sponsor</h3>
          <p>Dreki Solutions LLC, {businessAddress}.</p>

          <h3>2. Eligibility</h3>
          <p>
            Open to small-batch food makers located in the United States. A small-batch food maker makes and sells sauces, spices, snacks, baked goods, or other specialty packaged food. The person who enters must be the owner or an authorized representative and must be 18 or older. One entry per business. Void where prohibited by law.
          </p>

          <h3>3. Entry window</h3>
          <ul>
            <li>Entries open {giveawaySchedule.openLabel}.</li>
            <li>Entries close {giveawaySchedule.closeLabel}.</li>
            <li>The winner is announced {giveawaySchedule.winnerLabel}.</li>
            <li>Entries received outside this window do not count.</li>
          </ul>

          <h3>4. How to enter</h3>
          <p>
            Complete the entry form on this page during the entry window. No purchase is necessary to enter or to be selected. A purchase does not change how entries are judged.
          </p>

          <h3>5. Selection</h3>
          <p>
            Dreki Solutions reviews qualified entries and selects 1 winner based on product readiness, marketing upside, and readiness for a full video case study. This is not a random drawing. The decision of Dreki Solutions is final.
          </p>

          <h3>6. Prize</h3>
          <p>1 winner receives a package with a retail value of $9,000:</p>
          <ul>
            <li>Paid Full Audit, $1,500 value</li>
            <li>Business Brand Development / Brand Kit, $1,500 value</li>
            <li>6 Months of Social Media Marketing, $6,000 value, at the $1,000/mo tier</li>
          </ul>
          <p>The prize is not transferable and cannot be exchanged for cash.</p>

          <h3>7. Winner requirements</h3>
          <p>
            Before any work begins, the winner signs a written agreement to take part in a full video case study, give Dreki Solutions access to metrics for the work, and make warm referrals. If the winner does not agree, Dreki Solutions may offer the prize to another qualified entrant using the same selection method. Work starts on a date agreed with Dreki Solutions.
          </p>

          <h3>8. Runner-up scholarship</h3>
          <p>
            Every other qualified entrant may use a $600 scholarship: $50/mo off for a 12-month period only. On the $1,000/mo plan, the price is $950/mo, or $11,400 for the 12 months. After Month 12, the rate returns to the standard monthly rate. The scholarship is optional. To use it, sign up by {giveawaySchedule.scholarshipLabel}. It applies to the $1,000/mo plan.
          </p>
          <p>
            The preferred payment method is Mercury ACH, and Dreki Solutions charges no fee for it. Card payment is available on request.
          </p>

          <h3>9. General</h3>
          <p>
            Dreki Solutions may check eligibility and disqualify an entry that is incomplete, fraudulent, or breaks these rules. The winner is responsible for taxes on the prize. Dreki Solutions may issue a tax form if required. Entry information is used to run the giveaway, contact entrants about the giveaway and the scholarship, and deliver the prize or scholarship. See the <a href="/privacy">Privacy Policy</a>. By entering, you agree to these rules.
          </p>
          <p>
            Questions: <a href="mailto:brett@dreki-solutions.ai">brett@dreki-solutions.ai</a>
          </p>
          <p className={styles.address}>Dreki Solutions LLC, {businessAddress}.</p>
        </div>
      </section>
    </main>
  );
}
