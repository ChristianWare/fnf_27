"use client";

// The section itself, plus the one moving part: as it scrolls into view it
// tells the stylesheet how far in it is (--open, from 0 to 1), and the
// stylesheet opens the video's window by that much. Before this runs, and
// for anyone who prefers reduced motion, the window is simply fully open.

import { useEffect, useRef, type ReactNode } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;

// The window starts to open once this much of the section is showing.
const LEAD = 0.15;

export default function Opening({
  className,
  labelledBy,
  children,
}: {
  className?: string;
  labelledBy?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let last = "";

    const set = (value: string) => {
      if (value === last) return;
      last = value;
      section.style.setProperty("--open", value);
    };

    // 0 until a little of the section is showing, 1 once all of it is (or
    // once it fills the screen, if it's taller than the screen).
    const update = () => {
      if (reduced.matches) {
        set("1");
        return;
      }
      const box = section.getBoundingClientRect();
      const screen = window.innerHeight;
      const travel = Math.min(box.height, screen);
      const showing = (screen - box.top) / travel;
      set(easeInOut(clamp((showing - LEAD) / (1 - LEAD))).toFixed(4));
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      update();
    };

    // Only do the work while the section is on (or near) the screen.
    const visible = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(raf);
        if (entry.isIntersecting) raf = requestAnimationFrame(tick);
        else update();
      },
      { rootMargin: "100px 0px" },
    );
    visible.observe(section);
    update();
    reduced.addEventListener("change", update);

    return () => {
      visible.disconnect();
      cancelAnimationFrame(raf);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return (
    <section ref={ref} className={className} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}
