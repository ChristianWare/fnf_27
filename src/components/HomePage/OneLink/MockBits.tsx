// Pieces the three sample profiles share: the pulsing booking link, the
// "Your logo" circle, and the gray bars that stand in for lines of text.

import type { CSSProperties } from "react";
import styles from "./MockBits.module.css";
import LinkIcon from "@/components/shared/icons/LinkIcon/LinkIcon";

/** The booking link, with a ring pulsing out from it. */
export function BookingLink() {
  return (
    <span className={styles.link}>
      <LinkIcon className={styles.linkIcon} />
      Your booking link here
    </span>
  );
}

/** Where the business's logo goes. `size` is in rem. */
export function Logo({ size }: { size: number }) {
  return (
    <span
      className={styles.logo}
      style={{ "--size": `${size}rem` } as CSSProperties}
    >
      Your logo
    </span>
  );
}

/** A gray bar in place of a line of text. `width` is any CSS width. */
export function Bar({ width }: { width: string }) {
  return <span className={styles.bar} style={{ width }} />;
}

/** Five gray stars and "Your reviews": a rating with no number made up.
 *  `small` fits it on one line in a narrow column. */
export function Stars({ small = false }: { small?: boolean }) {
  return (
    <span className={`${styles.stars} ${small ? styles.starsSmall : ""}`}>
      <span className={styles.starRow}>★★★★★</span>
      Your reviews
    </span>
  );
}
