
"use client";

import { useCallback, useRef } from "react";
import { EXPERIENCE } from "@/lib/data";
import { readingLine, useScrollProgress } from "@/lib/hooks";
import { scrollToTarget } from "@/lib/scroll";
import { SectionHead } from "../ui/SectionHead";
import { iv } from "../ui/Reveal";

export function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const spine = useRef<HTMLSpanElement>(null);

  // The spine is drawn by scroll progress; stops light up as it reaches them.
  const onProgress = useCallback((p: number) => {
    const ol = list.current;
    if (!ol) return;
    if (spine.current) spine.current.style.transform = `scaleY(${p})`;
    const y = p * ol.clientHeight;
    ol.querySelectorAll<HTMLElement>(".stop").forEach((li) => {
      li.classList.toggle("lit", li.offsetTop + 14 <= y);
    });
  }, []);
  useScrollProgress(list, onProgress, readingLine);

  return (
    <section id="experience" className="section exp" aria-labelledby="exp-h">
      <div className="wrap exp-grid">
        <div className="exp-l">
          <SectionHead n="05" label="Experience" lead="The path" accent="so far." id="exp-h" />
          <p className="legend mono rv" style={iv(2)}>
            Education · Experience · Community
          </p>
        </div>

        <ol className="path" ref={list}>
          <span className="x-rail" aria-hidden />
          <span className="x-spine" ref={spine} aria-hidden />
          {EXPERIENCE.map((s) => (
            <li key={s.id} className="stop">
              <span className="dot" aria-hidden />
              <div className="yr mono">
                {s.year} <i>{s.kind}</i>
              </div>
              <div className="sc">
                <h3>{s.title}</h3>
                <p className="pl">{s.place}</p>
                <p className="dt">{s.detail}</p>
              </div>
            </li>
          ))}
          <li className="stop nx">
            <span className="dot" aria-hidden />
            <div className="dash">
              <p className="mono">Next</p>
              <h3>
                Your <em>team?</em>
              </h3>
              <a
                href="#contact"
                className="btn btn-ghost"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("contact");
                }}
              >
                Say hello <span aria-hidden>→</span>
              </a>
            </div>
          </li>
        </ol>
      </div>

      <style>{`
@layer components {
  .exp-grid { display: grid; gap: 56px; grid-template-columns: minmax(0,1fr); align-items: start; }
  .exp .legend { margin-top: 24px; font-size: 12px; letter-spacing: .06em; text-transform: uppercase; color: var(--mute); }
  .path { position: relative; padding-left: 38px; }
  .x-rail, .x-spine { position: absolute; left: 6px; top: 8px; bottom: 8px; width: 2px; border-radius: 2px; }
  .x-rail { background: var(--line); }
  .x-spine { background: var(--ink); transform: scaleY(0); transform-origin: 50% 0; will-change: transform; }
  .stop { position: relative; padding-bottom: 52px; }
  .stop:last-child { padding-bottom: 0; }
  .dot { position: absolute; left: -38px; top: 4px; width: 14px; height: 14px; border-radius: 50%; background: var(--paper); box-shadow: inset 0 0 0 2px var(--faint); transition: background .6s var(--ease), box-shadow .6s var(--ease), transform .6s var(--ease); }
  .stop.lit .dot { background: var(--ink); box-shadow: 0 0 0 5px rgba(13,13,13,.1); transform: scale(1.1); }
  .yr { font-size: 12px; letter-spacing: .06em; text-transform: uppercase; color: var(--mute); transition: color .6s; }
  .yr i { font-style: normal; margin-left: 10px; padding: 2px 8px; border-radius: 99px; box-shadow: inset 0 0 0 1px var(--line); font-size: 10px; }
  .stop.lit .yr { color: var(--ink); }
  .sc { margin-top: 10px; opacity: .38; transform: translateY(8px); transition: opacity .8s var(--ease), transform .8s var(--ease); }
  .stop.lit .sc { opacity: 1; transform: none; }
  .sc h3 { font-size: clamp(22px, 2.4vw, 32px); font-weight: 700; letter-spacing: -0.04em; line-height: 1.1; }
  .sc .pl { margin-top: 6px; font-size: 16px; color: var(--ink-2); }
  .sc .dt { margin-top: 10px; font-size: 15px; color: var(--mute); max-width: 60ch; white-space: pre-line; }
  .dash { border: 1.5px dashed rgba(13,13,13,.3); border-radius: 24px; padding: 26px 28px 30px; }
  .dash .mono { font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--mute); }
  .dash h3 { margin: 6px 0 18px; font-size: clamp(30px, 3.4vw, 46px); font-weight: 700; letter-spacing: -0.045em; line-height: 1; }
  .dash h3 em { font-family: var(--font-serif); font-style: italic; font-weight: 400; color: var(--mute); }
  @media (min-width: 960px) {
    .exp-grid { grid-template-columns: minmax(0,5fr) minmax(0,7fr); gap: 72px; }
    .exp-l { position: sticky; top: 120px; }
  }
  @media (prefers-reduced-motion: reduce) { .sc { opacity: 1; transform: none; } .x-spine { transition: none; } }
}`}</style>
    </section>
  );
}
