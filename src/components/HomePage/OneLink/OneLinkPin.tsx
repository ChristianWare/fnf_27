"use client";

// Pins the One Link section while the sample profiles change with the
// scroll: the social profile, the business page, the search listing, then
// the owner's own website.
//
// Wide screens (two columns): the whole block, words and profiles, stops
// in the middle of the screen and stays there for two screens of
// scrolling. It only pins if the block fits on the screen; on a short
// window it scrolls by as usual and the profiles still change on the way.
//
// 1268px and below (one column): the words scroll by and the frame with
// the profiles stops in the middle of the screen instead. The frame is
// sized to the screen there, so it always fits. Phones do the same.
//
// The pinning itself is the stylesheet's doing (position: sticky). This
// works out how far through the pinned stretch the page is, and shows the
// matching profile. People who turn motion off get no pinning.

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import styles from "./OneLink.module.css";
import ProfileCarousel, { PROFILE_COUNT } from "./ProfileCarousel";

const WIDE = "(min-width: 1269px)";
const REDUCED = "(prefers-reduced-motion: reduce)";
// Room kept clear above and below the pinned block, in pixels.
const MARGIN = 20;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export default function OneLinkPin({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  // The thing that's pinned and the taller box it slides down inside: the
  // whole block on wide screens, the frame on narrow ones.
  const parts = useCallback(() => {
    const track = trackRef.current;
    const content = contentRef.current;
    const right = rightRef.current;
    const panel = panelRef.current;
    if (!track || !content || !right || !panel) return null;
    const wide = window.matchMedia(WIDE).matches;
    const mover = wide ? content : panel;
    const rail = wide ? track : right;
    return { track, content, panel, mover, rail };
  }, []);

  useEffect(() => {
    const found = parts();
    if (!found) return;
    const { track, content, panel } = found;

    const wide = window.matchMedia(WIDE);
    const reduced = window.matchMedia(REDUCED);
    let raf = 0;
    let lastIndex = -1;
    let lastFill = "";

    // Wide screens: pin the block only if it fits on the screen.
    const measure = () => {
      const height = content.offsetHeight;
      const fits = height <= window.innerHeight - MARGIN * 2;
      if (wide.matches && !reduced.matches && fits) {
        track.style.setProperty("--content-h", `${height}px`);
        track.dataset.pinned = "true";
      } else {
        delete track.dataset.pinned;
      }
    };

    // 0 at the start of the pinned stretch, 1 at the end.
    const progress = () => {
      const now = parts();
      if (!now) return 0;
      const travel = now.rail.offsetHeight - now.mover.offsetHeight;
      if (travel > 40) {
        const moved =
          now.mover.getBoundingClientRect().top -
          now.rail.getBoundingClientRect().top;
        return clamp(moved / travel);
      }
      // Not pinned: go by how far up the screen the frame has come.
      const rect = panel.getBoundingClientRect();
      const start = window.innerHeight * 0.7;
      return clamp((start - rect.top) / (start + rect.height * 0.25));
    };

    const update = () => {
      const scaled = progress() * PROFILE_COUNT;
      const next = Math.min(PROFILE_COUNT - 1, Math.floor(scaled));
      // How far through the profile that's showing, for the green line.
      const fill = clamp(scaled - next).toFixed(3);
      if (fill !== lastFill) {
        lastFill = fill;
        track.style.setProperty("--fill", fill);
      }
      if (next !== lastIndex) {
        lastIndex = next;
        setIndex(next);
      }
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      update();
    };

    measure();
    update();

    const sizes = new ResizeObserver(measure);
    sizes.observe(content);
    window.addEventListener("resize", measure);
    wide.addEventListener("change", measure);
    reduced.addEventListener("change", measure);

    // Only do the work while the section is on (or near) the screen.
    const visible = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        if (entry.isIntersecting) raf = requestAnimationFrame(tick);
      },
      { rootMargin: "200px 0px" },
    );
    visible.observe(track);

    return () => {
      sizes.disconnect();
      visible.disconnect();
      window.removeEventListener("resize", measure);
      wide.removeEventListener("change", measure);
      reduced.removeEventListener("change", measure);
      cancelAnimationFrame(raf);
    };
  }, [parts]);

  // A name along the top was pressed: scroll to the middle of that
  // profile's share of the pinned stretch. With no pinning, just show it.
  const pick = (target: number) => {
    const now = parts();
    if (!now) return;
    const travel = now.rail.offsetHeight - now.mover.offsetHeight;
    if (travel <= 40) {
      setIndex(target);
      return;
    }
    const stop = parseFloat(getComputedStyle(now.mover).top) || 0;
    const top =
      window.scrollY +
      now.rail.getBoundingClientRect().top -
      stop +
      ((target + 0.5) / PROFILE_COUNT) * travel;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div ref={trackRef} className={styles.track}>
      <div ref={contentRef} className={styles.content}>
        {children}

        <div ref={rightRef} className={styles.right}>
          <div ref={panelRef} className={styles.panel}>
            <ProfileCarousel index={index} onPick={pick} />
          </div>
        </div>
      </div>
    </div>
  );
}
