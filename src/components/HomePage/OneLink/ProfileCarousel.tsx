"use client";

// The three sample profiles in the One Link section, one at a time: the
// places a booking link goes. It moves to the next one every five seconds,
// fading between them. The buttons along the top pick one, and the round
// button pauses or restarts the rotation.
//
// It waits while the mouse is over it and while it's off screen. Picking
// a profile yourself stops the rotation until you press play. People who
// turn motion off start with it stopped.

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./ProfileCarousel.module.css";
import ListingMock from "./ListingMock";
import PageMock from "./PageMock";
import ProfileMock from "./ProfileMock";

const SLIDES = [
  { id: "instagram", label: "Instagram", Mock: ProfileMock },
  { id: "facebook", label: "Facebook", Mock: PageMock },
  { id: "google", label: "Google", Mock: ListingMock },
];

// How long each one shows, in milliseconds. The stylesheet's progress line
// (--every) is set from this.
const EVERY = 5000;

const REDUCED = "(prefers-reduced-motion: reduce)";

function watchReduced(onChange: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export default function ProfileCarousel() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  // What the person chose with the round button, once they've used it.
  const [choice, setChoice] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const reduced = useSyncExternalStore(
    watchReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );

  const auto = choice ?? !reduced;
  const running = auto && !hovered && onScreen;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // One timer per profile. It starts over whenever the rotation resumes.
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % SLIDES.length),
      EVERY,
    );
    return () => window.clearTimeout(timer);
  }, [running, index]);

  return (
    <div
      ref={rootRef}
      className={styles.carousel}
      style={{ "--every": `${EVERY}ms` } as React.CSSProperties}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <div className={styles.controls}>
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
              onClick={() => {
                setIndex(i);
                setChoice(false);
              }}
            >
              {slide.label}
              {i === index && running && (
                <span className={styles.progress} aria-hidden='true' />
              )}
            </button>
          ))}
        </div>

        <button
          type='button'
          className={styles.toggle}
          onClick={() => setChoice(!auto)}
          aria-label={auto ? "Pause the rotation" : "Play the rotation"}
        >
          {auto ? (
            <svg viewBox='0 0 12 12' aria-hidden='true'>
              <rect x='2' y='1.5' width='3' height='9' rx='0.8' />
              <rect x='7' y='1.5' width='3' height='9' rx='0.8' />
            </svg>
          ) : (
            <svg viewBox='0 0 12 12' aria-hidden='true'>
              <path d='M3 1.6v8.8a.6.6 0 0 0 .9.5l7-4.4a.6.6 0 0 0 0-1l-7-4.4a.6.6 0 0 0-.9.5Z' />
            </svg>
          )}
        </button>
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
