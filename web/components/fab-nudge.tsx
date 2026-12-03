"use client";

import { useEffect, useRef, useState } from "react";

/* ──────────────────────────────────────────────────────────────
   The nudge beside a floating button.

   The brief was "appears, hides as you scroll down, comes back when you
   scroll back up, and is not annoying". Five rules make the last part true:

   1. It waits. Nothing appears until the visitor has read something —
      600px of scroll, or 5 seconds on the page.
   2. It is quiet after a while. Nine seconds visible and it steps back on
      its own; it does not sit there for the whole visit.
   3. It is dismissible for good. The × closes it for the whole visit,
      stored per tab, so it never argues with someone who said no.
   4. It gives up. After three returns it stops coming back, even if the
      visitor keeps scrolling up and down.
   5. It takes turns. Only one bubble is ever open; the other waits.
   ────────────────────────────────────────────────────────────── */

const ARM_SCROLL = 600;
const ARM_DELAY = 5000;
const REST_AFTER = 9000;
const GAP = 900;
const SETTLE = 500;    // the page has stopped moving
const GRACE = 1400;    // it stays up at least this long once opened
const HIDE_BY = 120;   // px of downward travel before it steps back
const BACK_BY = 90;    // px of upward travel before it returns
const MAX_SHOWS = 3;

/* One at a time. Two bubbles open together cover a quarter of a 390px screen
   and read as a pop-up, which is the thing the brief ruled out. A module-wide
   turn: whoever holds it is the only one open; the rest wait, lowest priority
   number first, and the queue is emptied the moment the visitor scrolls down. */
type Waiter = { key: string; priority: number; go: () => void };
const bus: { holder: string | null; queue: Waiter[] } = { holder: null, queue: [] };
let handover: ReturnType<typeof setTimeout> | undefined;

function request(w: Waiter) {
  if (bus.holder === w.key) return;
  if (bus.holder === null) {
    bus.holder = w.key;
    w.go();
    return;
  }
  if (!bus.queue.some((q) => q.key === w.key)) {
    bus.queue.push(w);
    bus.queue.sort((a, b) => a.priority - b.priority);
  }
}

function release(key: string) {
  bus.queue = bus.queue.filter((q) => q.key !== key);
  if (bus.holder !== key) return;
  bus.holder = null;
  clearTimeout(handover);
  const next = bus.queue.shift();
  if (next) handover = setTimeout(() => request(next), GAP);
}

/** Nobody speaks while the visitor is heading down the page. */
function silence() {
  clearTimeout(handover);
  bus.queue = [];
  bus.holder = null;
}

export type NudgeState = { show: boolean; dismiss: () => void };

/** @param priority lower goes first when both are waiting. */
export function useNudge(key: string, enabled: boolean, priority = 0): NudgeState {
  const [show, setShow] = useState(false);
  const st = useRef({
    armed: false, dead: false, visible: false, rested: false,
    shows: 0, y: 0, down: 0, up: 0, openAt: 0,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const s = st.current;
    try {
      if (sessionStorage.getItem("nudge:" + key) === "off") s.dead = true;
    } catch {
      /* private mode: the nudge just behaves as a first visit */
    }
    if (s.dead) return;

    let rest: ReturnType<typeof setTimeout> | undefined;
    let idle: ReturnType<typeof setTimeout> | undefined;

    const go = () => {
      s.shows += 1;
      s.rested = false;
      s.visible = true;
      s.openAt = performance.now();
      setShow(true);
      clearTimeout(rest);
      rest = setTimeout(() => {
        s.rested = true;
        s.visible = false;
        setShow(false);
        release(key);
      }, REST_AFTER);
    };

    const open = () => {
      if (s.dead || s.visible || s.shows >= MAX_SHOWS) return;
      request({ key, priority, go });
    };

    const hide = () => {
      clearTimeout(rest);
      s.rested = true;
      s.visible = false;
      setShow(false);
    };

    // The page scrolls through Lenis, so one flick of the thumb arrives as
    // dozens of events; the first appearance waits for the page to settle.
    // Only the first. After that the bubble returns on an upward scroll and
    // on nothing else, or stopping a downward scroll would bring straight
    // back what that same scroll just dismissed.
    const onSettle = () => {
      if (s.armed && s.shows === 0) open();
    };

    const wait = setTimeout(() => {
      s.armed = true;
      open();
    }, ARM_DELAY);
    s.y = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const d = y - s.y;
      if (Math.abs(d) < 2) return;
      s.y = y;
      if (!s.armed && y > ARM_SCROLL) s.armed = true;

      if (d > 0) {
        // heading down: step back, but only once it has been readable
        s.down += d;
        s.up = 0;
        if (s.visible && s.down > HIDE_BY && performance.now() - s.openAt > GRACE) {
          silence();
          hide();
        }
      } else {
        s.up -= d;
        s.down = 0;
        if (!s.visible && s.up > BACK_BY) open();
      }

      clearTimeout(idle);
      idle = setTimeout(onSettle, SETTLE);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(wait);
      clearTimeout(rest);
      clearTimeout(idle);
      release(key);
      window.removeEventListener("scroll", onScroll);
    };
  }, [key, priority]);

  const dismiss = () => {
    st.current.dead = true;
    st.current.visible = false;
    setShow(false);
    release(key);
    try {
      sessionStorage.setItem("nudge:" + key, "off");
    } catch {
      /* nothing to do: it simply returns next visit */
    }
  };

  return { show: show && enabled, dismiss };
}

export function FabNudge({
  state,
  text,
  closeLabel,
}: {
  state: NudgeState;
  text: string;
  closeLabel: string;
}) {
  return (
    <div className="fab-nudge" data-show={state.show} aria-hidden={!state.show}>
      <p>{text}</p>
      <button
        type="button"
        className="fab-nudge-x"
        onClick={state.dismiss}
        tabIndex={state.show ? 0 : -1}
        aria-label={closeLabel}
      >
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false">
          <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
