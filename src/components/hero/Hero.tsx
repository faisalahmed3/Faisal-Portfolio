"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/hooks";
import { scrollToTarget } from "@/lib/scroll";
import { iv } from "../ui/Reveal";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false); // audible right now
  const [blocked, setBlocked] = useState(false); // browser refused sound autoplay
  const blockedRef = useRef(false);
  const choice = useRef<"on" | "off" | null>(null); // explicit visitor choice
  const visible = useRef(true);
  const wantPlay = useRef(true);

  useEffect(() => {
    const v = video.current;
    const el = root.current;
    if (!v || !el) return;

    const markBlocked = (b: boolean) => {
      blockedRef.current = b;
      setBlocked(b);
    };

    // Try to play with sound; fall back to muted if the browser blocks it.
    const start = async () => {
      if (prefersReducedMotion()) {
        wantPlay.current = false; // stays on the poster until the visitor presses play
        return;
      }
      v.muted = false;
      try {
        await v.play();
        setSound(true);
      } catch (err) {
        if ((err as DOMException).name === "NotAllowedError") {
          v.muted = true;
          setSound(false);
          markBlocked(true);
          v.play().catch(() => {});
        }
      }
    };
    start();

    // Unlock sound on the first real gesture.
    const unlock = (e: Event) => {
      if (!blockedRef.current || choice.current === "off") return;
      if ((e.target as Element | null)?.closest?.("[data-sound-btn]")) return;
      v.muted = false;
      setSound(true);
      markBlocked(false);
      if (visible.current && wantPlay.current) v.play().catch(() => {});
      off();
    };
    const evs = ["pointerdown", "keydown", "touchend"] as const;
    const off = () => evs.forEach((n) => window.removeEventListener(n, unlock));
    evs.forEach((n) => window.addEventListener(n, unlock, { passive: true }));

    // Voice only plays while the hero is on screen.
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.intersectionRatio >= 0.35;
        if (!visible.current) v.pause();
        else if (wantPlay.current && !document.hidden) v.play().catch(() => {});
      },
      { threshold: [0, 0.35, 0.6, 1] },
    );
    io.observe(el);

    const onVis = () => {
      if (document.hidden) v.pause();
      else if (visible.current && wantPlay.current) v.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      off();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    if (sound) {
      v.muted = true;
      setSound(false);
      choice.current = "off";
    } else {
      v.muted = false;
      wantPlay.current = true;
      setSound(true);
      setBlocked(false);
      blockedRef.current = false;
      choice.current = "on";
      v.play().catch(() => {});
    }
  };

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToTarget(id);
  };

  return (
    <section id="top" ref={root} className="hero" aria-label="Introduction">
      <div className="ghost" aria-hidden>
        {PROFILE.first.toUpperCase()}
      </div>

      <div className="stage">
        <video
          ref={video}
          className="film"
          muted
          loop
          playsInline
          preload="auto"
          poster="/hero/poster.webp"
          aria-label={`Animated video introduction of ${PROFILE.name}`}
        >
          <source src="/hero/hero.webm" type="video/webm" />
          <source src="/hero/hero.mp4" type="video/mp4" />
        </video>
        <button
          type="button"
          data-sound-btn
          className={`snd ${blocked ? "ping" : ""}`}
          onClick={toggleSound}
          aria-label={sound ? "Turn sound off" : "Turn sound on"}
          aria-pressed={sound}
        >
          {sound ? (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="17" y1="9" x2="22" y2="15" />
              <line x1="22" y1="9" x2="17" y2="15" />
            </svg>
          )}
        </button>
      </div>

      <div className="hero-copy">
        <h1 className="h1">
          <span className="rv-mask" style={iv(1)}>
            <span>Full Stack</span>
          </span>
          <span className="rv-mask" style={iv(2)}>
            <span>
              <em>Developer.</em>
            </span>
          </span>
        </h1>
        <div className="cta rv" style={iv(4)}>
          <a href="#work" className="btn btn-primary" onClick={go("work")}>
            Explore work
          </a>
          <a href="#contact" className="btn btn-ghost" onClick={go("contact")}>
            Let&apos;s talk
          </a>
          <a href={PROFILE.resume} download className="btn btn-ghost">
            Résumé <span aria-hidden>↓</span>
          </a>
        </div>
      </div>

      <dl className="meta mono rv" style={iv(5)}>
        <div>
          <dt className="sr-only">Name</dt>
          <dd>{PROFILE.name}</dd>
        </div>
        <div>
          <dt className="sr-only">Education</dt>
          <dd>BSc CSE · {PROFILE.school}</dd>
        </div>
        <div>
          <dt className="sr-only">Location</dt>
          <dd>{PROFILE.location}</dd>
        </div>
      </dl>

      <style>{`
@layer components {
  .hero { position: relative; min-height: 100svh; display: flex; flex-direction: column; align-items: center; padding: 84px var(--gutter) 56px; overflow-x: clip; }
  .ghost { position: absolute; left: 50%; top: 42%; translate: -50% -50%; font-weight: 800; font-size: clamp(110px, 27vw, 470px); line-height: .8; letter-spacing: -0.06em; color: transparent; -webkit-text-stroke: 1.5px rgba(13,13,13,.14); white-space: nowrap; user-select: none; pointer-events: none; }
  .stage { position: relative; height: min(62svh, 118vw); aspect-ratio: 768 / 960; flex: none; }
  .film { width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply; }
  .snd { position: absolute; right: 2%; bottom: 7%; width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; background: var(--ink); color: #fff; transition: transform .5s var(--ease), box-shadow .5s var(--ease); }
  .snd:hover { transform: scale(1.08); box-shadow: 0 14px 30px -12px rgba(13,13,13,.55); }
  .snd.ping::after { content: ""; position: absolute; inset: -2px; border-radius: 50%; border: 1.5px solid var(--ink); animation: ping 2.2s var(--ease) infinite; }
  @keyframes ping { 0% { transform: scale(1); opacity: .55; } 100% { transform: scale(1.9); opacity: 0; } }
  .hero-copy { position: relative; margin-top: 28px; width: 100%; }
  .h1 { font-weight: 700; letter-spacing: -0.05em; line-height: .96; font-size: clamp(46px, 13.5vw, 120px); }
  .h1 em { font-family: var(--font-serif); font-style: italic; font-weight: 400; color: var(--mute); letter-spacing: -0.02em; }
  .cta { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 26px; }
  .meta { margin-top: 36px; width: 100%; display: grid; gap: 6px; font-size: 12px; letter-spacing: .04em; color: var(--mute); text-transform: uppercase; }
  @media (min-width: 1024px) {
    .hero { display: block; padding: 6svh var(--gutter) 0; }
    .stage { height: min(94svh, 1040px); margin: 0 auto; }
    .ghost { top: 52%; }
    .hero-copy { position: absolute; left: var(--gutter); bottom: clamp(48px, 9svh, 110px); width: auto; margin: 0; }
    .h1 { font-size: clamp(52px, 5.4vw, 96px); }
    .meta { position: absolute; right: var(--gutter); bottom: clamp(48px, 9svh, 110px); width: auto; margin: 0; text-align: right; }
    .snd { right: 14%; }
  }
  @media (prefers-reduced-motion: reduce) { .snd.ping::after { animation: none; } }
}`}</style>
    </section>
  );
}
