"use client";

import { useState } from "react";
import Link from "next/link";
import { FEATURED_PROJECTS, type Project } from "@/lib/data";
import { SectionHead } from "../ui/SectionHead";
import { TechLogo } from "../ui/TechLogo";
import { iv } from "../ui/Reveal";

const Bar = ({ w = "100%", h = 8, dark = false }: { w?: string; h?: number; dark?: boolean }) => (
  <i className={`b ${dark ? "d" : ""}`} style={{ width: w, height: h }} />
);

/** Grayscale, hand-built stand-ins that hint at what each product does. */
function Mock({ kind }: { kind: NonNullable<Project["mock"]> }) {
  if (kind === "aspire")
    return (
      <div className="mk">
        <div className="mk-bar">
          <span className="mk-logo" />
          <Bar w="18%" />
          <Bar w="14%" />
          <Bar w="14%" />
          <span className="mk-pill" />
        </div>
        <div className="mk-hero">
          <Bar w="62%" h={16} dark />
          <Bar w="44%" h={16} dark />
          <Bar w="70%" />
          <span className="mk-pill big" />
        </div>
        <div className="mk-cards c3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="mk-card">
              <span className="mk-chip">{["Program", "Events", "Apply"][i]}</span>
              <Bar w="80%" />
              <Bar w="55%" />
            </div>
          ))}
        </div>
      </div>
    );
  if (kind === "agri")
    return (
      <div className="mk">
        <div className="mk-bar">
          <span className="mk-logo" />
          <Bar w="22%" />
          <span className="mk-avatar" />
        </div>
        <div className="mk-row2">
          <div className="mk-card wx">
            <span className="mk-sun" />
            <Bar w="46%" h={12} dark />
            <div className="mk-days">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="mk-day" />
              ))}
            </div>
            <span className="mk-lbl">Weather</span>
          </div>
          <div className="mk-card crops">
            <span className="mk-lbl">Crops</span>
            {[72, 48, 88].map((w, i) => (
              <div key={i} className="mk-crop">
                <span className="mk-dot" />
                <div className="mk-track">
                  <span style={{ width: `${w}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mk-card chart">
          <span className="mk-lbl">Analytics</span>
          <div className="mk-bars">
            {[40, 62, 34, 78, 52, 90, 66].map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    );
  return (
    <div className="mk">
      <div className="mk-bar">
        <span className="mk-logo" />
        <Bar w="30%" h={14} />
        <span className="mk-avatar" />
      </div>
      <div className="mk-chips">
        {["All", "Mine", "Liked"].map((c, i) => (
          <span key={c} className={`mk-chip ${i === 0 ? "on" : ""}`}>
            {c}
          </span>
        ))}
      </div>
      <div className="mk-cards c2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="mk-card rc">
            <span className="mk-img" />
            <Bar w="76%" />
            <div className="mk-foot">
              <Bar w="34%" h={6} />
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden>
                <path
                  d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.9a4.3 4.3 0 0 1 7.5 2.6c0 5.4-7.5 10-7.5 10z"
                  fill={i === 1 ? "#0d0d0d" : "none"}
                  stroke="#0d0d0d"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Work() {
  const [open, setOpen] = useState(0);

  return (
    <section id="work" className="section work" aria-labelledby="work-h">
      <div className="wrap">
        <SectionHead n="03" label="Featured work" lead="Things I’ve" accent="built." id="work-h" />

        <div className="gal rv" style={{ ...iv(2), ["--n" as string]: FEATURED_PROJECTS.length }}>
          {FEATURED_PROJECTS.map((p, i) => {
            const num = String(i + 1).padStart(2, "0");
            const isOpen = open === i;
            return (
              <article
                key={p.id}
                className={`pn ${isOpen ? "open" : ""}`}
                onMouseEnter={(e) => e.nativeEvent instanceof MouseEvent && setOpen(i)}
                aria-label={`${p.title} — ${p.kicker}`}
              >
                <button
                  type="button"
                  className="spine"
                  aria-expanded={isOpen}
                  aria-label={`${isOpen ? "Showing" : "Show"} project ${num}: ${p.title}`}
                  tabIndex={isOpen ? -1 : 0}
                  onClick={() => setOpen(i)}
                  onFocus={() => setOpen(i)}
                >
                  <span className="mono sp-n">{num}</span>
                  <span className="sp-t">{p.title}</span>
                  <span className="sp-plus" aria-hidden>
                    +
                  </span>
                </button>

                <div className="ow">
                  <div className="open-in" inert={!isOpen}>
                    <div className="txt">
                      <p className="mono kick">
                        {num} — {p.kicker}
                      </p>
                      <h3 className="ttl">{p.title}</h3>
                      <p className="desc">{p.description}</p>
                      <ul className="feat">
                        {p.features.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                      <ul className="tech" aria-label="Technologies">
                        {p.tech.map((t) => (
                          <li key={t.label}>
                            <TechLogo id={t.id} size={14} />
                            {t.label}
                          </li>
                        ))}
                      </ul>
                      <div className="acts">
                        {p.github?.map((g, gi) => (
                          <a
                            key={g.href}
                            className={`btn ${gi === 0 ? "btn-primary" : "btn-ghost"}`}
                            href={g.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {g.label} <span aria-hidden>↗</span>
                          </a>
                        ))}
                        {p.live && (
                          <a
                            className={`btn ${p.github ? "btn-ghost" : "btn-primary"}`}
                            href={p.live}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Live site <span aria-hidden>↗</span>
                          </a>
                        )}
                      </div>
                    </div>
                    <figure className="ui">
                      {p.mock && <Mock kind={p.mock} />}
                      <figcaption className="mono">Illustrative UI</figcaption>
                    </figure>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="all-row rv" style={iv(3)}>
          <p className="mono">Showing {FEATURED_PROJECTS.length} featured projects</p>
          <Link href="/projects" className="btn btn-primary">
            View all projects <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      <style>{`
@layer components {
  .all-row { margin-top: 28px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
  .all-row .mono { font-size: 12px; letter-spacing: .06em; text-transform: uppercase; color: var(--mute); }
  .gal { margin-top: 56px; display: flex; flex-direction: column; gap: 12px; container-type: inline-size; }
  .pn { position: relative; border-radius: 28px; background: var(--card); box-shadow: var(--hair); overflow: hidden; transition: box-shadow .7s var(--ease); }
  .pn.open { box-shadow: var(--hair), var(--lift); }
  .spine { display: flex; align-items: center; justify-content: space-between; gap: 16px; width: 100%; height: 76px; padding: 0 22px; text-align: left; }
  .sp-t { flex: 1; font-size: 20px; font-weight: 600; letter-spacing: -0.03em; }
  .sp-n { font-size: 12px; color: var(--mute); }
  .sp-plus { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; font-size: 20px; line-height: 1; box-shadow: inset 0 0 0 1px rgba(13,13,13,.2); transition: transform .6s var(--ease), background .4s, color .4s; }
  .spine:hover .sp-plus { transform: rotate(90deg); background: var(--ink); color: #fff; }
  .pn.open .sp-plus { transform: rotate(45deg); }
  .ow { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .9s var(--ease); }
  .pn.open .ow { grid-template-rows: 1fr; }
  .open-in { min-height: 0; overflow: hidden; display: grid; grid-template-columns: minmax(0,1fr); gap: 24px; padding: 0 22px; }
  .pn.open .open-in { padding-bottom: 24px; }
  .txt { min-width: 0; }
  .kick { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--mute); }
  .ttl { margin-top: 10px; font-size: clamp(32px, 8vw, 52px); font-weight: 700; letter-spacing: -0.045em; line-height: .98; }
  .desc { margin-top: 14px; font-size: 15px; line-height: 1.5; color: var(--ink-2); }
  .feat { margin-top: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 7px 16px; font-size: 13px; color: var(--ink-2); }
  .feat li { position: relative; padding-left: 15px; line-height: 1.3; }
  .feat li::before { content: ""; position: absolute; left: 0; top: .5em; width: 6px; height: 1.5px; background: var(--ink); }
  .tech { margin-top: 16px; display: flex; flex-wrap: wrap; gap: 6px; }
  .tech li { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 11px 0 8px; border-radius: 999px; font-size: 12px; font-weight: 500; box-shadow: inset 0 0 0 1px rgba(13,13,13,.14); }
  .acts { margin-top: 18px; display: flex; flex-wrap: wrap; gap: 8px; }
  .acts .btn { height: 42px; padding: 0 18px; font-size: 14px; }
  .ui { position: relative; min-width: 0; border-radius: 20px; background: var(--paper); box-shadow: var(--hair); padding: 14px; display: flex; flex-direction: column; gap: 10px; }
  .ui figcaption { font-size: 10px; letter-spacing: .1em; text-transform: uppercase; color: var(--faint); text-align: right; }
  /* mock primitives */
  .mk { display: flex; flex-direction: column; gap: 10px; flex: 1; min-height: 0; }
  .b { display: block; border-radius: 99px; background: #e0ddd6; flex: none; }
  .b.d { background: #0d0d0d; }
  .mk-bar { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 12px; background: #fff; box-shadow: var(--hair); }
  .mk-logo { width: 18px; height: 18px; border-radius: 50%; background: var(--ink); flex: none; }
  .mk-pill { margin-left: auto; width: 46px; height: 16px; border-radius: 99px; background: var(--ink); }
  .mk-pill.big { margin: 6px 0 0; width: 92px; height: 26px; }
  .mk-avatar { margin-left: auto; width: 20px; height: 20px; border-radius: 50%; background: #cfccc5; }
  .mk-hero { padding: 18px 16px; border-radius: 14px; background: #fff; box-shadow: var(--hair); display: flex; flex-direction: column; gap: 8px; }
  .mk-cards { display: grid; gap: 10px; }
  .mk-cards.c3 { grid-template-columns: repeat(3, minmax(0,1fr)); }
  .mk-cards.c2 { grid-template-columns: repeat(2, minmax(0,1fr)); }
  .mk-card { border-radius: 12px; background: #fff; box-shadow: var(--hair); padding: 10px; display: flex; flex-direction: column; gap: 7px; min-width: 0; }
  .mk-chip { align-self: flex-start; font-family: var(--font-mono); font-size: 9px; padding: 3px 8px; border-radius: 99px; box-shadow: inset 0 0 0 1px rgba(13,13,13,.18); background: #fff; }
  .mk-chip.on { background: var(--ink); color: #fff; box-shadow: none; }
  .mk-chips { display: flex; gap: 6px; }
  .mk-lbl { font-family: var(--font-mono); font-size: 9px; letter-spacing: .08em; text-transform: uppercase; color: var(--mute); }
  .mk-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .wx { gap: 9px; }
  .mk-sun { width: 30px; height: 30px; border-radius: 50%; box-shadow: inset 0 0 0 2px var(--ink); }
  .mk-days { display: flex; gap: 5px; }
  .mk-day { flex: 1; height: 26px; border-radius: 7px; background: #ece9e3; }
  .mk-crop { display: flex; align-items: center; gap: 8px; }
  .mk-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--ink); flex: none; }
  .mk-track { flex: 1; height: 7px; border-radius: 99px; background: #e8e5df; overflow: hidden; }
  .mk-track span { display: block; height: 100%; background: var(--ink); border-radius: 99px; }
  .chart { flex: 1; min-height: 70px; }
  .mk-bars { flex: 1; display: flex; align-items: flex-end; gap: 6px; }
  .mk-bars span { flex: 1; background: #d8d4cc; border-radius: 5px 5px 2px 2px; }
  .mk-bars span:nth-child(6) { background: var(--ink); }
  .rc { gap: 8px; }
  .mk-img { height: 54px; border-radius: 8px; background: repeating-linear-gradient(135deg, #ece9e3 0 6px, #e4e1da 6px 12px); }
  .mk-foot { display: flex; align-items: center; justify-content: space-between; }

  @media (min-width: 900px) {
    .gal { flex-direction: row; gap: 12px; height: min(78svh, 600px); min-height: 520px; }
    .pn { flex: 1 1 0; min-width: 76px; transition: flex-grow .9s var(--ease), box-shadow .7s var(--ease); }
    .pn.open { flex-grow: 8; }
    .spine { position: absolute; inset: 0; height: auto; flex-direction: column; justify-content: space-between; align-items: center; padding: 22px 0; transition: opacity .4s var(--ease); }
    .pn.open .spine { opacity: 0; pointer-events: none; }
    .sp-t { flex: none; writing-mode: vertical-rl; rotate: 180deg; font-size: 22px; white-space: nowrap; }
    .sp-n { order: -1; }
    .ow { position: absolute; inset: 0 auto 0 0; width: calc((100cqw - (var(--n) - 1) * 12px) * 8 / (8 + var(--n) - 1)); display: block; transition: none; pointer-events: none; }
    .pn.open .ow { pointer-events: auto; }
    .open-in { height: 100%; overflow: hidden; grid-template-columns: minmax(0,1.08fr) minmax(0,1fr); gap: 26px; padding: 34px 34px; opacity: 0; visibility: hidden; transition: opacity .45s var(--ease), visibility 0s .45s; }
    .pn.open .open-in { padding-bottom: 34px; opacity: 1; visibility: visible; transition: opacity .8s var(--ease) .3s, visibility 0s; }
    .txt { display: flex; flex-direction: column; justify-content: center; }
    .ttl { font-size: clamp(30px, 3.6vw, 52px); }
    .ui { clip-path: inset(0 0 0 100% round 20px); transition: clip-path 1.1s var(--ease) .35s; }
    .pn.open .ui { clip-path: inset(0 0 0 0 round 20px); }
  }
  @media (prefers-reduced-motion: reduce) {
    .pn, .ow, .open-in, .ui { transition: none !important; }
  }
}`}</style>
    </section>
  );
}