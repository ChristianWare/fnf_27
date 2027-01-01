"use client";

// The home page's price section: one plan, the Booking Tool. Laid out like
// the top of the pricing page (heading on the left, terms on the right,
// then the plan card), but with a single card and the details beside it.
//
// The switch in the top right changes between paying monthly and paying
// for a year up front. Paying yearly costs ten months instead of twelve
// (2 months free), so the card shows what that works out to per month.
//
// The prices are worked out from the three numbers below. Change them
// here and every figure in the section follows.

import { useState, type ReactNode } from "react";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import styles from "./BookingPricing.module.css";
import Button from "@/components/shared/Button/Button";
import PulseEyeBrow from "@/components/shared/PulseEyeBrow/PulseEyeBrow";
import Reveal from "@/components/shared/Reveal/Reveal";
import Calendar from "@/components/shared/icons/Calendar/Calendar";

// Where "Start free trial" goes. Nowhere yet: it's "#" until sign-up is
// decided.
const TRIAL = "#";

const MONTHLY = 79;
const FREE_MONTHS = 2; // when paying for the year up front
const TRIAL_DAYS = 30;

const YEARLY = MONTHLY * (12 - FREE_MONTHS); // 790
const YEARLY_PER_MONTH = YEARLY / 12; // 65.83

// "$79", or "$65.83" when there are cents.
const usd = (amount: number) =>
  `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;

const included = [
  "Your own booking link",
  "A booking form for the website you already have",
  "Prices shown up front, set by you",
  "Card payments, with the deposit you choose",
  "Instant booking, or approve each ride first",
  "Unlimited vehicles",
  "Extras such as Meet & Greet",
  "Flight tracking on airport rides",
  "Discount codes for your promotions",
  "No account or app needed for riders",
  "Confirmation and reminder emails to riders",
  "An email to you for every booking",
  "Calendar, payments and refunds in one dashboard",
];

const notPaid = [
  {
    title: "No cut of your rides",
    text: "One flat price, with nothing added per booking.",
  },
  { title: "No setup fee", text: "Nothing is charged to set it up." },
  { title: "No contract", text: "Cancel any time." },
];

/** Two versions of the same words, one for each way of paying. Both are
    always on the page, stacked in one spot, so nothing around them moves
    when the switch is flipped: one fades out upward as the other fades in
    from below. */
function Swap({
  yearly,
  monthly,
  annual,
  block,
}: {
  yearly: boolean;
  monthly: ReactNode;
  annual: ReactNode;
  /** Whole lines rather than a few words inside a line. */
  block?: boolean;
}) {
  return (
    <span className={`${styles.swap} ${block ? styles.swapBlock : ""}`}>
      <span
        className={`${styles.swapItem} ${yearly ? styles.swapUp : styles.swapOn}`}
        aria-hidden={yearly}
      >
        {monthly}
      </span>
      <span
        className={`${styles.swapItem} ${yearly ? styles.swapOn : styles.swapDown}`}
        aria-hidden={!yearly}
      >
        {annual}
      </span>
    </span>
  );
}

export default function BookingPricing() {
  const [yearly, setYearly] = useState(false);

  // Left and right arrows move between the two, like any pair of options.
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!event.key.startsWith("Arrow")) return;
    event.preventDefault();
    const next = !yearly;
    setYearly(next);
    event.currentTarget
      .querySelectorAll<HTMLButtonElement>("button")
      [next ? 1 : 0]?.focus();
  };

  return (
    <section className={styles.container} id='pricing'>
      <Reveal />
      <LayoutWrapper>
        <div className={styles.content}>
          <div className={styles.top}>
            <div className={styles.topLeft}>
              <PulseEyeBrow text='Pricing' />
              <h2
                className={styles.heading}
                data-reveal
                data-reveal-style='fade'
              >
                One Plan. One Price.
              </h2>
              <p className={styles.copy} data-reveal>
                One flat price, with everything on the list included. We take
                nothing per booking.
              </p>
            </div>

            {/* Monthly or yearly. */}
            <div
              className={styles.toggle}
              role='radiogroup'
              aria-label='How you pay'
              data-yearly={yearly}
              onKeyDown={onKeyDown}
              data-reveal
            >
              <span className={styles.thumb} aria-hidden='true' />
              <button
                type='button'
                role='radio'
                aria-checked={!yearly}
                tabIndex={yearly ? -1 : 0}
                className={styles.option}
                onClick={() => setYearly(false)}
              >
                Monthly
              </button>
              <button
                type='button'
                role='radio'
                aria-checked={yearly}
                tabIndex={yearly ? 0 : -1}
                className={styles.option}
                onClick={() => setYearly(true)}
              >
                Yearly
                <span className={styles.save}>{FREE_MONTHS} months free</span>
              </button>
            </div>
          </div>

          <div className={styles.grid}>
            {/* The plan. */}
            <article className={styles.plan} data-reveal>
              <div className={styles.planBody}>
                <div className={styles.planTop}>
                  <div className={styles.iconTile}>
                    <Calendar className={styles.icon} aria-hidden='true' />
                  </div>
                  <span className={styles.badge}>
                    First {TRIAL_DAYS} days free
                  </span>
                </div>
                <h3 className={`${styles.planName} h5`}>Booking Tool</h3>
                <p className={styles.planDesc}>
                  One booking link for your Instagram, Facebook and Google
                  profile, or your own site. Riders see your price and pay by
                  card.
                </p>

                <div className={styles.priceRow}>
                  <Swap
                    yearly={yearly}
                    monthly={
                      <span className={styles.priceLine}>
                        <span className={`${styles.price} h2`}>
                          {usd(MONTHLY)}
                        </span>
                        <span className={styles.per}>Monthly</span>
                      </span>
                    }
                    annual={
                      <span className={styles.priceLine}>
                        <span className={`${styles.price} h2`}>
                          {usd(YEARLY_PER_MONTH)}
                        </span>
                        <span className={styles.per}>
                          Monthly, billed yearly
                        </span>
                      </span>
                    }
                  />
                </div>
                <p className={styles.under}>
                  <Swap
                    block
                    yearly={yearly}
                    monthly={<>Free for your first {TRIAL_DAYS} days.</>}
                    annual={
                      <>
                        Free for your first {TRIAL_DAYS} days. Then{" "}
                        {usd(YEARLY)} once a year, with {FREE_MONTHS} months
                        free.
                      </>
                    }
                  />
                </p>
                {/* The same thing in one sentence, read out when it changes. */}
                <p className={styles.srOnly} aria-live='polite'>
                  {yearly
                    ? `Paying yearly: ${usd(YEARLY_PER_MONTH)} a month, billed as ${usd(YEARLY)} once a year.`
                    : `Paying monthly: ${usd(MONTHLY)} a month.`}
                </p>

                <div className={styles.btnContainer}>
                  <Button
                    href={TRIAL}
                    btnType='black'
                    text='Start free trial'
                    arrow
                  />
                  <Button
                    href='/features'
                    btnType='green'
                    text='See all features'
                    arrow
                  />
                </div>
                <p className={styles.small}>
                  Card required to start. We email you 3 days before your first
                  charge. Cancel before then and you pay nothing.
                </p>
              </div>

              <ul className={styles.features} aria-label='Included'>
                {included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            {/* The details. */}
            <div className={styles.details}>
              <div
                className={`${styles.panel} ${styles.panelDark}`}
                data-reveal
              >
                <span className={styles.panelLabel}>
                  What you don&apos;t pay
                </span>
                <h3 className={`${styles.panelTitle} h5`}>
                  Your Riders. Your Rates. Your Money.
                </h3>
                <ul className={styles.rows}>
                  {notPaid.map((row) => (
                    <li className={styles.row} key={row.title}>
                      <span className={styles.rowTitle}>{row.title}</span>
                      <span className={styles.rowText}>{row.text}</span>
                    </li>
                  ))}
                </ul>
                <p className={styles.panelNote}>
                  Stripe charges its own card processing fee on each payment.
                  That fee goes to Stripe, not to us.
                </p>
              </div>

              <div className={styles.panel} data-reveal>
                <span className={styles.panelLabel}>
                  How the free trial works
                </span>
                <ol className={styles.rows}>
                  <li className={styles.row}>
                    <span className={styles.rowTitle}>Today</span>
                    <span className={styles.rowText}>
                      Start your trial. A card is required, and nothing is
                      charged.
                    </span>
                  </li>
                  <li className={styles.row}>
                    <span className={styles.rowTitle}>3 days before</span>
                    <span className={styles.rowText}>
                      We email you before your first charge. Cancel and you pay
                      nothing.
                    </span>
                  </li>
                  <li className={styles.row}>
                    <span className={styles.rowTitle}>
                      After {TRIAL_DAYS} days
                    </span>
                    <span className={styles.rowText}>
                      <Swap
                        block
                        yearly={yearly}
                        monthly={
                          <>
                            Your card is charged {usd(MONTHLY)}, then{" "}
                            {usd(MONTHLY)} each month.
                          </>
                        }
                        annual={
                          <>
                            Your card is charged {usd(YEARLY)}, then{" "}
                            {usd(YEARLY)} each year.
                          </>
                        }
                      />
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
