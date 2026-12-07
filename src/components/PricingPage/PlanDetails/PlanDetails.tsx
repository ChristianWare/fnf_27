"use client";

// What each plan gets you. The four plans are an accordion: opening one also
// swaps the photo and the two cards beside it (a colored stat card and a
// black note card). At 868px and below, the photo and cards move inside the
// open plan.
//
// On wider screens the cards pin in place as you scroll, and each plan opens
// in turn (useScrollSteps). It's a normal click-to-open list at 568px and
// below, or whenever the cards don't fit on screen.

import { useScrollSteps } from "@/components/shared/ScrollSteps/useScrollSteps";
import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import styles from "./PlanDetails.module.css";
import EyeBrow from "@/components/shared/EyeBrow/EyeBrow";
import Button from "@/components/shared/Button/Button";
import Reveal from "@/components/shared/Reveal/Reveal";
import Clock from "@/components/shared/icons/Clock/Clock";
import Bell from "@/components/shared/icons/Bell/Bell";
import Lock from "@/components/shared/icons/Lock/Lock";
import Payment from "@/components/shared/icons/Payment/Payment";
import BookingImg from "../../../../public/images/website.jpg";
import LeadsImg from "../../../../public/images/leads.jpg";
import WebsiteImg from "../../../../public/images/websiteOnly.jpg";
import PlatformImg from "../../../../public/images/fullPlatform.jpg";
import PulseEyeBrow from "@/components/shared/PulseEyeBrow/PulseEyeBrow";

const options = [
  {
    id: 1,
    title: "Leads Tool",
    desc: "The hotels, venues, companies and events near your base that book rides, every morning, each scored out of 100 and ready with the decision-maker's contact and scripts written for that business.",
    bullets: [
      "Free for the first 30 days, no card",
      "Then $125/mo, or included with the Full Platform",
      "No per-lead fees",
    ],
    stat: "30 days",
    statLabel: "Free, no card",
    tag: "Leads tool",
    note: "Five days before your free period ends, your dashboard shows your options, so it's never a surprise.",
    NoteIcon: Bell,
    src: LeadsImg,
    alt: "An operator at his desk with a tablet",
  },
  {
    id: 2,
    title: "Website",
    desc: "A custom site built for the searches your riders make: airport, route, corporate and wedding pages, and a page for every city you serve. It works with the booking software you already use, so every Book now button opens it.",
    bullets: [
      "$199/mo plus $500 one-time setup",
      "SEO foundation, hosting and edits included",
      "Keep Limo Anywhere, Moovs or whatever you book with today",
    ],
    stat: "3 weeks",
    statLabel: "Typical time to launch",
    tag: "Website",
    note: "Your domain and your phone number stay yours, on every plan.",
    NoteIcon: Lock,
    src: WebsiteImg,
    alt: "Someone typing on a laptop",
  },
  {
    id: 3,
    title: "Website + Booking",
    desc: "The same custom site with online booking built in, for an owner who drives one or two vehicles. Riders see the price, book and pay by card at any hour. You get an alert the moment they do, and a booked time can't be booked twice.",
    bullets: [
      "$249/mo plus $500 one-time setup",
      "Card payments in full or as a deposit, to your own Stripe",
      "Add phone bookings, block time off, approve rides first if you like",
    ],
    stat: "24/7",
    statLabel: "Riders can book",
    tag: "Website + Booking",
    note: "Hire a driver later? Move up to the Full Platform with no rebuild. Your rides and customers carry over.",
    NoteIcon: Clock,
    src: BookingImg,
    alt: "An operator in a suit checking his phone",
  },
  {
    id: 4,
    title: "Full Platform",
    desc: "Your website and your booking and dispatch software in one system: direct booking, driver and admin portals, flight tracking and payments, with the leads tool included.",
    bullets: [
      "$499/mo plus $500 one-time setup",
      "Leads tool included",
      "No per-booking fees",
    ],
    stat: "$0",
    statLabel: "Per-booking fees",
    tag: "Full Platform",
    note: "Card payments go through your own Stripe account, at Stripe's standard rates.",
    NoteIcon: Payment,
    src: PlatformImg,
    alt: "A laptop on a desk with a globe beside it",
  },
];

export default function PlanDetails() {
  const {
    trackRef,
    stickyRef,
    active: activeIndex,
    setActive: goToStep,
  } = useScrollSteps(options.length, { disableBelow: 568 });
  const current = options[activeIndex] ?? options[0];
  const active = current.id;
  const setActive = (id: number) =>
    goToStep(options.findIndex((o) => o.id === id));

  return (
    <section className={styles.container}>
      <Reveal />
      <LayoutWrapper>
        <div className={styles.content}>
          <div className={styles.top}>
            <div className={styles.topLeft}>
              <PulseEyeBrow text="What's included" />
              <h2
                className={styles.heading}
                data-reveal
                data-reveal-style="fade"
              >
                What Each Plan <br /> Gets You
              </h2>
              <p className={styles.copy} data-reveal>
                Four ways to start. Pick one to see what it includes:
              </p>
            </div>
            <div className={styles.btnContainer} data-reveal>
              <Button
                href="/register?plan=leads"
                btnType="black"
                text="Get free leads in your city"
                arrow
              />
            </div>
          </div>

          <div ref={trackRef} className={styles.track}>
            <div ref={stickyRef} className={styles.sticky}>
              <div className={styles.grid} data-reveal>
                {/* All four photos are stacked; the open plan's fades in. */}
                <div className={styles.photo}>
                  {options.map((o) => (
                    <Image
                      key={o.id}
                      src={o.src}
                      alt={o.id === active ? o.alt : ""}
                      aria-hidden={o.id !== active}
                      fill
                      sizes="(max-width: 868px) 1px, (max-width: 1068px) 36vw, 28vw"
                      className={`${styles.img} ${o.id === active ? styles.imgActive : ""}`}
                    />
                  ))}
                </div>

                <div className={styles.middle} aria-live="polite">
                  <div
                    className={`${styles.stat} ${styles[`tone${current.id}`]}`}
                  >
                    <div className={styles.statTop} key={current.id}>
                      <span className={`${styles.statValue} h2`}>
                        {current.stat}
                      </span>
                      <span className={styles.statLabel}>
                        {current.statLabel}
                      </span>
                    </div>
                    <span className={styles.statTag}>{current.tag}</span>
                  </div>
                  <div className={styles.note}>
                    <div className={styles.noteInner} key={current.id}>
                      <current.NoteIcon
                        className={styles.noteIcon}
                        aria-hidden="true"
                      />
                      <p className={styles.noteText}>{current.note}</p>
                    </div>
                  </div>
                </div>

                <div className={styles.options}>
                  {options.map(({ NoteIcon, ...o }) => {
                    const open = o.id === active;
                    return (
                      <div
                        className={`${styles.option} ${open ? styles.optionOpen : ""}`}
                        key={o.id}
                      >
                        <h3 className={styles.optionHeading}>
                          <button
                            type="button"
                            className={styles.optionButton}
                            aria-expanded={open}
                            aria-controls={`plan-${o.id}`}
                            onClick={() => setActive(o.id)}
                          >
                            <span className={styles.pill}>0{o.id}</span>
                            <span className={`${styles.optionTitle} h5`}>
                              {o.title}
                            </span>
                            <span className={styles.chevron} aria-hidden="true">
                              <svg viewBox="0 0 24 24" fill="none">
                                <path
                                  d="m6 15 6-6 6 6"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                          </button>
                        </h3>
                        <div
                          id={`plan-${o.id}`}
                          role="region"
                          className={styles.panel}
                        >
                          <div className={styles.panelInner}>
                            <p className={styles.desc}>{o.desc}</p>
                            <ul className={styles.bullets}>
                              {o.bullets.map((b) => (
                                <li key={b}>{b}</li>
                              ))}
                            </ul>

                            {/* Shown at 868px and below, inside the open plan. */}
                            <div className={styles.inlineMedia}>
                              <div className={styles.inlineCards}>
                                <div
                                  className={`${styles.stat} ${styles[`tone${o.id}`]}`}
                                >
                                  <div className={styles.statTop}>
                                    <span className={styles.statValue}>
                                      {o.stat}
                                    </span>
                                    <span className={styles.statLabel}>
                                      {o.statLabel}
                                    </span>
                                  </div>
                                  <span className={styles.statTag}>
                                    {o.tag}
                                  </span>
                                </div>
                                <div className={styles.note}>
                                  <NoteIcon
                                    className={styles.noteIcon}
                                    aria-hidden="true"
                                  />
                                  <p className={styles.noteText}>{o.note}</p>
                                </div>
                              </div>
                              <div className={styles.inlinePhoto}>
                                <Image
                                  src={o.src}
                                  alt={o.alt}
                                  fill
                                  sizes="(max-width: 868px) 92vw, 1px"
                                  className={styles.img}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
