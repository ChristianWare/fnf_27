// A made-up business page, "Your Facebook Profile", the kind with a
// details card beside the posts: a profile picture with a blue ring and
// the Facebook icon in the middle, the name, a line about the
// business, and the booking link pulsing under "Links". It's a drawing,
// not a real page or a real app: nothing in it can be clicked, and the
// numbers are placeholders.
//
// Two layouts, like the other sample profiles: a wide one for bigger
// screens and a tall one, as a phone screen, for phones.

import styles from "./PageMock.module.css";
import { Bar, BookingLink, Logo } from "./MockBits";
import Facebook from "@/components/shared/icons/Facebook/Facebook";

const NAME = "Your Facebook Profile";
const COUNTS = "1,280 followers · 312 following";
const ABOUT = "Private car service. Airport rides, events and nights out.";

// A line in the details card: a small gray square, then a gray bar.
function Detail({ width }: { width: string }) {
  return (
    <span className={styles.detail}>
      <span className={styles.detailIcon} />
      <Bar width={width} />
    </span>
  );
}

function Links() {
  return (
    <>
      <span className={styles.cardTitle}>Links</span>
      <span className={styles.linkRow}>
        <BookingLink />
      </span>
    </>
  );
}

export default function PageMock() {
  return (
    <div
      className={styles.mock}
      role='img'
      aria-label='A sample Facebook page, with a booking link under Links'
    >
      {/* Bigger screens: the wide layout. */}
      <div className={styles.wide} aria-hidden='true'>
        <div className={styles.top}>
          <span className={styles.topDot} />
          <span className={styles.search}>Search</span>
          <span className={styles.topIcons}>
            {Array.from({ length: 4 }, (_, i) => (
              <i key={i} />
            ))}
          </span>
          <span className={styles.topDot} />
        </div>

        <div className={styles.head}>
          <span className={styles.logoWide}>
            <Logo size={11} ring='blue' Icon={Facebook} />
          </span>
          <span className={styles.logoNarrow}>
            <Logo size={8} ring='blue' Icon={Facebook} />
          </span>
          <div className={styles.info}>
            <span className={styles.name}>{NAME}</span>
            <span className={styles.counts}>{COUNTS}</span>
            <span className={styles.about}>{ABOUT}</span>
          </div>
          <div className={styles.buttons}>
            <span className={styles.primary}>Message</span>
            <span className={styles.gray}>Follow</span>
          </div>
        </div>

        <div className={styles.tabs}>
          <span className={styles.tabOn}>All</span>
          <span>About</span>
          <span>Photos</span>
          <span>Followers</span>
          <span>More</span>
        </div>

        <div className={styles.body}>
          <div className={styles.card}>
            <Links />
            <span className={styles.cardTitle}>Details</span>
            <Detail width='55%' />
            <Detail width='40%' />
            <Detail width='70%' />
            <span className={styles.cardTitle}>Contact info</span>
            <Detail width='45%' />
            <Detail width='60%' />
          </div>
          <div className={styles.card}>
            <span className={styles.cardTitle}>Posts</span>
            <span className={styles.postHead}>
              <Logo size={3.6} Icon={Facebook} />
              <span className={styles.postWho}>
                <Bar width='14rem' />
                <Bar width='8rem' />
              </span>
            </span>
            <span className={styles.postImage} />
          </div>
        </div>
      </div>

      {/* Phones: the tall layout, as a phone screen. */}
      <div className={styles.tall} aria-hidden='true'>
        <div className={styles.bar}>
          <span className={styles.back} />
          <span className={styles.barName}>{NAME}</span>
          <span className={styles.topDot} />
        </div>
        <div className={styles.cover}>
          <span className={styles.coverLogo}>
            <Logo size={8} ring='blue' Icon={Facebook} />
          </span>
        </div>
        <div className={styles.tallInfo}>
          <span className={styles.name}>{NAME}</span>
          <span className={styles.counts}>{COUNTS}</span>
          <span className={styles.about}>{ABOUT}</span>
          <div className={styles.tallButtons}>
            <span className={styles.primary}>Message</span>
            <span className={styles.gray}>Follow</span>
          </div>
        </div>
        <div className={styles.tabs}>
          <span className={styles.tabOn}>All</span>
          <span>Photos</span>
          <span>About</span>
          <span>More</span>
        </div>
        <div className={styles.tallCard}>
          <Links />
          <span className={styles.cardTitle}>Details</span>
          <Detail width='55%' />
          <Detail width='40%' />
          <Detail width='70%' />
          <span className={styles.cardTitle}>Contact info</span>
          <Detail width='45%' />
          <Detail width='60%' />
        </div>
      </div>
    </div>
  );
}
