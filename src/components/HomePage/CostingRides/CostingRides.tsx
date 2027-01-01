"use client";

import { useEffect, useRef } from "react";
import styles from "./CostingRides.module.css";
import EyeBrow from "@/components/shared/EyeBrow/EyeBrow";

const ENTER = 0.55; // each card rising into place
const SPREAD = 0.6; // the stack sliding apart into a row
const HOLD = 0.25; // a short pause with the row in place
const LEAD = 0.5;

// What changes once the booking link is doing the answering. (This section
// used to list the three problems; it now comes after the demo and lists
// what the owner no longer has to deal with.)
const wins = [
  {
    id: 1,
    title: "No more missed calls while you drive.",
    tag: "It answers for you",
    desc: "Your booking link takes the ride while a client is in the back seat. Nobody has to reach you first.",
    items: [
      "A client in the back seat",
      "A rider finds you",
      "They book on your link",
      "You keep driving",
    ],
  },
  {
    id: 2,
    title: "No more long conversations for a quote.",
    tag: "The price is on the page",
    desc: "Riders enter the trip and see your rate. “How much to the airport?” at 11pm gets answered without you.",
    items: ["The price", "The pickup time", "The vehicle", "How to pay"],
  },
  {
    id: 3,
    title: "No more ghosted rides.",
    tag: "A deposit at booking",
    desc: "Riders put a deposit down when they book. A ride with money down is a lot harder to skip.",
    items: [
      "A deposit down",
      "Paid to your own account",
      "Harder to skip",
      "No chasing the deposit",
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
      wins.forEach((win, index) => {
        const start = screen * ENTER * index;
        const p = clamp((scrolled - start) / (screen * ENTER));
        // 1 is fully below the screen, 0 is in place.
        setVar(`--y${win.id}`, (1 - easeOut(p)).toFixed(4));
      });
      const spreadStart = screen * ENTER * wins.length;
      const spread = clamp((scrolled - spreadStart) / (screen * SPREAD));
      setVar("--spread", easeInOut(spread).toFixed(4));

      // A card fades out as the next one lands on it, so the stack reads as
      // one card, and comes back as the row slides apart.
      wins.slice(0, -1).forEach((win, index) => {
        const nextStart = screen * ENTER * (index + 1);
        const next = clamp((scrolled - nextStart) / (screen * ENTER));
        const remaining = 1 - easeOut(next); // the next card's --y
        const covered = clamp(remaining / 0.4);
        const back = clamp(spread * 3);
        setVar(`--o${win.id}`, Math.max(covered, back).toFixed(4));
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
        intro + screen * (1 - LEAD + ENTER * wins.length + SPREAD + HOLD),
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

    // Phones: tell each card its own height. The stylesheet uses it to stop
    // a card that's taller than the screen with its bottom edge showing.
    const cards = Array.from(wrap.querySelectorAll<HTMLElement>("ol > li"));
    const sizes = new ResizeObserver(() => {
      for (const card of cards)
        card.style.setProperty("--h", `${card.offsetHeight}px`);
    });
    cards.forEach((card) => sizes.observe(card));

    return () => {
      sizes.disconnect();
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
        <EyeBrow text='Peace of mind' color='black' />
        <h2 id='costing-rides' className={styles.heading}>
          Now You Can Just Focus on the Rides
        </h2>
      </div>

      <div className={styles.stage}>
        <ol className={styles.cards}>
          {wins.map((win) => (
            <li className={styles.card} key={win.id}>
              <div className={styles.cardTop}>
                <span className={styles.number} aria-hidden='true'>
                  0{win.id}
                </span>
                <h3 className={`${styles.title} h5`}>{win.title}</h3>
                <span className={styles.tag}>{win.tag}</span>
                <p className={styles.desc}>{win.desc}</p>
              </div>
              <ul className={styles.items}>
                {win.items.map((item) => (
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
