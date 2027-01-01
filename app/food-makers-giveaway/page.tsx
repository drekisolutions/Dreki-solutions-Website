import { CalendarDays } from "lucide-react";
import Blueprint from "../offer/Blueprint";
import ScrollEffects from "../offer/ScrollEffects";
import type { Metadata } from "next";
import { metadataFromRegistry } from "../content-registry";
import { giveawayEmail, businessAddress, giveawaySchedule } from "@/lib/giveaway/content";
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
          <p>This giveaway is closed. No entries were received, and no winner was selected.</p>
          <p className={styles.dates}>
            <CalendarDays aria-hidden size={21} />
            <span>Entries closed {giveawaySchedule.closeLabel}.</span>
          </p>
          <p>Questions: <a href={`mailto:${giveawayEmail}`}>{giveawayEmail}</a></p>
        </div>
        <Blueprint focus="food-makers-giveaway" />
      </section>

      <section className={styles.rules} id="giveaway-rules" aria-labelledby="rules-title">
        <div className={styles.rulesHeading}>
          <h2 id="rules-title">Original giveaway rules (archived)</h2>
          <p className={styles.intro}>
            These were the original terms of the closed giveaway, retained for historical reference.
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
            Questions: <a href={`mailto:${giveawayEmail}`}>{giveawayEmail}</a>
          </p>
          <p className={styles.address}>Dreki Solutions LLC, {businessAddress}.</p>
        </div>
      </section>
    </main>
  );
}
