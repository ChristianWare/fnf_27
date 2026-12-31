"use client";

// The problem, under the home hero: what taking bookings by call and DM
// costs an owner who drives, as three cards on a plain white card. The
// cards are laid out like the ones in WhatItFinds, in solid dark gray
// where those are frosted glass over a picture.
//
// It moves the way WhatItFinds does on the home page. On wide screens the
// heading scrolls away, then the section pins for a few screens of
// scrolling: each card rises from the bottom and stops in the middle,
// stacking on the one before it. Once all three are stacked, they slide
// apart into a row, and then the page carries on.
//
// At 968px and below, or with motion turned off, the cards sit under the
// heading with no pinning.

import { useEffect, useRef } from "react";
import styles from "./CostingRides.module.css";
import EyeBrow from "@/components/shared/EyeBrow/EyeBrow";

// How the pinned section plays out, in screen heights of scrolling.
const ENTER = 0.55; // each card rising into place
const SPREAD = 0.6; // the stack sliding apart into a row
const HOLD = 0.25; // a short pause with the row in place
// The first card starts rising while the heading is still scrolling away,
// half a screen before the stage pins, so there's no empty screen between.
const LEAD = 0.5;

// Each card: the title and the two sentences are the page copy. The tag
// and the short list along the bottom restate those sentences.
const costs = [
  {
    id: 1,
    title: "You miss calls while you drive.",
    tag: "While you drive",
    desc: "You can't pick up with a client in the back seat. The rider who can't reach you books someone else.",
    items: [
      "A client in the back seat",
      "The phone rings out",
      "The rider can't reach you",
      "They book someone else",
    ],
  },
  {
    id: 2,
    title: "Every quote is a conversation.",
    tag: "Ten messages for one ride",
    desc: "“How much to the airport?” at 11pm. Then the pickup time, the vehicle and how to pay. That's ten messages for one ride.",
    items: ["The price", "The pickup time", "The vehicle", "How to pay"],
  },
  {
    id: 3,
    title: "No deposit, no commitment.",
    tag: "Held by a text",
    desc: "A ride held by a text is easy to skip. When it isn't skipped, you're still chasing the payment afterward.",
    items: [
      "No deposit down",
      "Easy to skip",
      "No-shows",
      "Chasing the payment after",
    ],
  },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

export default function CostingRides() {
  const wrapRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const wide = window.matchMedia("(min-width: 969px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let pinned = false;
    let screen = 0;
    let raf = 0;
    // The heading block, above the pinned part.
    let intro = 0;
    const last = new Map<string, string>();

    const setVar = (name: string, value: string) => {
      if (last.get(name) === value) return;
      last.set(name, value);
      wrap.style.setProperty(name, value);
    };

    // Scroll position -> how far along each card is.
    const update = () => {
      if (!pinned) return;
      const scrolled =
        -wrap.getBoundingClientRect().top - intro + screen * LEAD;
      costs.forEach((cost, index) => {
        const start = screen * ENTER * index;
        const p = clamp((scrolled - start) / (screen * ENTER));
        // 1 is fully below the screen, 0 is in place.
        setVar(`--y${cost.id}`, (1 - easeOut(p)).toFixed(4));
      });
      const spreadStart = screen * ENTER * costs.length;
      const spread = clamp((scrolled - spreadStart) / (screen * SPREAD));
      setVar("--spread", easeInOut(spread).toFixed(4));

      // A card fades out as the next one lands on it, so the stack reads as
      // one card, and comes back as the row slides apart.
      costs.slice(0, -1).forEach((cost, index) => {
        const nextStart = screen * ENTER * (index + 1);
        const next = clamp((scrolled - nextStart) / (screen * ENTER));
        const remaining = 1 - easeOut(next); // the next card's --y
        const covered = clamp(remaining / 0.4);
        const back = clamp(spread * 3);
        setVar(`--o${cost.id}`, Math.max(covered, back).toFixed(4));
      });
    };

    const measure = () => {
      if (!wide.matches || reduced.matches) {
        pinned = false;
        delete wrap.dataset.pinned;
        wrap.style.height = "";
        return;
      }
      pinned = true;
      wrap.dataset.pinned = "true";
      screen = window.innerHeight;
      intro = introRef.current?.offsetHeight ?? 0;
      wrap.style.height = `${Math.round(
        intro + screen * (1 - LEAD + ENTER * costs.length + SPREAD + HOLD),
      )}px`;
      last.clear();
      update();
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      update();
    };

    measure();

    // Tablet browsers change the screen height slightly as their address
    // bar shows and hides. Re-measuring for that would make the page jump,
    // so small height-only changes are ignored.
    let lastWidth = window.innerWidth;
    let lastHeight = window.innerHeight;
    const onResize = () => {
      const widthChanged = window.innerWidth !== lastWidth;
      const bigHeightChange = Math.abs(window.innerHeight - lastHeight) > 150;
      if (!widthChanged && !bigHeightChange) return;
      lastWidth = window.innerWidth;
      lastHeight = window.innerHeight;
      measure();
    };

    window.addEventListener("resize", onResize);
    wide.addEventListener("change", measure);
    reduced.addEventListener("change", measure);

    // Only do the work while the section is on (or near) the screen.
    const visible = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        if (entry.isIntersecting) raf = requestAnimationFrame(tick);
      },
      { rootMargin: "200px 0px" },
    );
    visible.observe(wrap);

    return () => {
      visible.disconnect();
      window.removeEventListener("resize", onResize);
      wide.removeEventListener("change", measure);
      reduced.removeEventListener("change", measure);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={wrapRef}
      className={styles.container}
      aria-labelledby='costing-rides'
    >
      {/* The heading block comes first and scrolls away before the cards
          come up. */}
      <div ref={introRef} className={styles.top}>
        <EyeBrow text='The problem' color='black' />
        <h2 id='costing-rides' className={styles.heading}>
          &ldquo;Call or DM to Book&rdquo; Is Costing You Rides
        </h2>
      </div>

      <div className={styles.stage}>
        <ol className={styles.cards}>
          {costs.map((cost) => (
            <li className={styles.card} key={cost.id}>
              <div className={styles.cardTop}>
                <span className={styles.number} aria-hidden='true'>
                  0{cost.id}
                </span>
                <h3 className={`${styles.title} h5`}>{cost.title}</h3>
                <span className={styles.tag}>{cost.tag}</span>
                <p className={styles.desc}>{cost.desc}</p>
              </div>
              <ul className={styles.items}>
                {cost.items.map((item) => (
                  <li className={styles.item} key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
