// The three sample profiles in the One Link section, one at a time: the
// places a booking link goes. Which one shows is up to whoever draws this
// (OneLinkPin changes it as the page scrolls); they fade from one to the
// next. The names along the top say which is showing, and pressing one
// asks for that profile.
//
// `theme` is "dark" or "light". It sets the colors of the frame, the
// names and all three profiles in one go (the --m- and --c- values at the
// top of the stylesheet).

import styles from "./ProfileCarousel.module.css";
import ListingMock from "./ListingMock";
import PageMock from "./PageMock";
import ProfileMock from "./ProfileMock";

const SLIDES = [
  { id: "instagram", label: "Instagram", Mock: ProfileMock },
  { id: "facebook", label: "Facebook", Mock: PageMock },
  { id: "google", label: "Google", Mock: ListingMock },
];

export const PROFILE_COUNT = SLIDES.length;

export default function ProfileCarousel({
  index,
  onPick,
  theme = "dark",
}: {
  /** Which profile is showing: 0, 1 or 2. */
  index: number;
  /** A name along the top was pressed. */
  onPick: (index: number) => void;
  theme?: "dark" | "light";
}) {
  return (
    <div className={styles.carousel} data-theme={theme}>
      <div
        className={styles.tabs}
        role='group'
        aria-label='Where your booking link goes'
      >
        {SLIDES.map((slide, i) => (
          <button
            type='button'
            key={slide.id}
            className={`${styles.tab} ${i === index ? styles.tabOn : ""}`}
            aria-pressed={i === index}
            onClick={() => onPick(i)}
          >
            {slide.label}
            {i === index && (
              <span className={styles.progress} aria-hidden='true' />
            )}
          </button>
        ))}
      </div>

      <div className={styles.slides}>
        {SLIDES.map(({ id, Mock }, i) => (
          <div
            key={id}
            className={`${styles.slide} ${i === index ? styles.slideOn : ""}`}
            aria-hidden={i !== index}
          >
            <div className={styles.window}>
              <Mock />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
