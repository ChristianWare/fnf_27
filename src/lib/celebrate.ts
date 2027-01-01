// The confetti burst for "it's done" moments: one burst from the middle,
// then two seconds of streamers from both sides. The same pattern as the
// booking tool's own success page, in this site's colors.
//
// The confetti code is only downloaded the first time this runs, so it adds
// nothing to a page until someone actually finishes something. Skipped for
// anyone who prefers reduced motion.

const COLORS = ["#d1ff93", "#8ada21", "#5d45fc", "#0d0d0e"];

export async function celebrate() {
  if (typeof window === "undefined") return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  let confetti: typeof import("canvas-confetti");
  try {
    confetti = (await import("canvas-confetti")).default;
  } catch {
    return; // no confetti is fine
  }

  const end = Date.now() + 2000;
  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: COLORS,
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: COLORS,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: COLORS,
  });
  frame();
}
