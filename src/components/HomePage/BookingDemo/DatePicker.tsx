"use client";

// The demo tool's own date field: a button that shows the chosen day and
// opens a small month calendar under it, in place of the browser's built-in
// date box (which looks different in every browser and can't be styled).
//
// Dates go in and out as "2027-01-04", the same as a normal date field.
// With the keyboard: the arrow keys move by a day or a week, Page Up and
// Page Down by a month, Home and End to the ends of the week, Enter picks
// the day and Escape closes.

import { useEffect, useId, useRef, useState } from "react";
import styles from "./DatePicker.module.css";
import Calendar from "@/components/shared/icons/Calendar/Calendar";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const pad = (n: number) => String(n).padStart(2, "0");
const isoOf = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const parse = (iso: string) => {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
};
const monthOf = (iso: string) => iso.slice(0, 7);

function shiftDays(iso: string, days: number) {
  const date = parse(iso);
  date.setDate(date.getDate() + days);
  return isoOf(date);
}

/** The same day a number of months on, or that month's last day if it's
    shorter (Jan 31 to Feb 28). */
function shiftMonths(iso: string, months: number) {
  const date = parse(iso);
  const day = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + months);
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(day, last));
  return isoOf(date);
}

const shortLabel = (iso: string) =>
  parse(iso).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
const longLabel = (iso: string) =>
  parse(iso).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

function Chevron({ back }: { back?: boolean }) {
  return (
    <svg
      viewBox='0 0 24 24'
      width='1em'
      height='1em'
      fill='none'
      stroke='currentColor'
      strokeWidth={2.4}
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
    >
      <path d={back ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

type Props = {
  /** The chosen day, as "2027-01-04". */
  value: string;
  onChange: (iso: string) => void;
  /** The first and last days that can be picked. */
  min: string;
  max: string;
  /** What the field is, for screen readers: "Pickup date". */
  label: string;
};

export default function DatePicker({
  value,
  onChange,
  min,
  max,
  label,
}: Props) {
  const id = useId();
  const [open, setOpen] = useState(false);
  // The day the keyboard is on. The month on show is this day's month.
  const [cursor, setCursor] = useState(value || min);

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  // Whether the day under the cursor should take the keyboard focus. Yes
  // when the calendar opens and when the arrow keys move; no when the
  // month arrows are clicked (the focus stays on the arrow).
  const focusDay = useRef(false);

  const clamp = (iso: string) => (iso < min ? min : iso > max ? max : iso);

  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  };

  const toggle = () => {
    if (open) {
      close(false);
      return;
    }
    focusDay.current = true;
    setCursor(clamp(value || min));
    setOpen(true);
  };

  const pick = (iso: string) => {
    onChange(iso);
    close(true);
  };

  const move = (iso: string) => {
    focusDay.current = true;
    setCursor(clamp(iso));
  };

  const turn = (months: number) => {
    focusDay.current = false;
    setCursor(clamp(shiftMonths(cursor, months)));
  };

  // Put the keyboard on the cursor's day when asked to.
  useEffect(() => {
    if (!open || !focusDay.current) return;
    focusDay.current = false;
    gridRef.current
      ?.querySelector<HTMLButtonElement>(`[data-day="${cursor}"]`)
      ?.focus({ preventScroll: true });
  }, [open, cursor]);

  // If the calendar opens partly off the screen, bring it on.
  useEffect(() => {
    if (!open) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    popRef.current?.scrollIntoView({
      block: "nearest",
      behavior: calm ? "auto" : "smooth",
    });
  }, [open]);

  // A press anywhere else closes it.
  useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close(true);
      return;
    }
    // The rest only apply while a day has the focus.
    if (!(event.target as HTMLElement).dataset.day) return;
    const weekday = parse(cursor).getDay();
    const next: Record<string, () => string> = {
      ArrowLeft: () => shiftDays(cursor, -1),
      ArrowRight: () => shiftDays(cursor, 1),
      ArrowUp: () => shiftDays(cursor, -7),
      ArrowDown: () => shiftDays(cursor, 7),
      Home: () => shiftDays(cursor, -weekday),
      End: () => shiftDays(cursor, 6 - weekday),
      PageUp: () => shiftMonths(cursor, -1),
      PageDown: () => shiftMonths(cursor, 1),
    };
    const go = next[event.key];
    if (!go) return;
    event.preventDefault();
    move(go());
  };

  // The month on show: blanks up to the 1st, then the days, in as many
  // full weeks as the month needs.
  const shown = parse(cursor);
  const year = shown.getFullYear();
  const month = shown.getMonth();
  const lead = new Date(year, month, 1).getDay();
  const daysIn = new Date(year, month + 1, 0).getDate();
  const weeks = Math.ceil((lead + daysIn) / 7);
  const cells = Array.from({ length: weeks * 7 }, (_, index) => {
    const day = index - lead + 1;
    return day >= 1 && day <= daysIn
      ? `${year}-${pad(month + 1)}-${pad(day)}`
      : "";
  });
  const title = shown.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const today = isoOf(new Date());
  const tomorrow = shiftDays(today, 1);
  const quick = [
    { iso: today, text: "Today" },
    { iso: tomorrow, text: "Tomorrow" },
  ].filter(({ iso }) => iso >= min && iso <= max);

  return (
    <div
      ref={rootRef}
      className={styles.picker}
      onBlur={(event) => {
        // Tabbing out of the calendar closes it too.
        const to = event.relatedTarget as Node | null;
        if (open && to && !rootRef.current?.contains(to)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type='button'
        className={styles.trigger}
        aria-haspopup='dialog'
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={`${label}: ${value ? longLabel(value) : "not chosen"}`}
        onClick={toggle}
      >
        <span className={styles.value}>
          {value ? shortLabel(value) : "Choose a date"}
        </span>
        <Calendar className={styles.icon} aria-hidden='true' />
      </button>

      {open && (
        <div
          id={id}
          ref={popRef}
          className={styles.pop}
          role='dialog'
          aria-label={`Choose a ${label.toLowerCase()}`}
          onKeyDown={onKeyDown}
        >
          <div className={styles.head}>
            <p className={styles.month} aria-live='polite'>
              {title}
            </p>
            <div className={styles.nav}>
              <button
                type='button'
                className={styles.navBtn}
                aria-label='Previous month'
                disabled={monthOf(cursor) <= monthOf(min)}
                onClick={() => turn(-1)}
              >
                <Chevron back />
              </button>
              <button
                type='button'
                className={styles.navBtn}
                aria-label='Next month'
                disabled={monthOf(cursor) >= monthOf(max)}
                onClick={() => turn(1)}
              >
                <Chevron />
              </button>
            </div>
          </div>

          <div className={styles.weekdays} aria-hidden='true'>
            {WEEKDAYS.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          {/* Keyed by month, so a new month fades in. */}
          <div key={monthOf(cursor)} ref={gridRef} className={styles.grid}>
            {cells.map((iso, index) =>
              iso ? (
                <button
                  key={iso}
                  type='button'
                  data-day={iso}
                  className={`${styles.day} ${iso === value ? styles.dayOn : ""} ${iso === today ? styles.dayToday : ""}`}
                  aria-label={longLabel(iso)}
                  aria-pressed={iso === value}
                  aria-current={iso === today ? "date" : undefined}
                  disabled={iso < min || iso > max}
                  tabIndex={iso === cursor ? 0 : -1}
                  onClick={() => pick(iso)}
                >
                  {Number(iso.slice(8))}
                </button>
              ) : (
                <span key={`blank-${index}`} />
              ),
            )}
          </div>

          {quick.length > 0 && (
            <div className={styles.quick}>
              {quick.map(({ iso, text }) => (
                <button
                  key={text}
                  type='button'
                  className={`${styles.quickBtn} ${iso === value ? styles.quickOn : ""}`}
                  onClick={() => pick(iso)}
                >
                  {text}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
