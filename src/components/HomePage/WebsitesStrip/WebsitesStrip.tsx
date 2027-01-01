// The one place the home page mentions websites: a strip that says they
// exist, what the two website plans are, and where to see them. The same
// section as TemplateVsCustom on the Websites page (the dark card over a
// fixed picture, with two frosted cards side by side), with its own words
// and two buttons under the cards.

import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import styles from "./WebsitesStrip.module.css";
import EyeBrow from "@/components/shared/EyeBrow/EyeBrow";
import Button from "@/components/shared/Button/Button";
import Reveal from "@/components/shared/Reveal/Reveal";
import BgImg from "../../../../public/images/irr.webp";
import { CALENDAR } from "@/lib/dashboard/plans";

const rows = ["Price", "Built for", "Website", "Booking"] as const;

// The two website plans side by side, the same four rows in each.
const plans = [
  {
    id: 1,
    title: "Website + Booking",
    tag: "For the single operator",
    values: {
      Price: "$249 a month, plus a one-time $500 setup",
      "Built for": "An owner who drives one or two vehicles",
      Website: "A custom site, built for your company",
      Booking:
        "Riders book and pay on your site, and you run your own calendar",
    },
    lighter: false,
  },
  {
    id: 2,
    title: "Full Platform",
    tag: "For fleets with drivers",
    values: {
      Price: "$499 a month, plus a one-time $500 setup",
      "Built for": "An operator with a fleet and drivers",
      Website: "A custom site, built for your company",
      Booking: "Booking, plus dispatch, driver portals and flight tracking",
    },
    lighter: true,
  },
];

export default function WebsitesStrip() {
  return (
    <section className={styles.container} aria-labelledby='websites-strip'>
      <Reveal />

      {/* The background stays put while the page scrolls over it. */}
      <div className={styles.bg} aria-hidden='true'>
        <Image src={BgImg} alt='' fill sizes='100vw' className={styles.bgImg} />
      </div>

      <LayoutWrapper>
        <div className={styles.content}>
          <div className={styles.top}>
            <EyeBrow text='Websites' color='white' />
            <h2
              id='websites-strip'
              className={styles.heading}
              data-reveal
              data-reveal-style='fade'
            >
              Need a Full Website Too?
            </h2>
            <p className={styles.copy} data-reveal>
              We also build websites for black car operators, with this booking
              system built in. Website plans start at $249 a month, plus a
              one-time $500 setup.
            </p>
          </div>

          <div className={styles.cards}>
            {plans.map((plan) => (
              <article
                className={`${styles.card} ${plan.lighter ? styles.cardCustom : ""}`}
                key={plan.id}
                data-reveal
              >
                <div className={styles.cardTop}>
                  <span className={styles.number} aria-hidden='true'>
                    0{plan.id}
                  </span>
                  <h3 className={`${styles.title} h5`}>{plan.title}</h3>
                  <span className={styles.tag}>{plan.tag}</span>
                </div>

                <dl className={styles.rows}>
                  {rows.map((row) => (
                    <div className={styles.row} key={row}>
                      <dt className={styles.rowLabel}>{row}</dt>
                      <dd className={styles.rowValue}>{plan.values[row]}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <div className={styles.btnContainer} data-reveal>
            <Button
              href='/services/websites'
              btnType='white'
              text='See website plans'
              arrow
            />
            <Button
              href={CALENDAR}
              target='_blank'
              btnType='gray'
              text='Book a call'
            />
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
