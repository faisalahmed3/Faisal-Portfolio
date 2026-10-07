import { CERTIFICATIONS } from "@/lib/data";
import { SectionHead } from "../ui/SectionHead";
import { iv } from "../ui/Reveal";

export function Certifications() {
  return (
    <section id="certifications" className="certs" aria-labelledby="certs-h">
      <div className="wrap certs-grid">
        <div className="certs-l">
          <SectionHead n="04" label="Certifications" lead="Always" accent="learning." id="certs-h" />
          <p className="mono count rv" style={iv(2)}>
            {String(CERTIFICATIONS.length).padStart(2, "0")} certificates &amp; recognitions
          </p>
        </div>
        <ol className="certs-list">
          {CERTIFICATIONS.map((c, i) => (
            <li key={c.id} className="rv" style={iv(i + 1)}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`${c.title}, ${c.issuer} (opens certificate)`}>
                <span className="mono idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="body">
                  <b>{c.title}</b>
                  <small>{c.issuer}</small>
                </span>
                <span className="arr" aria-hidden>
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>

      <style>{`
@layer components {
  .certs { background: var(--card); border-block: 1px solid var(--line); padding-block: clamp(96px, 14vh, 160px); }
  .certs-grid { display: grid; gap: 48px; grid-template-columns: minmax(0,1fr); align-items: start; }
  .certs .count { margin-top: 24px; font-size: 12px; letter-spacing: .06em; text-transform: uppercase; color: var(--mute); }
  .certs-list { border-top: 1px solid var(--line); }
  .certs-list li { border-bottom: 1px solid var(--line); }
  .certs-list a { position: relative; display: grid; grid-template-columns: 44px minmax(0,1fr) 28px; align-items: center; gap: 12px; padding: 26px 20px; overflow: hidden; isolation: isolate; transition: color .5s var(--ease); }
  .certs-list a::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--ink); transform: scaleX(0); transform-origin: 0 50%; transition: transform .8s var(--ease); }
  .certs-list a:hover, .certs-list a:focus-visible { color: #fff; }
  .certs-list a:hover::before, .certs-list a:focus-visible::before { transform: scaleX(1); }
  .certs-list .idx { font-size: 12px; color: var(--mute); transition: color .5s; }
  .certs-list a:hover .idx, .certs-list a:focus-visible .idx { color: rgba(255,255,255,.6); }
  .certs-list b { display: block; font-size: clamp(18px, 2vw, 26px); font-weight: 600; letter-spacing: -0.03em; line-height: 1.15; }
  .certs-list small { display: block; margin-top: 5px; font-size: 14px; color: var(--mute); transition: color .5s; }
  .certs-list a:hover small, .certs-list a:focus-visible small { color: rgba(255,255,255,.7); }
  .certs-list .arr { font-size: 22px; transform: translateX(-14px); opacity: 0; transition: transform .6s var(--ease), opacity .4s; }
  .certs-list a:hover .arr, .certs-list a:focus-visible .arr { transform: none; opacity: 1; }
  .certs-list a:focus-visible { outline-offset: -3px; }
  @media (hover: none) { .certs-list .arr { opacity: .5; transform: none; } }
  @media (min-width: 960px) {
    .certs-grid { grid-template-columns: minmax(0,5fr) minmax(0,7fr); gap: 72px; }
    .certs-l { position: sticky; top: 120px; }
  }
}`}</style>
    </section>
  );
}
