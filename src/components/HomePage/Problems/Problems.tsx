"use client";

// The four services. The intro and a list of the services stay on the
// left while the cards scroll by on the right, and the list marks the
// card that's in view. Clicking a name in the list scrolls to its card.

import { useEffect, useRef, useState } from "react";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import styles from "./Problems.module.css";
// import EyeBrow from "@/components/shared/EyeBrow/EyeBrow";
import Button from "@/components/shared/Button/Button";
import Arrow from "@/components/shared/icons/Arrow/Arrow";
import SlideInImage from "@/components/shared/SlideInImage/SlideInImage";
import Reveal from "@/components/shared/Reveal/Reveal";
import Img1 from "../../../../public/images/leads.jpg";
import ImgSite from "../../../../public/images/websiteii.jpg";
import ImgBooking from "../../../../public/images/website.jpg";
import ImgFull from "../../../../public/images/audit.jpg";
import PulseEyeBrow from "@/components/shared/PulseEyeBrow/PulseEyeBrow";

const data = [
  {
    id: 2,
    title: "Direct Booking Website",
    price: "$499/mo + $500 setup · Website + booking + leads tool",
    bullets: [
      "Website, booking software and leads tool in one",
      "No per-booking fees",
      "Driver and admin portals",
      "Flight tracking and payments",
      "Unlimited drivers and vehicles",
      "Month to month, cancel anytime",
    ],
    btnText: "See the Full Platform",
    href: "/services/booking-software",
    src: ImgFull,
  },
  {
    id: 1,
    title: "Leads Tool",
    price: "30 days free, no card",
    bullets: [
      "Hotels, venues and corporate accounts",
      "Upcoming events in your market",
      "Decision-maker contacts",
      "Outreach scripts for each lead",
    ],
    btnText: "Get free leads in your city",
    href: "/register?plan=leads",
    src: Img1,
  },
  {
    id: 3,
    title: "Website",
    price: "$199/mo + $500 setup · Works with your booking software",
    bullets: [
      "Custom website",
      "SEO foundation built in",
      "Hosting and edits included",
      "Keep your booking software",
      "Upgrade anytime, no rebuild",
    ],
    btnText: "See website plans",
    href: "/services/websites",
    src: ImgSite,
  },
  {
    id: 4,
    title: "Website + Booking",
    price: "$249/mo + $500 setup · For an owner who drives",
    bullets: [
      "Custom website with booking built in",
      "Riders see the price, book and pay",
      "An alert the moment someone books",
      "Booked times can't be booked twice",
      "Move up when you hire a driver",
    ],
    btnText: "Get started",
    href: "/register?plan=booking",
    src: ImgBooking,
  },
];

export default function Problems() {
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
              {/* <EyeBrow text='Services' /> */}
              <PulseEyeBrow text='Services' />

              <h2
                className={styles.heading}
                data-reveal
                data-reveal-style='fade'
              >
                Services that fill your calendar
              </h2>
              <p className={styles.copy} data-reveal>
                The Direct Booking Website puts your website, booking and dispatch
                software and the leads tool in one system for $499 a month. Need
                only one part? The leads tool and the website come on their own
                too, and the website comes with or without booking.
              </p>
            </div>

            <nav className={styles.nav} aria-label='Services' data-reveal>
              <ul className={styles.navList}>
                {data.map((x) => (
                  <li key={x.id}>
                    <a
                      href={`#service-${x.id}`}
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
            {data.map((x, index) => (
              <article
                className={styles.row}
                key={x.id}
                id={`service-${x.id}`}
                data-id={x.id}
                data-reveal
              >
                <div className={styles.card}>
                  <div className={styles.cardTop}>
                    {/* <span className={styles.number} aria-hidden='true'>
                      0{index + 1}
                    </span> */}
                    <h3 className={styles.title}>{x.title}</h3>
                    <p className={styles.price}>{x.price}</p>
                  </div>
                  <ul className={styles.bullets}>
                    {x.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <div className={styles.btnContainer}>
                    <Button
                      href={x.href}
                      btnType='blackUnderline'
                      text={x.btnText}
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
