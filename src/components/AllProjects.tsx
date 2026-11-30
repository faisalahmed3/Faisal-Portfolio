"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PROJECTS } from "@/lib/data";
import { ScrollProvider } from "@/lib/scroll";
import { Navigation } from "./Navigation";
import { RevealObserver, iv } from "./ui/Reveal";
import { TechLogo } from "./ui/TechLogo";
import { Footer } from "./sections/Contact";

export function AllProjects() {
  const [tech, setTech] = useState<string | null>(null);

  // filter chips are built from whatever technologies the projects actually use
  const techs = useMemo(() => {
    const m = new Map<string, string>();
    PROJECTS.forEach((p) => p.tech.forEach((t) => m.set(t.id, t.label)));
    return [...m.entries()];
  }, []);
  const shown = PROJECTS.filter((p) => !tech || p.tech.some((t) => t.id === tech));

  return (
    <ScrollProvider>
      <RevealObserver />
      <a href="#list" className="skip">
        Skip to projects
      </a>
      <Navigation subpage />
      <main>
        <section className="section ap" aria-labelledby="ap-h">
          <div className="wrap">
            <Link href="/#work" className="back mono rv">
              <span aria-hidden>←</span> Back to home
            </Link>
            <p className="tag rv" style={iv(1)}>
              <b>Archive</b>
              <span aria-hidden>—</span>
              <span>{String(PROJECTS.length).padStart(2, "0")} projects</span>
            </p>
            <h1 className="h2" id="ap-h">
              <span className="rv-mask" style={iv(1)}>
                <span>
                  All <em>projects.</em>
                </span>
              </span>
            </h1>

            <div className="chips rv" style={iv(2)} role="group" aria-label="Filter projects by technology">
              <button type="button" className="chip" aria-pressed={tech === null} onClick={() => setTech(null)}>
                All <span className="mono">{PROJECTS.length}</span>
              </button>
              {techs.map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className="chip"
                  aria-pressed={tech === id}
                  onClick={() => setTech(tech === id ? null : id)}
                >
                  <TechLogo id={id} size={14} />
                  {label}
                </button>
              ))}
            </div>

            <ol className="plist" id="list">
              {shown.map((p, i) => (
                <li key={p.id} className="pcard rv" style={iv(i % 2)}>
                  <div className="pc-top">
                    <span className="mono pc-n">{String(PROJECTS.indexOf(p) + 1).padStart(2, "0")}</span>
                    <span className="mono pc-meta">
                      {p.year && <i>{p.year}</i>}
                      {p.featured && <i className="ft">Featured</i>}
                    </span>
                  </div>
                  <h2 className="pc-t">{p.title}</h2>
                  <p className="mono pc-k">{p.kicker}</p>
                  <p className="pc-d">{p.description}</p>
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
                </li>
              ))}
            </ol>
            {shown.length === 0 && <p className="empty">No projects use that technology yet.</p>}
          </div>

          <style>{`
@layer components {
  .ap { padding-top: clamp(120px, 18vh, 190px); }
  .ap .back { display: inline-flex; gap: 8px; margin-bottom: 40px; font-size: 12px; letter-spacing: .06em; text-transform: uppercase; color: var(--mute); transition: color .4s; }
  .ap .back:hover { color: var(--ink); }
  .ap .chips { margin-top: 44px; }
  .plist { margin-top: 36px; display: grid; gap: 16px; grid-template-columns: minmax(0,1fr); }
  .pcard { display: flex; flex-direction: column; border-radius: 28px; background: var(--card); box-shadow: var(--hair); padding: 28px 28px 30px; transition: box-shadow .6s var(--ease), translate .6s var(--ease), opacity 1s var(--ease), transform 1s var(--ease); }
  .pcard:hover { box-shadow: var(--hair), var(--lift); translate: 0 -4px; }
  .pc-top { display: flex; justify-content: space-between; align-items: center; }
  .pc-n { font-size: 12px; color: var(--mute); }
  .pc-meta { display: flex; gap: 6px; }
  .pc-meta i { font-style: normal; font-size: 10px; letter-spacing: .06em; text-transform: uppercase; padding: 3px 9px; border-radius: 99px; box-shadow: inset 0 0 0 1px var(--line); color: var(--mute); }
  .pc-meta i.ft { background: var(--ink); color: #fff; box-shadow: none; }
  .pc-t { margin-top: 22px; font-size: clamp(30px, 3.6vw, 46px); font-weight: 700; letter-spacing: -0.045em; line-height: 1; }
  .pc-k { margin-top: 10px; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--mute); }
  .pc-d { margin-top: 16px; font-size: 15px; line-height: 1.5; color: var(--ink-2); }
  .pcard .tech { margin-top: 18px; display: flex; flex-wrap: wrap; gap: 6px; }
  .pcard .tech li { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 11px 0 8px; border-radius: 999px; font-size: 12px; font-weight: 500; box-shadow: inset 0 0 0 1px rgba(13,13,13,.14); }
  .pcard .acts { margin-top: auto; padding-top: 24px; display: flex; flex-wrap: wrap; gap: 8px; }
  .pcard .acts .btn { height: 42px; padding: 0 18px; font-size: 14px; }
  .empty { margin-top: 32px; color: var(--mute); }
  @media (min-width: 840px) { .plist { grid-template-columns: repeat(2, minmax(0,1fr)); gap: 20px; } }
  @media (prefers-reduced-motion: reduce) { .pcard { transition: none; } .pcard:hover { translate: none; } }
}`}</style>
        </section>
      </main>
      <Footer />
    </ScrollProvider>
  );
}