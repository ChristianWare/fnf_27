"use client";

// Toasts: a short confirmation in the bottom-right corner whenever
// something is saved, sent or signed. Any client component in the
// dashboard can call `const toast = useToast()` and then
// `toast("Answers saved")`, or `toast("Plan cancelled", { tone: "info",
// detail: "It ends on Nov 12." })`.
//
// A green line along the top of each toast shrinks as its time runs out.
// Hovering a toast stops the clock and the line; moving away carries on
// from where it stopped.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import Icon, { type IconName } from "../icons";
import styles from "./Toast.module.css";

export type ToastTone = "success" | "info" | "error";

type ToastOptions = { tone?: ToastTone; detail?: string };

type ToastItem = ToastOptions & {
  id: number;
  message: string;
  /** How long it stays, in ms: the length of the line's countdown. */
  stay: number;
  leaving?: boolean;
};

type Show = (message: string, options?: ToastOptions) => void;

const ToastContext = createContext<Show>(() => {});

const icons: Record<ToastTone, IconName> = {
  success: "check",
  info: "info",
  error: "close",
};

// How long a toast stays, in ms. Errors stay longer.
const STAY = 4200;
const STAY_ERROR = 7000;
const LEAVE = 220;

let nextId = 1;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  // The clock on each toast: its timer and when it runs out.
  const timers = useRef(new Map<number, { timer: number; endsAt: number }>());
  // Toasts being hovered, and how many ms each had left when it was.
  const held = useRef(new Map<number, number>());

  const remove = useCallback((id: number) => {
    held.current.delete(id);
    setItems((list) =>
      list.map((item) => (item.id === id ? { ...item, leaving: true } : item)),
    );
    window.setTimeout(
      () => setItems((list) => list.filter((item) => item.id !== id)),
      LEAVE,
    );
  }, []);

  // Start (or restart) a toast's clock with this many ms to go.
  const start = useCallback(
    (id: number, ms: number) => {
      timers.current.set(id, {
        timer: window.setTimeout(() => {
          timers.current.delete(id);
          remove(id);
        }, ms),
        endsAt: Date.now() + ms,
      });
    },
    [remove],
  );

  const show = useCallback<Show>(
    (message, options = {}) => {
      const id = nextId++;
      const stay = options.tone === "error" ? STAY_ERROR : STAY;
      setItems((list) => [
        ...list.slice(-3),
        { id, message, stay, ...options },
      ]);
      start(id, stay);
    },
    [start],
  );

  // Hovering a toast holds it, and remembers how long it had left.
  // Leaving carries on from there, in step with the line along its top
  // (the toast is marked as held, and the stylesheet stops the line).
  const hold = useCallback((id: number) => {
    const clock = timers.current.get(id);
    if (!clock) return;
    window.clearTimeout(clock.timer);
    timers.current.delete(id);
    held.current.set(id, Math.max(0, clock.endsAt - Date.now()));
  }, []);
  const release = (id: number) => {
    const left = held.current.get(id);
    if (left === undefined || timers.current.has(id)) return;
    held.current.delete(id);
    start(id, left);
  };

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(({ timer }) => window.clearTimeout(timer));
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className={styles.stack} aria-live='polite' role='status'>
        {items.map((item) => {
          const tone = item.tone ?? "success";
          return (
            <div
              key={item.id}
              className={`${styles.toast} ${styles[tone]} ${item.leaving ? styles.leaving : ""}`}
              style={{ "--stay": `${item.stay}ms` } as CSSProperties}
              onMouseEnter={(event) => {
                hold(item.id);
                // Tells the stylesheet to stop the line too.
                event.currentTarget.dataset.held = "true";
              }}
              onMouseLeave={(event) => {
                release(item.id);
                delete event.currentTarget.dataset.held;
              }}
            >
              <span className={styles.timer} aria-hidden='true' />
              <span className={styles.icon}>
                <Icon name={icons[tone]} />
              </span>
              <span className={styles.text}>
                <span className={styles.message}>{item.message}</span>
                {item.detail && <p className={styles.detail}>{item.detail}</p>}
              </span>
              <button
                type='button'
                className={styles.close}
                onClick={() => {
                  hold(item.id);
                  remove(item.id);
                }}
                aria-label='Dismiss'
              >
                <Icon name='close' />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
