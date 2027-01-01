// The demo on the home page: a stand-in booking tool a visitor can click
// through as a rider, and then see what the owner gets on their side.
// The tool itself is DemoTool; its sample data is in demoData.ts.

import LayoutWrapper from "@/components/shared/LayoutWrapper";
import styles from "./BookingDemo.module.css";
import DemoTool from "./DemoTool";
import PulseEyeBrow from "@/components/shared/PulseEyeBrow/PulseEyeBrow";
import Reveal from "@/components/shared/Reveal/Reveal";
import { ToastProvider } from "@/components/Dashboard/Toast/Toast";

export default function BookingDemo() {
  return (
    // The toast that says "Sample ride booked!" is the dashboard's. Its
    // provider sits outside the section, so the toast is placed against
    // the screen (bottom right) and not against anything in here.
    <ToastProvider>
      <section
        id='demo'
        className={styles.container}
        aria-labelledby='demo-heading'
      >
        <Reveal />
        <LayoutWrapper>
          <div className={styles.content}>
            <div className={styles.top}>
              <PulseEyeBrow text='The demo' />
              <h2
                id='demo-heading'
                className={styles.heading}
                data-reveal
                data-reveal-style='fade'
              >
                See a Booking from Both Sides
              </h2>
              <p className={styles.copy} data-reveal>
                Book a sample ride the way a rider would, then see what lands on
                your side.
              </p>
            </div>

            <DemoTool />

            <p className={styles.fine}>
              This is a demo with sample places and prices. Nothing is booked,
              nothing is sent and no card is charged. In the real tool you set
              the deposit, and you choose whether rides book instantly or wait
              for your OK.
            </p>
          </div>
        </LayoutWrapper>
      </section>
    </ToastProvider>
  );
}
