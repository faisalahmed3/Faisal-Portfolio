"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/hooks";

/** deterministic barcode widths derived from the name */
function useBars(seed: string) {
  return useMemo(() => {
    const out: { x: number; w: number }[] = [];
    let x = 0;
    let h = 7;
    for (let i = 0; x < 118; i++) {
      h = (h * 31 + seed.charCodeAt(i % seed.length) + i) % 97;
      const w = 1 + (h % 3);
      if (i % 2 === 0) out.push({ x, w });
      x += w + 1;
    }
    return out;
  }, [seed]);
}

const BACK_LINES = [
  PROFILE.role,
  `${PROFILE.degree}, ${PROFILE.school} (${PROFILE.years})`,
  "MERN Stack Developer intern at NexGenix, CUET ITBI",
  "Aspire Internship, Agri-Shield, Savorly",
  "Dean's List (Summer 2024) · Intern of the Month (Dec 2025)",
];

export function IdCard() {
  const group = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const lastType = useRef("mouse");
  const bars = useBars(PROFILE.name);

  /* damped pendulum: pointer velocity -> angle, spring back, plus a faint idle sway */
  useEffect(() => {
    const g = group.current;
    if (!g || prefersReducedMotion()) return;
    let theta = 0;
    let omega = 0;
    let raf = 0;
    let last = performance.now();
    let lx: number | null = null;
    let lt = 0;
    let running = false;

    const tick = (t: number) => {
      const dt = Math.min(0.033, (t - last) / 1000);
      last = t;
      const idle = Math.sin(t / 1700) * 0.9 + Math.sin(t / 2900) * 0.5;
      const k = 38;
      const c = 2.6;
      omega += (-k * (theta - idle) - c * omega) * dt;
      theta = Math.max(-22, Math.min(22, theta + omega * dt));
      g.style.transform = `rotate(${theta.toFixed(3)}deg)`;
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const onMove = (e: PointerEvent) => {
      if (lx !== null) {
        const dt = Math.max(8, e.timeStamp - lt);
        omega += ((e.clientX - lx) / dt) * 9;
      }
      lx = e.clientX;
      lt = e.timeStamp;
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0.05 });
    io.observe(g);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io.disconnect();
      stop();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const toggle = () => setFlipped((f) => !f);

  return (
    <div className="lan">
      <div className="swing" ref={group}>
        <div className="strap" aria-hidden>
          <div className="strap-run">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i}>
                {PROFILE.name.toUpperCase()} · {PROFILE.role.toUpperCase()} ·
              </span>
            ))}
          </div>
        </div>
        <div className="clip" aria-hidden>
          <i />
        </div>

        <div className="persp">
          <div
            className={`idc ${flipped ? "flipped" : ""}`}
            role="button"
            tabIndex={0}
            aria-pressed={flipped}
            aria-label={`Developer ID card for ${PROFILE.name}. Press to flip.`}
            onPointerDown={(e) => (lastType.current = e.pointerType)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setFlipped(true)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setFlipped(false)}
            onClick={() => lastType.current !== "mouse" && toggle()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggle();
              }
            }}
          >
            {/* front */}
            <div className="face front" aria-hidden={flipped}>
              <div className="band">
                <i className="slot" />
                <span className="mono">DEVELOPER ID</span>
              </div>
              <div className="ring">
                <div className="photo">
                  <img src="/portrait-bust.webp" alt={`Portrait of ${PROFILE.name}`} width={128} height={156} />
                </div>
              </div>
              <h3 className="id-nm">{PROFILE.name}</h3>
              <p className="id-rl">{PROFILE.role}</p>
              <dl className="rows mono">
                <div>
                  <dt>Univ.</dt>
                  <dd>{PROFILE.school}</dd>
                </div>
                <div>
                  <dt>Dept.</dt>
                  <dd>{PROFILE.dept}</dd>
                </div>
                <div>
                  <dt>Valid till</dt>
                  <dd>{PROFILE.validTill}</dd>
                </div>
              </dl>
              <div className="id-foot">
                <svg viewBox="0 0 120 28" width="120" height="28" aria-hidden>
                  {bars.map((b, i) => (
                    <rect key={i} x={b.x} y="0" width={b.w} height="28" fill={i % 3 ? "#0d0d0d" : "#5a5a5a"} />
                  ))}
                </svg>
                <span className="holo mono" aria-hidden>
                  {PROFILE.initials}
                </span>
              </div>
            </div>

            {/* back */}
            <div className="face back" aria-hidden={!flipped}>
              <p className="mono bk">What I am</p>
              <ul>
                {BACK_LINES.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <p className="sig">{PROFILE.name}</p>
              <p className="mono found">
                If found, say hello · <span>{PROFILE.email}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
@layer components {
  .lan { position: relative; display: flex; justify-content: center; height: 100%; }
  .swing { position: relative; display: flex; flex-direction: column; align-items: center; transform-origin: 50% 0; will-change: transform; }
  .strap { position: relative; width: 30px; height: var(--strap, 200px); overflow: hidden; background: var(--ink); color: #fff; border-radius: 0 0 3px 3px; box-shadow: 1px 0 0 rgba(255,255,255,.12) inset, -1px 0 0 rgba(255,255,255,.12) inset; }
  .strap-run { display: flex; flex-direction: column; animation: strap 14s linear infinite; }
  .strap-run span { writing-mode: vertical-rl; font-family: var(--font-mono); font-size: 9px; letter-spacing: .22em; padding: 14px 0; text-align: center; align-self: center; white-space: nowrap; }
  @keyframes strap { to { transform: translateY(-50%); } }
  .clip { position: relative; z-index: 2; margin-top: -2px; width: 26px; height: 30px; background: linear-gradient(90deg, #8d8d8d, #e6e6e6 40%, #9a9a9a 60%, #cfcfcf); border-radius: 4px 4px 9px 9px; display: grid; place-items: end center; padding-bottom: 5px; box-shadow: 0 2px 6px rgba(0,0,0,.25); }
  .clip i { width: 10px; height: 10px; border-radius: 50%; background: #3a3a3a; box-shadow: inset 0 1px 2px rgba(0,0,0,.6); }
  .persp { perspective: 1400px; margin-top: -10px; }
  .idc { position: relative; width: 300px; height: 404px; transform-style: preserve-3d; transition: transform 1s var(--ease); cursor: pointer; outline-offset: 8px; border-radius: 24px; }
  .idc.flipped { transform: rotateY(180deg); }
  .face { position: absolute; inset: 0; border-radius: 24px; background: var(--card); box-shadow: var(--hair), 0 50px 80px -34px rgba(13,13,13,.4), 0 12px 24px -12px rgba(13,13,13,.18); backface-visibility: hidden; -webkit-backface-visibility: hidden; overflow: hidden; display: flex; flex-direction: column; align-items: center; }
  .back { transform: rotateY(180deg); align-items: flex-start; padding: 28px 26px; }
  .band { position: relative; width: 100%; height: 48px; background: var(--ink); color: #fff; display: grid; place-items: center; font-size: 11px; letter-spacing: .3em; }
  .band .slot { position: absolute; top: 9px; left: 50%; translate: -50% 0; width: 44px; height: 7px; border-radius: 99px; background: var(--card); box-shadow: inset 0 1px 2px rgba(0,0,0,.5); }
  .band .mono { margin-top: 12px; }
  .ring { margin-top: 16px; padding: 6px; border-radius: 26px; background: linear-gradient(145deg, #ededed, #9b9b9b 55%, #dcdcdc); box-shadow: 0 0 0 9px rgba(13,13,13,.035), 0 18px 34px -14px rgba(13,13,13,.4); }
  .photo { width: 128px; height: 156px; border-radius: 20px; overflow: hidden; background: #fff; }
  .photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 10%; transition: transform 1.2s var(--ease); }
  .idc:hover .photo img { transform: scale(1.07); }
  .id-nm { margin-top: 20px; font-size: 22px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.05; }
  .id-rl { font-size: 13px; color: var(--mute); margin-top: 3px; }
  .rows { width: calc(100% - 52px); margin-top: 11px; font-size: 10.5px; }
  .rows div { display: flex; justify-content: space-between; gap: 10px; padding: 4px 0; border-top: 1px solid var(--line); }
  .rows dt { color: var(--mute); text-transform: uppercase; letter-spacing: .08em; }
  .rows dd { color: var(--ink); text-align: right; }
  .id-foot { width: calc(100% - 52px); margin-top: auto; margin-bottom: 14px; display: flex; align-items: center; justify-content: space-between; }
  .holo { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; font-size: 10px; font-weight: 600; color: #fff; background: conic-gradient(from 0deg, #bdbdbd, #6b6b6b, #e8e8e8, #8a8a8a, #cfcfcf, #5e5e5e, #bdbdbd); box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.6), 0 2px 6px rgba(0,0,0,.25); transition: transform 1.2s var(--ease); }
  .idc:hover .holo { transform: rotate(180deg); }
  .bk { font-size: 11px; letter-spacing: .24em; text-transform: uppercase; color: var(--mute); }
  .back ul { margin-top: 16px; display: grid; gap: 10px; font-size: 13.5px; line-height: 1.35; }
  .back li { padding-left: 14px; position: relative; }
  .back li::before { content: ""; position: absolute; left: 0; top: .55em; width: 5px; height: 5px; border-radius: 50%; background: var(--ink); }
  .sig { margin-top: auto; font-family: var(--font-serif); font-style: italic; font-size: 32px; line-height: 1; letter-spacing: -0.01em; }
  .found { margin-top: 12px; font-size: 10px; color: var(--mute); line-height: 1.5; }
  .found span { color: var(--ink); overflow-wrap: anywhere; }
  @media (max-width: 1023px) { .lan { height: auto; --strap: 90px; } }
  @media (prefers-reduced-motion: reduce) { .strap-run { animation: none; } .idc { transition: none; } }
}`}</style>
    </div>
  );
}
