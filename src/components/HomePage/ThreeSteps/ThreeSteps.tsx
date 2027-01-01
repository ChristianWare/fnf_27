// How it works, in three steps, laid out like PageMap: the eyebrow, a big
// number and the intro on the left; the heading on the right, over the
// steps drawn as a line running down from a pill, with a branch to each
// one. The dark row at the end is what the steps add up to.

import type { ComponentType, SVGProps } from "react";
import styles from "./ThreeSteps.module.css";
import Button from "@/components/shared/Button/Button";
import PulseEyeBrow from "@/components/shared/PulseEyeBrow/PulseEyeBrow";
import Reveal from "@/components/shared/Reveal/Reveal";
import LinkIcon from "@/components/shared/icons/LinkIcon/LinkIcon";
import MouseIcon from "@/components/shared/icons/MouseIcon/MouseIcon";
import Payment from "@/components/shared/icons/Payment/Payment";
import Speedometer from "@/components/shared/icons/Speedometer/Speedometer";
import { CALENDAR } from "@/lib/dashboard/plans";

type Step = {
  id: number;
  name: string;
  desc: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const steps: Step[] = [
  {
    id: 1,
    name: "Add your vehicles and rates",
    desc: "Enter what you drive and what you charge. Riders see your price before they book.",
    Icon: Speedometer,
  },
  {
    id: 2,
    name: "Connect Stripe",
    desc: "Log in to Stripe, or open an account if you don't have one. Card payments go straight to you.",
    Icon: Payment,
  },
  {
    id: 3,
    name: "Share your link",
    desc: "Put it in your Instagram bio, on your Facebook page and on your Google profile.",
    Icon: LinkIcon,
  },
];

export default function ThreeSteps() {
  return (
    <section
      id='three-steps'
      className={styles.container}
      aria-labelledby='three-steps-heading'
    >
      <Reveal />
      <div className={styles.content}>
        <div className={styles.eyebrow}>
          <PulseEyeBrow text='How it works' />
        </div>

        <h2
          id='three-steps-heading'
          className={styles.heading}
          data-reveal
          data-reveal-style='fade'
        >
          Three Steps, and You Do Them Yourself
        </h2>

        <div className={styles.stat} data-reveal>
          <span className={styles.statNumber}>{steps.length}</span>
          <span className={styles.statLabel}>
            Steps from sign-up
            <br />
            to your booking link
          </span>
        </div>

        <div className={styles.intro}>
          <p className={styles.copy} data-reveal>
            Add what you drive and what you charge, connect Stripe, and share
            your link. No website needed.
          </p>
          <div data-reveal>
            <Button
              href={CALENDAR}
              target='_blank'
              btnType='black'
              text='Start free trial'
              arrow
            />
          </div>
        </div>

        {/* The steps as a line down from the start, with a branch to each
            one and the result in the dark row at the end. */}
        <div className={styles.mapWrap}>
          <div className={styles.map}>
            <div className={styles.root} data-reveal>
              <span className={styles.rootDot} aria-hidden='true' />
              Start your free trial
              <span className={styles.rootNote}>30 days free</span>
            </div>

            <ol className={styles.list}>
              {steps.map(({ Icon, ...step }) => (
                <li
                  className={styles.row}
                  key={step.id}
                  id={`step-${step.id}`}
                  data-reveal
                >
                  <span className={styles.joint} aria-hidden='true' />
                  <span className={styles.iconTile} aria-hidden='true'>
                    <Icon className={styles.icon} />
                  </span>
                  <span className={styles.rowText}>
                    <span className={`${styles.rowName} h6`}>{step.name}</span>
                    <span className={styles.rowDesc}>{step.desc}</span>
                  </span>
                  <span className={styles.count}>
                    <span className={styles.countNumber}>0{step.id}</span>
                    <span className={styles.countLabel}>Step</span>
                  </span>
                </li>
              ))}

              {/* Not a step: what the three of them add up to. */}
              <li className={`${styles.row} ${styles.rowResult}`} data-reveal>
                <span className={styles.joint} aria-hidden='true' />
                <span className={styles.iconTile} aria-hidden='true'>
                  <MouseIcon className={styles.icon} />
                </span>
                <span className={styles.rowText}>
                  <span className={styles.rowName}>Riders book and pay</span>
                  <span className={styles.rowDesc}>
                    They open your link, see your price and pay by card
                  </span>
                </span>
                <span className={styles.count}>
                  <span className={styles.countNumber}>Live</span>
                  <span className={styles.countLabel}>You&apos;re set</span>
                </span>
              </li>
            </ol>
          </div>

          <p className={styles.note} data-reveal>
            Have a website already? Paste one line of code and riders book right
            on your site.
          </p>
        </div>
      </div>
    </section>
  );
}
