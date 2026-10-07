"use client";

import { useRef, useState } from "react";
import { FAMILIES, type Family, PROJECTS, SKILLS } from "@/lib/data";
import { useInView } from "@/lib/hooks";
import { SectionHead } from "../ui/SectionHead";
import { TechLogo } from "../ui/TechLogo";
import { iv } from "../ui/Reveal";

const FAM_SHORT: Record<Family, string> = {
  Languages: "Lang",
  Frontend: "Front",
  "Backend & Data": "Back",
  Tools: "Tool",
  Concepts: "Core",
};

export function Skills() {
  const [filter, setFilter] = useState<Family | null>(null);
  const [sel, setSel] = useState("react");
  const gridRef = useRef<HTMLOListElement>(null);
  const go = useInView(gridRef, { threshold: 0.12 });

  const cur = SKILLS.find((s) => s.id === sel) ?? SKILLS[0];
  const usedIn = PROJECTS.filter((p) => p.tech.some((t) => t.id === cur.id));

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-h">
      <div className="wrap">
        <SectionHead n="02" label="Skills" lead="The periodic table of" accent="my stack." id="skills-h" />

        <div className="chips rv" style={iv(2)} role="group" aria-label="Filter skills by family">
          <button type="button" className="chip" aria-pressed={filter === null} onClick={() => setFilter(null)}>
            All <span className="mono">{SKILLS.length}</span>
          </button>
          {FAMILIES.map((f) => (
            <button
              key={f}
              type="button"
              className="chip"
              aria-pressed={filter === f}
              onClick={() => setFilter(filter === f ? null : f)}
            >
              {f} <span className="mono">{SKILLS.filter((s) => s.family === f).length}</span>
            </button>
          ))}
        </div>

        <div className="pt-wrap">
          <ol className={`pt ${go ? "go" : ""}`} ref={gridRef} aria-label="Skills">
            {SKILLS.map((s, i) => {
              const dim = filter !== null && s.family !== filter;
              return (
                <li
                  key={s.id}
                  style={
                    {
                      "--r8": Math.floor(i / 8),
                      "--c8": i % 8,
                      "--r4": Math.floor(i / 4),
                      "--c4": i % 4,
                    } as React.CSSProperties
                  }
                >
                  <button
                    type="button"
                    className={`tile ${sel === s.id ? "sel" : ""} ${dim ? "dim" : ""}`}
                    aria-label={`${s.name}, ${s.family}, element ${s.n}`}
                    aria-pressed={sel === s.id}
                    onMouseEnter={() => setSel(s.id)}
                    onFocus={() => setSel(s.id)}
                    onClick={() => setSel(s.id)}
                  >
                    <span className="n mono">{String(s.n).padStart(2, "0")}</span>
                    <span className="fam mono">{FAM_SHORT[s.family]}</span>
                    <span className="sym">{s.symbol}</span>
                    <span className="nm">{s.name}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <aside className="insp" aria-live="polite" aria-label="Selected skill">
            <div className="insp-logo" key={cur.id}>
              <TechLogo id={cur.id} size={150} glow />
            </div>
            <p className="mono insp-k">
              № {String(cur.n).padStart(2, "0")} · {cur.family}
            </p>
            <h3 className="insp-n">{cur.name}</h3>
            <div className="insp-u">
              {usedIn.length ? (
                <>
                  <p className="mono insp-k">Used in</p>
                  <ul>
                    {usedIn.map((p) => (
                      <li key={p.id}>{p.title}</li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="insp-none">Listed under {cur.family.toLowerCase()} in the résumé.</p>
              )}
            </div>
          </aside>
        </div>
      </div>

      <style>{`
@layer components {
  .chips { margin-top: 44px; display: flex; flex-wrap: wrap; gap: 8px; }
  .chip { height: 38px; padding: 0 16px; border-radius: 999px; font-size: 14px; font-weight: 500; display: inline-flex; align-items: center; gap: 8px; box-shadow: inset 0 0 0 1px rgba(13,13,13,.16); transition: background .5s var(--ease), color .5s var(--ease), box-shadow .5s var(--ease); }
  .chip .mono { font-size: 10px; color: var(--mute); transition: color .5s var(--ease); }
  .chip:hover { box-shadow: inset 0 0 0 1px var(--ink); }
  .chip[aria-pressed="true"] { background: var(--ink); color: #fff; box-shadow: inset 0 0 0 1px var(--ink); }
  .chip[aria-pressed="true"] .mono { color: rgba(255,255,255,.65); }
  .pt-wrap { margin-top: 28px; display: grid; gap: 28px; grid-template-columns: minmax(0,1fr); align-items: start; }
  .pt { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 8px; }
  .pt li { --d: calc((var(--r4) + var(--c4)) * 40ms); }
  .tile { position: relative; width: 100%; aspect-ratio: 1 / 1.08; border-radius: 16px; background: var(--card); box-shadow: var(--hair); display: grid; grid-template-rows: auto 1fr auto; justify-items: center; align-items: center; padding: 8px 6px 9px; text-align: center; opacity: 0; transform: scale(.82) translateY(10px); transition: opacity .8s var(--ease) var(--d), transform .8s var(--ease) var(--d), background .45s var(--ease), color .45s var(--ease), box-shadow .45s var(--ease); }
  .pt.go .tile { opacity: 1; transform: none; }
  .pt.go .tile.dim { opacity: .22; transition-delay: 0s; }
  .pt.go .tile:hover, .pt.go .tile.sel { background: var(--ink); color: #fff; transform: translateY(-4px); box-shadow: 0 18px 30px -16px rgba(13,13,13,.5); transition-delay: 0s, 0s, 0s, 0s, 0s; }
  .tile .n { position: absolute; top: 7px; left: 9px; font-size: 8.5px; color: var(--mute); }
  .tile .fam { position: absolute; top: 7px; right: 9px; font-size: 8px; letter-spacing: .06em; text-transform: uppercase; color: var(--faint); }
  .tile .sym { grid-row: 2; font-size: clamp(22px, 2.5vw, 32px); font-weight: 700; letter-spacing: -0.045em; line-height: 1; margin-top: 8px; }
  .tile .nm { grid-row: 3; font-size: 9.5px; line-height: 1.15; color: var(--mute); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; min-height: 2.3em; align-content: end; }
  .tile.sel .n, .tile:hover .n, .tile.sel .nm, .tile:hover .nm { color: rgba(255,255,255,.7); }
  .tile.sel .fam, .tile:hover .fam { color: rgba(255,255,255,.45); }
  .insp { position: relative; border-radius: 28px; background: var(--card); box-shadow: var(--hair), var(--lift); padding: 28px 26px 30px; min-height: 420px; }
  .insp-logo { width: 100%; height: 170px; display: grid; place-items: center; animation: pop .7s var(--ease); }
  @keyframes pop { 0% { transform: scale(.55); opacity: 0; } 100% { transform: none; opacity: 1; } }
  .insp-k { margin-top: 20px; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--mute); }
  .insp-n { margin-top: 6px; font-size: 30px; font-weight: 700; letter-spacing: -0.04em; line-height: 1.05; }
  .insp-u { margin-top: 18px; border-top: 1px solid var(--line); padding-top: 4px; }
  .insp-u ul { margin-top: 10px; display: grid; gap: 6px; font-size: 15px; }
  .insp-u li::before { content: "→ "; color: var(--faint); }
  .insp-none { margin-top: 14px; font-size: 14px; color: var(--mute); }
  @media (min-width: 768px) {
    .pt { grid-template-columns: repeat(8, minmax(0,1fr)); }
    .pt li { --d: calc((var(--r8) + var(--c8)) * 40ms); }
  }
  @media (min-width: 1024px) {
    .pt-wrap { grid-template-columns: minmax(0,1fr) 320px; gap: 40px; }
    .insp { position: sticky; top: 104px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .tile { opacity: 1; transform: none; transition: background .2s, color .2s; }
    .insp-logo { animation: none; }
  }
}`}</style>
    </section>
  );
}
