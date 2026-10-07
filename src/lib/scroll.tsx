"use client";

import { type ReactNode, useEffect } from "react";
import Lenis from "lenis";
import { prefersReducedMotion } from "./hooks";

let lenis: Lenis | null = null;

/** Mounts Lenis (skipped entirely when the visitor prefers reduced motion). */
export function ScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const l = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis = l;
    let raf = requestAnimationFrame(function tick(time) {
      l.raf(time);
      raf = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(raf);
      l.destroy();
      lenis = null;
    };
  }, []);
  return <>{children}</>;
}

/** Smoothly scroll to a section id ("about"), "#about", element, or a pixel offset. */
export function scrollToTarget(target: string | number | HTMLElement, offset = 0) {
  const el =
    typeof target === "string"
      ? document.getElementById(target.replace(/^#/, ""))
      : typeof target === "number"
        ? null
        : target;
  if (lenis) {
    lenis.scrollTo(typeof target === "number" ? target : (el ?? 0), { offset, duration: 1.4 });
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  } else {
    el?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
}

/** Lock / unlock page scrolling (mobile menu). */
export function lockScroll(lock: boolean) {
  if (lenis) {
    if (lock) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = lock ? "hidden" : "";
}
