// A made-up social profile for "Your Business Here": a logo, a few lines
// of bio, plain gray squares for posts, and the booking link pulsing where
// a link in bio goes. It's a drawing, not a real account or a real app:
// nothing in it can be clicked, and the numbers are placeholders.
//
// Two layouts. Bigger screens get the wide one, the way a profile looks on
// a computer; phones get the tall one, the way it looks in an app. The
// stylesheet shows one or the other.

import styles from "./ProfileMock.module.css";
import LinkIcon from "@/components/shared/icons/LinkIcon/LinkIcon";

const USER = "yourbusiness";
const NAME = "Your Business Here";
const BIO = [
  "Private car service",
  "Airport rides, events and nights out",
  "Book your ride below",
];
const STATS = [
  { count: "24", label: "posts" },
  { count: "1,280", label: "followers" },
  { count: "312", label: "following" },
];

// The booking link, with a ring pulsing out from it.
function BookingLink() {
  return (
    <span className={styles.link}>
      <LinkIcon className={styles.linkIcon} />
      Your booking link here
    </span>
  );
}

// The row under the buttons: a grid of dots for "posts", two blanks after.
function Tabs() {
  return (
    <div className={styles.tabs}>
      <span className={`${styles.tab} ${styles.tabOn}`}>
        <span className={styles.dots}>
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
      </span>
      <span className={styles.tab}>
        <span className={styles.blank} />
      </span>
      <span className={styles.tab}>
        <span className={styles.blank} />
      </span>
    </div>
  );
}

function Actions() {
  return (
    <div className={styles.actions}>
      <span className={styles.follow}>Follow</span>
      <span className={styles.message}>Message</span>
      <span className={styles.more} />
    </div>
  );
}

function Posts({ count }: { count: number }) {
  return (
    <div className={styles.posts}>
      {Array.from({ length: count }, (_, i) => (
        <span className={styles.post} key={i} />
      ))}
    </div>
  );
}

export default function ProfileMock() {
  return (
    <div
      className={styles.mock}
      role='img'
      aria-label='A sample social profile for Your Business Here, with a booking link in its bio'
    >
      {/* Bigger screens: the wide layout. */}
      <div className={styles.wide} aria-hidden='true'>
        <div className={styles.rail}>
          {Array.from({ length: 7 }, (_, i) => (
            <span className={styles.railItem} key={i} />
          ))}
        </div>
        <div className={styles.main}>
          <div className={styles.head}>
            <span className={styles.avatar}>Your logo</span>
            <div className={styles.info}>
              <span className={styles.user}>{USER}</span>
              <span className={styles.name}>{NAME}</span>
              <div className={styles.stats}>
                {STATS.map((stat) => (
                  <span key={stat.label}>
                    <b>{stat.count}</b> {stat.label}
                  </span>
                ))}
              </div>
              <div className={styles.bio}>
                {BIO.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>
              <BookingLink />
            </div>
          </div>
          <Actions />
          <Tabs />
          <Posts count={8} />
        </div>
      </div>

      {/* Phones: the tall layout, as a phone screen. */}
      <div className={styles.tall} aria-hidden='true'>
        <div className={styles.bar}>
          <span className={styles.back} />
          <span className={styles.barUser}>{USER}</span>
        </div>
        <div className={styles.tallBody}>
          <div className={styles.tallHead}>
            <span className={styles.avatar}>Your logo</span>
            <div className={styles.tallStats}>
              {STATS.map((stat) => (
                <span key={stat.label}>
                  <b>{stat.count}</b>
                  {stat.label}
                </span>
              ))}
            </div>
          </div>
          <span className={styles.name}>{NAME}</span>
          <div className={styles.bio}>
            {BIO.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
          <BookingLink />
          <Actions />
        </div>
        <Tabs />
        <Posts count={9} />
        <div className={styles.dock}>
          {Array.from({ length: 5 }, (_, i) => (
            <span className={styles.railItem} key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
