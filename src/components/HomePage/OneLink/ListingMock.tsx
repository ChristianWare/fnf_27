// A made-up business listing, "Your Google Profile", the kind a search
// for "black car service near me" brings up: the search bar, the results,
// and the business's own panel with the booking link pulsing where its
// website button goes. It's a drawing, not a real listing or a real
// search page: nothing in it can be clicked. The stars are gray and say
// "Your reviews", so no rating is made up.
//
// Two layouts, like the other sample profiles: a wide one for bigger
// screens and a tall one, as a phone screen, for phones.

import styles from "./ListingMock.module.css";
import { Bar, BookingLink, Stars } from "./MockBits";
// The icon to the left of the search field: the Google icon from the icons
// folder. To use a different one, point this line at another file there.
import BrandIcon from "@/components/shared/icons/Google/Google";

const NAME = "Your Google Profile";
const KIND = "Transportation service";
const QUERY = "black car service near me";

// The business's own panel. Both layouts show it.
function Panel() {
  return (
    <div className={styles.panel}>
      <span className={styles.name}>{NAME}</span>
      <span className={styles.under}>
        <Stars />
        <span className={styles.kind}>{KIND}</span>
      </span>
      <div className={styles.pills}>
        <span className={styles.pillOn}>Overview</span>
        <span>Reviews</span>
        <span>Photos</span>
      </div>
      {/* The link comes before the photos, so it's never below the bottom
          edge of a short frame. */}
      <div className={styles.actions}>
        <BookingLink />
        <span className={styles.chip}>Save</span>
        <span className={styles.chip}>Share</span>
        <span className={styles.chip}>Call</span>
      </div>
      <div className={styles.photos}>
        <span />
        <span />
      </div>
      <div className={styles.row}>
        <span className={styles.rowIcon} />
        <Stars />
      </div>
      <div className={styles.row}>
        <span className={styles.rowIcon} />
        <Bar width='14rem' />
      </div>
      <div className={styles.row}>
        <span className={styles.rowIcon} />
        <Bar width='20rem' />
      </div>
    </div>
  );
}

export default function ListingMock() {
  return (
    <div
      className={styles.mock}
      role='img'
      aria-label='A sample Google listing, with a booking link where its website button goes'
    >
      {/* Bigger screens: the wide layout. */}
      <div className={styles.wide} aria-hidden='true'>
        <div className={styles.top}>
          <BrandIcon className={styles.brand} />
          <span className={styles.search}>
            {QUERY}
            <i />
          </span>
          <span className={styles.me} />
        </div>
        <div className={styles.filters}>
          <span>All</span>
          <span>Maps</span>
          <span>Images</span>
          <span className={styles.filterOn}>Places</span>
          <span>More</span>
        </div>
        <div className={styles.body}>
          <div className={styles.results}>
            <div className={`${styles.result} ${styles.resultOn}`}>
              <span className={styles.resultName}>{NAME}</span>
              <Stars small />
              <span className={styles.kind}>{KIND}</span>
            </div>
            {["70%", "85%", "60%"].map((width) => (
              <div className={styles.result} key={width}>
                <Bar width={width} />
                <Bar width='45%' />
                <Bar width='55%' />
              </div>
            ))}
          </div>
          <Panel />
          <div className={styles.map}>
            <i style={{ top: "22%", left: "38%" }} />
            <i style={{ top: "48%", left: "62%" }} />
            <i style={{ top: "70%", left: "30%" }} />
          </div>
        </div>
      </div>

      {/* Phones: the tall layout, as a phone screen. */}
      <div className={styles.tall} aria-hidden='true'>
        <div className={styles.tallTop}>
          <BrandIcon className={styles.brand} />
          <span className={styles.search}>
            {QUERY}
            <i />
          </span>
        </div>
        <Panel />
      </div>
    </div>
  );
}
