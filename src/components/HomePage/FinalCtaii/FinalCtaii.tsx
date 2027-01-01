// The home page's closing section: the hero's video again, as a bookend.
// The page opens on that video and ends on it.
//
// It starts as a small rounded window in the middle of a black card and
// opens out to fill the card as the section scrolls into view (Opening
// does that part), with the closing line, the price and the button over it.

import BackgroundVideo from "@/components/shared/BackgroundVideo/BackgroundVideo";
import Button from "@/components/shared/Button/Button";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import PulseEyeBrow from "@/components/shared/PulseEyeBrow/PulseEyeBrow";
import Reveal from "@/components/shared/Reveal/Reveal";
import Opening from "./Opening";
import styles from "./FinalCtaii.module.css";

const points = [
  "No cut of your rides",
  "Paid to your own account",
  "Cancel any time",
];

// Where "Start free trial" goes. Nowhere yet: it's "#" until sign-up is
// decided.
const TRIAL = "#";

export default function FinalCtaii() {
  return (
    <Opening className={styles.container} labelledBy='final-cta'>
      <Reveal />
      <BackgroundVideo
        video='proof'
        phones
        classes={{
          media: styles.media,
          video: styles.video,
          toggle: styles.toggle,
        }}
      />
      <div className={styles.overlay} aria-hidden='true' />

      <div className={styles.inner}>
        <LayoutWrapper>
          <div className={styles.content}>
            <PulseEyeBrow text='Free for 30 days' color='green' />
            <h2
              id='final-cta'
              className={styles.heading}
              data-reveal
              data-reveal-style='fade'
            >
              Your Next Rider Is Ready to Book. Give Them a Link.
            </h2>
            <p className={styles.copy} data-reveal>
              30 days free, then $79 a month. Cancel any time.
            </p>
            <div className={styles.btnContainer} data-reveal>
              <Button
                href={TRIAL}
                btnType='green'
                text='Start free trial'
                arrow
              />
              <Button
                href='#demo'
                btnType='grayNav'
                text='Try the demo'
                arrow
              />
            </div>
            <ul className={styles.points} data-reveal>
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </LayoutWrapper>
      </div>
    </Opening>
  );
}
