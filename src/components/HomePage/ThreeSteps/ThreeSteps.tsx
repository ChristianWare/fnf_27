"use client";

// How it works, in three steps. Built like Problems (the services
// section): the heading and a list of the steps stay on the left while the
// cards scroll by on the right, and the list marks the card that's in
// view. Clicking a step in the list scrolls to its card.
//
// The photos are stand-ins from public/images until there are screenshots
// of the real steps.

import { useEffect, useRef, useState } from "react";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import styles from "./ThreeSteps.module.css";
import Button from "@/components/shared/Button/Button";
import Arrow from "@/components/shared/icons/Arrow/Arrow";
import SlideInImage from "@/components/shared/SlideInImage/SlideInImage";
import Reveal from "@/components/shared/Reveal/Reveal";
import PulseEyeBrow from "@/components/shared/PulseEyeBrow/PulseEyeBrow";
import { CALENDAR } from "@/lib/dashboard/plans";
import ImgVehicles from "../../../../public/images/benz.jpg";
import ImgPayments from "../../../../public/images/takePayments.jpg";
import ImgLink from "../../../../public/images/website.jpg";

const data = [
  {
    id: 1,
    title: "Add your vehicles and rates",
    label: "Step 1",
    bullets: [
      "Enter what you drive and what you charge",
      "Riders see your price before they book",
    ],
    src: ImgVehicles,
  },
  {
    id: 2,
    title: "Connect Stripe",
    label: "Step 2",
    bullets: [
      "Log in to Stripe, or open an account if you don't have one",
      "Card payments go straight to you",
    ],
    src: ImgPayments,
  },
  {
    id: 3,
    title: "Share your link",
    label: "Step 3",
    bullets: [
      "Put it in your Instagram bio, on your Facebook page and on your Google profile",
      "Have a website already? Paste one line of code and riders book right on your site",
    ],
    src: ImgLink,
  },
];

export default function ThreeSteps() {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(data[0].id);

  // The card crossing the middle of the screen is the active one.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const cards = Array.from(list.querySelectorAll<HTMLElement>("[data-id]"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActive(Number((entry.target as HTMLElement).dataset.id));
        });
      },
      // A thin band just above the middle of the screen.
      { rootMargin: "-40% 0px -55% 0px" },
    );
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.container}>
      <Reveal />
      <LayoutWrapper>
        <div className={styles.content}>
          {/* Stays put while the cards scroll past it. */}
          <div className={styles.left}>
            <div className={styles.intro}>
              <PulseEyeBrow text='How it works' />
              <h2
                className={styles.heading}
                data-reveal
                data-reveal-style='fade'
              >
                Three Steps, and You Do Them Yourself
              </h2>
            </div>

            <nav className={styles.nav} aria-label='Steps' data-reveal>
              <ul className={styles.navList}>
                {data.map((x) => (
                  <li key={x.id}>
                    <a
                      href={`#step-${x.id}`}
                      className={`${styles.navLink} ${
                        x.id === active ? styles.navLinkActive : ""
                      }`}
                      aria-current={x.id === active ? "true" : undefined}
                    >
                      {x.title}
                      <Arrow className={styles.navArrow} aria-hidden='true' />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div ref={listRef} className={styles.cards}>
            {data.map((x) => (
              <article
                className={styles.row}
                key={x.id}
                id={`step-${x.id}`}
                data-id={x.id}
                data-reveal
              >
                <div className={styles.card}>
                  <div className={styles.cardTop}>
                    <h3 className={styles.title}>{x.title}</h3>
                    <p className={styles.price}>{x.label}</p>
                  </div>
                  <ul className={styles.bullets}>
                    {x.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <div className={styles.btnContainer}>
                    <Button
                      href={CALENDAR}
                      target='_blank'
                      btnType='blackUnderline'
                      text='Start free trial'
                      arrow
                    />
                  </div>
                </div>
                <SlideInImage
                  src={x.src}
                  className={styles.imgContainer}
                  sizes='(max-width: 768px) 100vw, (max-width: 1268px) 50vw, 32vw'
                />
              </article>
            ))}
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
