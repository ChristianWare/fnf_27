"use client";

// A muted background video that loops by itself, with a play/pause button,
// the way the Nier hero does it: phones get a still image and never
// download the video; bigger screens get a small WebM (or MP4) from
// Cloudinary that only loads when the section is nearly on screen, plays
// while it's visible and pauses when it isn't. People who turn off motion
// see the still until they press play.
//
// A section can ask for the video on phones too (`phones`, the home hero):
// the still shows first and the video fades in over it once it plays, from
// a narrower, lighter file. Phones set to save data keep the still, and so
// does an iPhone in Low Power Mode, which won't play video by itself; the
// button is there to start it.
//
// The section keeps its own look: pass its class names for the media
// wrapper, the video and the button.

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  PHONE_VIDEO_WIDTH,
  VIDEOS,
  skipTo,
  videoSources,
  type VideoKey,
} from "@/lib/videos";
import styles from "./BackgroundVideo.module.css";

// Phones: the still image only, unless the section asks for the video.
// Matches the CSS below.
const PHONE = "(max-width: 768px)";
const NOT_PHONE = "(min-width: 769px)";

// The phone is set to use less data (Chrome on Android tells us).
const savesData = () =>
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    ?.saveData === true;

export default function BackgroundVideo({
  video: key,
  classes = {},
  toggleInside = false,
  priority = false,
  phones = false,
}: {
  video: VideoKey;
  classes?: { media?: string; video?: string; toggle?: string };
  /** Put the button inside the media wrapper (when the section places it there). */
  toggleInside?: boolean;
  /** At the top of the page: load the phone image straight away. */
  priority?: boolean;
  /** Play on phones too, over the still, from a lighter file. */
  phones?: boolean;
}) {
  const v = VIDEOS[key];
  const start = skipTo(v);
  // The narrower file for phones, when the section plays there and the
  // video is on Cloudinary (a local file is sent as it is).
  const phoneSources =
    phones && v.cloudinary ? videoSources(v, PHONE_VIDEO_WIDTH) : [];
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  // Whether it should play when it's on screen. The button flips this.
  const wantsPlay = useRef(true);
  // They pressed play themselves: that beats the phone's data-saving setting.
  const askedFor = useRef(false);
  // Whether it's playing right now, from the video's own events.
  const [playing, setPlaying] = useState(false);
  // Whether it has played at all: on phones it stays hidden over the still
  // until then.
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const media = mediaRef.current;
    const el = videoRef.current;
    if (!media || !el) return;

    const phone = window.matchMedia(PHONE);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) wantsPlay.current = false;
    let onScreen = false;

    const sync = () => {
      const here = phone.matches
        ? phones && (askedFor.current || !savesData())
        : true;
      if (onScreen && wantsPlay.current && here) {
        // Browsers only autoplay muted video; React doesn't always set it.
        el.muted = true;
        el.play().catch(() => {});
      } else {
        el.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(media);

    const onMotion = (e: MediaQueryListEvent) => {
      wantsPlay.current = !e.matches;
      sync();
    };
    reduced.addEventListener("change", onMotion);
    phone.addEventListener("change", sync);

    // A local file that should skip its first seconds.
    const toStart = () => {
      if (start && el.currentTime < start) el.currentTime = start;
    };
    if (el.readyState >= 1) toStart();
    el.addEventListener("loadedmetadata", toStart);

    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", onMotion);
      phone.removeEventListener("change", sync);
      el.removeEventListener("loadedmetadata", toStart);
      el.pause();
    };
  }, [start, phones]);

  const toggle = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      wantsPlay.current = true;
      askedFor.current = true;
      el.muted = true;
      el.play().catch(() => {});
    } else {
      wantsPlay.current = false;
      el.pause();
    }
  };

  const button = (
    <button
      type='button'
      className={`${classes.toggle ?? ""} ${styles.toggle} ${
        phones ? styles.phones : ""
      }`}
      onClick={toggle}
      aria-label={playing ? "Pause background video" : "Play background video"}
    >
      {playing ? (
        <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
          <rect x='6' y='5' width='4' height='14' rx='1' />
          <rect x='14' y='5' width='4' height='14' rx='1' />
        </svg>
      ) : (
        <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
          <path d='M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z' />
        </svg>
      )}
    </button>
  );

  return (
    <>
      <div ref={mediaRef} className={classes.media}>
        <Image
          src={v.poster}
          alt=''
          fill
          sizes='100vw'
          priority={priority}
          className={styles.still}
        />
        <video
          ref={videoRef}
          className={`${classes.video ?? ""} ${styles.video} ${
            phones ? styles.phones : ""
          } ${started ? styles.started : ""}`}
          poster={v.poster}
          muted
          loop
          playsInline
          preload='none'
          disablePictureInPicture
          aria-hidden='true'
          tabIndex={-1}
          onPlay={() => setPlaying(true)}
          onPlaying={() => setStarted(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={
            start
              ? (e) => {
                  // Loop back to the start, skipping the opening seconds.
                  const el = e.currentTarget;
                  if (el.duration - el.currentTime < 0.3)
                    el.currentTime = start;
                }
              : undefined
          }
        >
          {/* Bigger screens first, then the lighter file phones fall to. */}
          {videoSources(v).map((s) => (
            <source
              key={s.src}
              src={s.src}
              type={s.type}
              media={phoneSources.length > 0 ? NOT_PHONE : undefined}
            />
          ))}
          {phoneSources.map((s) => (
            <source key={s.src} src={s.src} type={s.type} />
          ))}
        </video>
        {toggleInside && button}
      </div>
      {!toggleInside && button}
    </>
  );
}
