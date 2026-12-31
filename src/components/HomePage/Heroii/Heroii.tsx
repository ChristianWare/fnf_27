// The home page's hero for the booking tool: the eyebrow, heading, copy
// and buttons from the first Hero, stacked and centered in white over the
// same background video as ProofStrip (a still image on phones). A dark
// wash over the video keeps the text readable.

import BackgroundVideo from "@/components/shared/BackgroundVideo/BackgroundVideo";
import Button from "@/components/shared/Button/Button";
import LayoutWrapper from "@/components/shared/LayoutWrapper";
import PulseEyeBrow from "@/components/shared/PulseEyeBrow/PulseEyeBrow";
import Reveal from "@/components/shared/Reveal/Reveal";
import { CALENDAR } from "@/lib/dashboard/plans";
import styles from "./Heroii.module.css";

export default function Heroii() {
  return (
    <section className={styles.container}>
      <Reveal onLoad step={180} />
      <BackgroundVideo
        video='proof'
        priority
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
            <PulseEyeBrow text='Black car & limo operators' color='green' />
            <h1 className={styles.heading} data-reveal data-reveal-style='fade'>
              Turn your Facebook and Instagram into a booking machine.
            </h1>
            <p className={styles.copy} data-reveal>
              Put one booking link in your profile. Riders tap it, see your
              rates, book the ride, and pay a deposit, straight into your own
              Stripe or Square account. No back-and-forth texts. No per-booking
              fees. Free for 30 days.
            </p>
            <div className={styles.btnContainer} data-reveal>
              <Button
                href={CALENDAR}
                target='_blank'
                btnType='green'
                text='Start free trial'
                arrow
              />
              <Button
                href='/contact'
                btnType='grayNav'
                text='See demo'
                arrow
              />
            </div>
          </div>
        </LayoutWrapper>
      </div>
    </section>
  );
}
