import { PROFILE } from "@/lib/data";
import { IdCard } from "../ui/IdCard";
import { SectionHead } from "../ui/SectionHead";
import { iv } from "../ui/Reveal";

const FACTS: [string, string][] = [
  ["Location", PROFILE.location],
  ["Education", `${PROFILE.degree}, ${PROFILE.school} (${PROFILE.years})`],
  ["Experience", "MERN Stack Developer — NexGenix, CUET ITBI (Oct 2025 – Feb 2026)"],
  ["Languages", PROFILE.languages],
];

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-h">
      <div className="wrap grid3">
        <div className="col-l">
          <SectionHead n="01" label="About" lead="Hi, I’m" accent={`${PROFILE.first}.`} id="about-h" />
          <p className="lead rv" style={iv(2)}>
            {PROFILE.resumeSummary}
          </p>
          <p className="sub rv" style={iv(3)}>
            {PROFILE.extraLine}
          </p>
          <div className="btns rv" style={iv(4)}>
            <a className="btn btn-primary" href={PROFILE.resume} download>
              Résumé <span aria-hidden>↓</span>
            </a>
            <a className="btn btn-ghost" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden>↗</span>
            </a>
            <a className="btn btn-ghost" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden>↗</span>
            </a>
          </div>
        </div>

        <div className="col-m">
          <IdCard />
        </div>

        <div className="col-r">
          <p className="tag rv" style={{ marginBottom: 8 }}>
            <b>Quick facts</b>
          </p>
          <dl className="facts">
            {FACTS.map(([k, v], i) => (
              <div key={k} className="fact rv" style={iv(i + 1)}>
                <dt className="mono">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            <div className="fact rv" style={iv(5)}>
              <dt className="mono">Email</dt>
              <dd>
                <a href={`mailto:${PROFILE.email}`} className="ul">
                  {PROFILE.email}
                </a>
              </dd>
            </div>
          </dl>
          <blockquote className="quote rv" style={iv(6)}>
            <span aria-hidden>“</span>
            {PROFILE.quote}
          </blockquote>
        </div>
      </div>

      <style>{`
@layer components {
  .about { overflow: visible; }
  .grid3 { display: grid; grid-template-columns: minmax(0,1fr); gap: 56px; align-items: stretch; }
  .col-l, .col-r { display: flex; flex-direction: column; justify-content: center; }
  .about .lead { margin-top: 36px; font-size: clamp(18px, 1.5vw, 22px); line-height: 1.5; letter-spacing: -0.015em; color: var(--ink); }
  .about .sub { margin-top: 18px; color: var(--mute); font-size: 16px; }
  .about .btns { margin-top: 32px; display: flex; flex-wrap: wrap; gap: 10px; }
  .facts { margin-top: 6px; }
  .fact { padding: 16px 0; border-top: 1px solid var(--line); display: grid; grid-template-columns: 96px minmax(0,1fr); gap: 12px; }
  .fact:last-child { border-bottom: 1px solid var(--line); }
  .fact dt { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--mute); padding-top: 3px; }
  .fact dd { font-size: 15px; line-height: 1.45; overflow-wrap: anywhere; }
  .ul { text-decoration: underline; text-underline-offset: 3px; text-decoration-color: var(--faint); transition: text-decoration-color .4s; }
  .ul:hover { text-decoration-color: var(--ink); }
  .quote { margin: 28px 0 0; padding: 26px 26px 28px; border-radius: 24px; background: var(--card); box-shadow: var(--hair); font-family: var(--font-serif); font-style: italic; font-size: 24px; line-height: 1.25; letter-spacing: -0.01em; }
  .quote span { color: var(--faint); margin-right: 2px; }
  @media (min-width: 1024px) {
    .grid3 { grid-template-columns: minmax(0,1fr) 320px minmax(0,1fr); gap: clamp(28px, 4vw, 64px); }
    .about { --strap: calc(clamp(96px, 14vh, 160px) + 36px); }
    .col-m { margin-top: calc(-1 * clamp(96px, 14vh, 160px)); }
  }
}`}</style>
    </section>
  );
}
