"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ACHIEVEMENTS, type Achievement } from "@/lib/data";
import { pinned, prefersReducedMotion, useInView, useScrollProgress } from "@/lib/hooks";
import { SectionHead } from "../ui/SectionHead";
import { TechLogo } from "../ui/TechLogo";

function Card({ a, i, total }: { a: Achievement; i: number; total: number }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { threshold: 0.55 });
  const [v, setV] = useState(0);

  // count up once, easeOutQuart over 1.4 s
  useEffect(() => {
    if (!seen) return;
    if (prefersReducedMotion()) {
      setV(a.value);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400);
      setV(a.value * (1 - Math.pow(1 - k, 4)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, a.value]);

  const shown = seen ? v : 0;
  return (
    <article className="ac" ref={ref} aria-label={`${a.label}: ${a.value}${a.suffix ?? ""}`}>
      <div className="ac-top">
        <span className="ac-logo">
          <TechLogo id={a.logo} size={40} glow />
        </span>
        <span className="mono ac-i">
          {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>
      <div className="ac-bot">
        <div className="ac-t">
          <p className="ac-l">{a.label}</p>
          <p className="ac-c">{a.caption}</p>
          <p className="ac-d mono">{a.detail}</p>
        </div>
        <p className="ac-n" aria-hidden>
          {shown.toFixed(a.decimals ?? 0)}
          {a.suffix}
        </p>
      </div>
    </article>
  );
}

export function Achievements() {
  const sec = useRef<HTMLElement>(null);
  const vp = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const travelRef = useRef(0);
  const [travel, setTravel] = useState(0);

  useEffect(() => {
    const measure = () => {
      const t = track.current;
      if (!t) return;
      const d = Math.max(0, t.scrollWidth - window.innerWidth);
      travelRef.current = d;
      setTravel(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // vertical scroll drives the horizontal track while the section is pinned
  const onProgress = useCallback((p: number) => {
    const t = track.current;
    if (!t) return;
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    if (prefersReducedMotion()) return;
    t.style.transform = `translate3d(${(-p * travelRef.current).toFixed(1)}px,0,0)`;
    // the card nearest the viewport centre lifts
    const mid = window.innerWidth / 2;
    let best: Element | null = null;
    let bestD = Infinity;
    t.querySelectorAll(".ac").forEach((c) => {
      const r = c.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - mid);
      if (d < bestD) {
        bestD = d;
        best = c;
      }
      c.classList.remove("near");
    });
    (best as Element | null)?.classList.add("near");
  }, []);
  useScrollProgress(sec, onProgress, pinned);

  return (
    <section
      id="achievements"
      ref={sec}
      className="ach"
      style={{ ["--travel" as string]: `${travel}px` }}
      aria-labelledby="ach-h"
    >
      <div className="ach-s">
        <div className="wrap ach-h">
          <SectionHead n="06" label="Achievements" lead="In numbers," accent="so far." id="ach-h" />
          <div className="ach-bar" aria-hidden>
            <span ref={bar} />
          </div>
        </div>
        <div className="ach-vp" ref={vp}>
          <div className="ach-track" ref={track}>
            {ACHIEVEMENTS.map((a, i) => (
              <Card key={a.id} a={a} i={i} total={ACHIEVEMENTS.length} />
            ))}
            <div className="ach-end serif-i" aria-hidden>
              and counting →
            </div>
          </div>
        </div>
      </div>

      <style>{`
@layer components {
  .ach { position: relative; height: calc(100svh + var(--travel, 0px)); }
  .ach-s { position: sticky; top: 0; height: 100svh; display: flex; flex-direction: column; justify-content: center; gap: clamp(20px, 5vh, 56px); overflow: clip; padding-block: 76px 24px; }
  .ach-h { display: flex; align-items: flex-end; justify-content: space-between; gap: 32px; }
  .ach-h .tag { margin-bottom: clamp(12px, 2.5vh, 28px); }
  .ach-h .h2 { font-size: clamp(36px, min(6.4vw, 9vh), 96px); }
  .ach-bar { flex: 0 0 min(260px, 28vw); height: 2px; background: var(--line); border-radius: 2px; overflow: hidden; margin-bottom: 12px; }
  .ach-bar span { display: block; height: 100%; background: var(--ink); transform: scaleX(0); transform-origin: 0 50%; }
  .ach-vp { padding-block: 22px 40px; margin-block: -22px -40px; }
  .ach-track { display: flex; gap: 24px; padding-inline: var(--gutter); width: max-content; will-change: transform; align-items: center; }
  .ac { flex: none; width: clamp(340px, 40vw, 540px); height: clamp(260px, 36vh, 310px); border-radius: 28px; background: var(--card); box-shadow: var(--hair), 0 18px 40px -26px rgba(13,13,13,.25); padding: 24px 26px 24px; display: flex; flex-direction: column; justify-content: space-between; transition: transform .8s var(--ease), box-shadow .8s var(--ease); }
  .ac .tl-glow { opacity: .5; transition: opacity .8s var(--ease); }
  .ac.near { transform: translateY(-12px); box-shadow: var(--hair), 0 50px 70px -30px rgba(13,13,13,.4); }
  .ac.near .tl-glow { opacity: 1; }
  .ac-top { display: flex; align-items: center; justify-content: space-between; }
  .ac-logo { width: 72px; height: 72px; border-radius: 22px; background: var(--paper); box-shadow: var(--hair); display: grid; place-items: center; }
  .ac-i { font-size: 12px; color: var(--mute); letter-spacing: .06em; }
  .ac-bot { display: flex; align-items: flex-end; justify-content: space-between; gap: 14px; }
  .ac-t { min-width: 0; flex: 1; }
  .ac-l { font-size: 18px; font-weight: 600; letter-spacing: -0.025em; line-height: 1.15; }
  .ac-c { margin-top: 4px; font-size: 14px; color: var(--ink-2); line-height: 1.3; }
  .ac-d { margin-top: 8px; font-size: 10.5px; letter-spacing: .03em; color: var(--mute); line-height: 1.4; }
  .ac-n { flex: none; font-size: clamp(46px, 6vw, 96px); font-weight: 700; letter-spacing: -0.06em; line-height: .85; font-variant-numeric: tabular-nums; }
  .ach-end { flex: none; align-self: center; padding: 0 clamp(30px, 8vw, 120px) 0 24px; font-size: clamp(34px, 4.4vw, 64px); white-space: nowrap; }
  @media (prefers-reduced-motion: reduce) {
    .ach { height: auto; }
    .ach-s { position: static; height: auto; padding-block: clamp(96px, 14vh, 160px) 40px; }
    .ach-vp { overflow-x: auto; }
    .ach-track { transform: none !important; }
    .ac, .ac .tl-glow { transition: none; }
  }
}`}</style>
    </section>
  );
}
