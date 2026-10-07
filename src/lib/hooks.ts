"use client";

import { type RefObject, useEffect, useState, useSyncExternalStore } from "react";

const RM_QUERY = "(prefers-reduced-motion: reduce)";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia(RM_QUERY).matches;

/** Reactive reduced-motion flag (false on the server). */
export function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(RM_QUERY);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(RM_QUERY).matches,
    () => false,
  );
}

/** True once (or while, with once=false) the element intersects the viewport. */
export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  { threshold = 0.2, rootMargin = "0px", once = true } = {},
) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, rootMargin, once]);
  return inView;
}

export type ProgressCalc = (rect: DOMRect, vh: number) => number;

/** progress while the element travels through the viewport (0 → 1) */
export const through: ProgressCalc = (r, vh) => (vh - r.top) / (vh + r.height);
/** progress while a tall element is pinned (sticky) */
export const pinned: ProgressCalc = (r, vh) => -r.top / Math.max(1, r.height - vh);
/** progress of a reading line at 60% of the viewport moving down the element */
export const readingLine: ProgressCalc = (r, vh) => (vh * 0.6 - r.top) / Math.max(1, r.height);

/**
 * Calls `cb(progress 0..1)` on scroll/resize, throttled to animation frames.
 * Callback style (not state) so scroll-linked visuals never re-render React.
 */
export function useScrollProgress<T extends Element>(
  ref: RefObject<T | null>,
  cb: (p: number) => void,
  calc: ProgressCalc = through,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const run = () => {
      raf = 0;
      const p = calc(el.getBoundingClientRect(), window.innerHeight);
      cb(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, cb, calc]);
}
