// Pieces the sample profiles share: the pulsing booking link, the
// profile picture circle, and the gray bars that stand in for lines of
// text.

import type { ComponentType, CSSProperties, SVGProps } from "react";
import styles from "./MockBits.module.css";
import LinkIcon from "@/components/shared/icons/LinkIcon/LinkIcon";

/** The booking link, with a ring pulsing out from it. `text` changes the
 *  words, for the sample that shows a booking form and not a link. */
export function BookingLink({
  text = "Your booking link here",
}: {
  text?: string;
}) {
  return (
    <span className={styles.link}>
      <LinkIcon className={styles.linkIcon} />
      {text}
    </span>
  );
}

/** Where the business's profile picture goes. `size` is in rem, ring and
 *  all. With an `Icon` the circle shows that icon in place of the words
 *  "Your logo". With a `ring` it gets a colored ring around it: "color"
 *  for a many-colored one, "blue" for a plain blue one. */
export function Logo({
  size,
  ring,
  Icon,
}: {
  size: number;
  ring?: "color" | "blue";
  Icon?: ComponentType<SVGProps<SVGSVGElement>>;
}) {
  const sized = { "--size": `${size}rem` } as CSSProperties;
  const logo = (
    <span className={styles.logo} style={ring ? undefined : sized}>
      {Icon ? <Icon className={styles.logoMark} /> : "Your logo"}
    </span>
  );
  if (!ring) return logo;

  return (
    <span
      className={`${styles.ring} ${ring === "blue" ? styles.ringBlue : styles.ringColor}`}
      style={sized}
    >
      {logo}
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
