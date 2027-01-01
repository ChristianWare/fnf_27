"use client";

// Makes a link like /#demo land in the right place when it's opened from
// another page (or typed in, or shared).
//
// The browser jumps to the section as soon as the page appears, but this
// page keeps growing for a moment after that (the pinned sections work
// out their heights once they're on screen), so the section ends up
// further down than where the browser stopped. This jumps again each time
// the page changes height, for a couple of seconds, and stops the moment
// the visitor scrolls for themselves.
//
// It draws nothing. Put it once on a page that has sections to link to.

import { useEffect } from "react";

const WATCH_MS = 2500;

export default function HashJump() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;

    const jump = () => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    };

    const sizes = new ResizeObserver(jump);
    const handsOn = ["wheel", "touchstart", "keydown", "pointerdown"];
    const stop = () => {
      sizes.disconnect();
      window.clearTimeout(timer);
      handsOn.forEach((name) => window.removeEventListener(name, stop));
    };
    const timer = window.setTimeout(stop, WATCH_MS);
    handsOn.forEach((name) =>
      window.addEventListener(name, stop, { passive: true }),
    );
    sizes.observe(document.body);
    jump();

    return stop;
  }, []);

  return null;
}
