"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";
import { scrollToTarget } from "@/lib/scroll";
import { SectionHead } from "../ui/SectionHead";
import { iv } from "../ui/Reveal";

const LINES: { text: string; accent?: boolean }[][] = [
  [{ text: "Let’s" }, { text: "build" }],
  [{ text: "something" }, { text: "together.", accent: true }],
];

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = PROFILE.email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-h">
      <div className="wrap">
        <SectionHead n="07" label="Contact" lead="Say" accent="hello." id="contact-h" />

        <p className="big rv" style={iv(2)} aria-label="Let’s build something together.">
          {LINES.map((line, li) => (
            <span key={li} className="ln" aria-hidden>
              {line.map((w) => (
                <span key={w.text} className={`w ${w.accent ? "serif-i" : ""}`}>
                  {Array.from(w.text).map((ch, ci) => (
                    <span key={ci} className="l">
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
            </span>
          ))}
        </p>

        <div className="mailrow rv" style={iv(3)}>
          <a className="mail" href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
          <button type="button" className="ct-copy" onClick={copy} aria-label="Copy email address">
            {copied ? "Copied ✓" : "Copy"}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? "Email address copied to clipboard" : ""}
          </span>
        </div>

        <ul className="links rv" style={iv(4)}>
          <li>
            <span className="mono">Phone</span>
            <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
          </li>
          <li>
            <span className="mono">GitHub</span>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              github.com/faisalahmed3 <span aria-hidden>↗</span>
            </a>
          </li>
          <li>
            <span className="mono">LinkedIn</span>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              in/faisal-ahmed4417 <span aria-hidden>↗</span>
            </a>
          </li>
        </ul>

        <a className="badge" href={`mailto:${PROFILE.email}`} aria-label="Say hello — send an email">
          <svg viewBox="0 0 120 120" width="132" height="132" aria-hidden>
            <defs>
              <path id="circ" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
            </defs>
            <g className="spin">
              <text className="mono" fontSize="9.4" letterSpacing="2.6" fill="currentColor">
                <textPath href="#circ">SAY HELLO · SAY HELLO · SAY HELLO · SAY HELLO ·</textPath>
              </text>
            </g>
            <circle cx="60" cy="60" r="22" fill="currentColor" />
            <path d="M52 68l16-16M56 52h12v12" stroke="#f4f2ee" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      <style>{`
@layer components {
  .contact { padding-bottom: clamp(72px, 10vh, 120px); }
  .big { margin-top: 36px; font-weight: 700; letter-spacing: -0.055em; line-height: .95; font-size: clamp(40px, 8.6vw, 140px); }
  .big .ln { display: block; }
  .big .w { display: inline-block; white-space: nowrap; margin-right: .22em; }
  .big .w.serif-i { font-weight: 400; letter-spacing: -0.02em; }
  .big .l { display: inline-block; cursor: default; }
  .big .l:hover { animation: hop .7s var(--ease); }
  @keyframes hop { 0% { transform: translateY(0); } 35% { transform: translateY(-.16em); } 100% { transform: translateY(0); } }
  .mailrow { margin-top: clamp(40px, 7vh, 72px); display: flex; flex-wrap: wrap; align-items: center; gap: 14px 18px; }
  .mail { font-size: clamp(22px, 4.2vw, 60px); font-weight: 600; letter-spacing: -0.045em; line-height: 1.1; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: .14em; text-decoration-color: rgba(13,13,13,.25); overflow-wrap: anywhere; transition: text-decoration-color .4s; }
  .mail:hover { text-decoration-color: var(--ink); }
  .ct-copy { height: 36px; padding: 0 16px; min-width: 84px; border-radius: 999px; font-size: 13px; font-weight: 600; box-shadow: inset 0 0 0 1px rgba(13,13,13,.22); transition: background .4s var(--ease), color .4s var(--ease); }
  .ct-copy:hover { background: var(--ink); color: #fff; }
  .links { margin-top: clamp(36px, 6vh, 64px); display: grid; grid-template-columns: minmax(0,1fr); border-top: 1px solid var(--line); max-width: 760px; }
  .links li { display: grid; grid-template-columns: 96px minmax(0,1fr); gap: 12px; align-items: baseline; padding: 16px 0; border-bottom: 1px solid var(--line); }
  .links .mono { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--mute); }
  .links a { font-size: 18px; font-weight: 500; letter-spacing: -0.02em; overflow-wrap: anywhere; transition: opacity .3s; }
  .links a:hover { opacity: .55; }
  .badge { display: block; width: 132px; height: 132px; margin-top: 40px; color: var(--ink); border-radius: 50%; }
  .badge .spin { transform-origin: 60px 60px; animation: spin 18s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @media (min-width: 1024px) { .badge { position: absolute; right: var(--gutter); bottom: 0; margin: 0; } }
  @media (prefers-reduced-motion: reduce) { .badge .spin { animation: none; } .big .l:hover { animation: none; } }
}`}</style>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot-b">
      <div className="wrap foot-in">
        <p>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {PROFILE.name}
        </p>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget(0);
          }}
        >
          Back to top <span aria-hidden>↑</span>
        </a>
        <p>Built with Next.js</p>
      </div>
      <style>{`
@layer components {
  .foot-b { border-top: 1px solid var(--line); padding-block: 28px 36px; font-size: 14px; color: var(--mute); }
  .foot-in { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px 24px; }
  .foot-b a { color: var(--ink); transition: opacity .3s; }
  .foot-b a:hover { opacity: .55; }
}`}</style>
    </footer>
  );
}
