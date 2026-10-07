"use client";

import { useEffect } from "react";

/**
 * One global observer: adds `.is-in` to `.rv` (fade + rise) and `.rv-mask`
 * (line slides up from a mask) once, the first time they enter the viewport.
 * A MutationObserver picks up sections that mount later (code-split chunks).
 */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const seen = new WeakSet<Element>();
    const scan = () =>
      document.querySelectorAll(".rv:not(.is-in), .rv-mask:not(.is-in)").forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el);
          io.observe(el);
        }
      });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}

/** inline style helper for the stagger index */
export const iv = (i: number) => ({ "--i": i }) as React.CSSProperties;
