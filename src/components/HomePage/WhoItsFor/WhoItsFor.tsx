// Who the Booking Tool is for. The same section as LeadsTool (the dark
// card over a fixed picture, with the three cards stepping down to the
// right), with its own words.

import Image from "next/image";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import styles from "./WhoItsFor.module.css";
import EyeBrow from "@/components/shared/EyeBrow/EyeBrow";
import Button from "@/components/shared/Button/Button";
import Reveal from "@/components/shared/Reveal/Reveal";

const fits = [
  {
    id: 1,
    title: "Owner-drivers",
    label: "One car, or a few",
    desc: "You drive your own car, or run two or three.",
  },
  {
    id: 2,
    title: "Booked by phone today",
    label: "Calls, texts and DMs",
    desc: "You take bookings by call, text or DM today.",
  },
  {
    id: 3,
    title: "Deposit first",
    label: "Before you roll",
    desc: "You want a deposit in hand before you roll.",
  },
];

// Where "Start free trial" goes. Nowhere yet: it's "#" until sign-up is
// decided.
const TRIAL = "#";

export default function WhoItsFor() {
  return (
    <section className={styles.container}>
      <Reveal />
      {/* The background stays put while the page scrolls over it. */}
      <div className={styles.bg} aria-hidden='true'>
        <Image
          src='/images/subSnow.png'
          alt=''
          fill
          sizes='100vw'
          className={styles.bgImg}
        />
      </div>

      <LayoutWrapper>
        <div className={styles.content}>
          <div className={styles.top}>
            <div className={styles.topLeft}>
              <EyeBrow text={"Who it’s for"} color='green' />
              <h2 className={styles.heading}>Made for Operators Who Drive</h2>
              <p className={styles.copy}>A good fit if:</p>
            </div>
            <div className={styles.topRight}>
              <Button
                href={TRIAL}
                btnType='white'
                text='Start free trial'
                arrow
              />
            </div>
          </div>

          <div className={styles.bottom}>
            <ol className={styles.steps}>
              {fits.map((fit) => (
                <li className={styles.card} key={fit.id} data-reveal='each'>
                  <div className={styles.cardLeft}>
                    <span className={styles.number}>0{fit.id}</span>
                    <h3 className={`${styles.title} h5`}>{fit.title}</h3>
                  </div>
                  <div className={styles.cardRight}>
                    <span className={styles.cardLabel}>{fit.label}</span>
                    <p className={styles.desc}>{fit.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className={styles.note}>
              30 days free, then $79 a month. Cancel any time.
            </p>
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
}
