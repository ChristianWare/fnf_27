// A made-up website, "Your Website": a plain site with the booking form
// sitting inside the page, for operators who already have a site and add
// the Booking Tool to it with one line of code. The form is marked with
// the same pulsing green pill the other samples use for the booking link.
// It's a drawing, not a real site: nothing in it can be clicked.
//
// Two layouts, like the other sample profiles: a wide one for bigger
// screens and a tall one, as a phone screen, for phones.

import styles from "./SiteMock.module.css";
import { Bar, BookingLink } from "./MockBits";

const NAME = "Your Website";

// The booking form, as it sits in the page. Both layouts show it.
function Form() {
  return (
    <div className={styles.form}>
      <BookingLink text='Your booking form here' />
      <span className={styles.formTitle}>Book a ride</span>
      <div className={styles.field}>
        <span className={styles.fieldLabel}>Pickup</span>
        <Bar width='62%' />
      </div>
      <div className={styles.field}>
        <span className={styles.fieldLabel}>Dropoff</span>
        <Bar width='46%' />
      </div>
      <div className={styles.pair}>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Date</span>
          <Bar width='70%' />
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Time</span>
          <Bar width='52%' />
        </div>
      </div>
      <span className={styles.button}>See prices</span>
    </div>
  );
}

// The site's own headline and a couple of lines under it, as gray bars.
function Words() {
  return (
    <div className={styles.words}>
      <span className={styles.big} style={{ width: "92%" }} />
      <span className={styles.big} style={{ width: "64%" }} />
      <Bar width='88%' />
      <Bar width='72%' />
      <Bar width='40%' />
    </div>
  );
}

export default function SiteMock() {
  return (
    <div
      className={styles.mock}
      role='img'
      aria-label='A sample website, with the booking form sitting inside the page'
    >
      {/* Bigger screens: the wide layout. */}
      <div className={styles.wide} aria-hidden='true'>
        <div className={styles.nav}>
          <span className={styles.name}>{NAME}</span>
          <span className={styles.navLinks}>
            <Bar width='5rem' />
            <Bar width='6.4rem' />
            <Bar width='4.4rem' />
          </span>
          <span className={styles.navBtn}>Book now</span>
        </div>
        <div className={styles.hero}>
          <Words />
          <Form />
        </div>
        <div className={styles.cards}>
          <span />
          <span />
          <span />
        </div>
      </div>

      {/* Phones: the tall layout, as a phone screen. */}
      <div className={styles.tall} aria-hidden='true'>
        <div className={styles.nav}>
          <span className={styles.name}>{NAME}</span>
          <span className={styles.menu}>
            <i />
            <i />
          </span>
        </div>
        <div className={styles.hero}>
          <Words />
          <Form />
        </div>
        <div className={styles.cards}>
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}
