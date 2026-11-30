"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { NAV, PROFILE } from "@/lib/data";
import { lockScroll, scrollToTarget } from "@/lib/scroll";
import { iv } from "./ui/Reveal";

const SECTION_IDS = ["about", "skills", "work", "certifications", "experience", "achievements", "contact"];

export function Navigation({ subpage = false }: { subpage?: boolean }) {
  const base = subpage ? "/" : "";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [ind, setInd] = useState({ x: 0, w: 0 });
  const bar = useRef<HTMLDivElement>(null);
  const links = useRef<Record<string, HTMLAnchorElement | null>>({});

  /* scroll state + progress bar */
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* active section */
  useEffect(() => {
    if (subpage) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.id;
          if (e.isIntersecting) setActive(id);
          else setActive((a) => (a === id ? null : a));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    let tries = 0;
    const attach = () => {
      let missing = false;
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el) io.observe(el);
        else missing = true;
      });
      // sections are code-split; retry until all exist
      if (missing && tries++ < 40) timer = window.setTimeout(attach, 250);
    };
    let timer = window.setTimeout(attach, 0);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, [subpage]);

  /* sliding indicator under the active link */
  const measure = useCallback(() => {
    const el = active ? links.current[active] : null;
    if (el) setInd({ x: el.offsetLeft, w: el.offsetWidth });
  }, [active]);
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, scrolled]);

  /* mobile menu: Esc + scroll lock */
  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    if (subpage) return setOpen(false); // follow the real "/#id" link back to the home page
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => scrollToTarget(id));
  };
  const top = (e: React.MouseEvent) => {
    if (subpage) return;
    e.preventDefault();
    setOpen(false);
    scrollToTarget(0);
  };
  const showInd = !!(active && links.current[active]);

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav-progress" ref={bar} aria-hidden />
        <div className="nav-in">
          <a href={`${base}#top`} className="brand" onClick={top} aria-label={`${PROFILE.name} — back to top`}>
            <span className="mark" aria-hidden>
              {PROFILE.initials}
            </span>
            <span className="brand-name">{PROFILE.name}</span>
          </a>

          <nav aria-label="Primary" className="pill">
            <ul>
              {NAV.map((l) => (
                <li key={l.id}>
                  <a
                    href={`${base}#${l.id}`}
                    ref={(el) => {
                      links.current[l.id] = el;
                    }}
                    className={active === l.id ? "on" : ""}
                    aria-current={active === l.id ? "true" : undefined}
                    onClick={go(l.id)}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <span
              className="ind"
              aria-hidden
              style={{ transform: `translateX(${ind.x}px)`, width: ind.w, opacity: showInd ? 1 : 0 }}
            />
          </nav>

          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`overlay ${open ? "open" : ""}`} role="dialog" aria-label="Menu" inert={!open}>
        <ul>
          {NAV.map((l, i) => (
            <li key={l.id} style={iv(i)}>
              <a href={`${base}#${l.id}`} onClick={go(l.id)}>
                <span className="mono">{l.n}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mono overlay-foot">{PROFILE.email}</p>
      </div>

      <style>{`
@layer components {
  .nav { position: fixed; inset: 0 0 auto 0; z-index: 70; pointer-events: none; }
  .nav > * { pointer-events: auto; }
  .nav-progress { position: absolute; left: 0; top: 0; height: 2px; width: 100%; background: var(--ink); transform: scaleX(0); transform-origin: 0 50%; }
  .nav-in { height: 76px; padding-inline: var(--gutter); display: flex; align-items: center; justify-content: space-between; gap: 16px; pointer-events: none; }
  .nav-in > * { pointer-events: auto; }
  .brand { display: inline-flex; align-items: center; gap: 12px; font-weight: 600; letter-spacing: -0.02em; }
  .mark { width: 42px; height: 42px; border-radius: 50%; display: grid; place-items: center; font-size: 14px; font-weight: 700; letter-spacing: -0.02em; color: var(--ink); box-shadow: inset 0 0 0 1.5px var(--ink); transition: background .6s var(--ease), color .6s var(--ease), transform 1s var(--ease); }
  .is-scrolled .mark { background: var(--ink); color: var(--paper); }
  .brand:hover .mark { transform: rotate(360deg); }
  .brand-name { transition: opacity .5s var(--ease), transform .5s var(--ease); white-space: nowrap; }
  .is-scrolled .brand-name { opacity: 0; transform: translateX(-8px); pointer-events: none; }
  .pill { position: relative; margin-left: auto; padding: 5px; border-radius: 999px; transition: background .5s var(--ease), box-shadow .5s var(--ease), backdrop-filter .5s; }
  .is-scrolled .pill { background: rgba(255,255,255,.74); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); box-shadow: var(--hair), 0 12px 30px -16px rgba(13,13,13,.25); }
  .pill ul { position: relative; z-index: 1; display: flex; }
  .pill a { display: block; height: 38px; line-height: 38px; padding: 0 18px; border-radius: 999px; font-size: 14px; font-weight: 500; color: var(--ink-2); transition: color .5s var(--ease); }
  .pill a:hover { color: var(--ink); }
  .pill a.on { color: #fff; }
  .ind { position: absolute; left: 5px; top: 5px; height: 38px; border-radius: 999px; background: var(--ink); transition: transform .7s var(--ease), width .7s var(--ease), opacity .4s; }
  .menu-btn { display: none; height: 42px; padding: 0 20px; border-radius: 999px; font-weight: 600; font-size: 14px; background: rgba(255,255,255,.74); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); box-shadow: var(--hair); }
  .overlay { position: fixed; inset: 0; z-index: 60; background: var(--paper); padding: 110px var(--gutter) 32px; display: flex; flex-direction: column; justify-content: space-between; clip-path: inset(0 0 100% 0); visibility: hidden; transition: clip-path .9s var(--ease), visibility 0s .9s; }
  .overlay.open { clip-path: inset(0 0 0 0); visibility: visible; transition: clip-path .9s var(--ease), visibility 0s; }
  .overlay li { overflow: hidden; border-bottom: 1px solid var(--line); }
  .overlay a { display: flex; align-items: baseline; gap: 16px; padding: 14px 0; font-size: clamp(40px, 13vw, 72px); font-weight: 700; letter-spacing: -0.045em; line-height: 1; transform: translateY(110%); transition: transform .9s var(--ease); }
  .overlay a .mono { font-size: 12px; font-weight: 400; letter-spacing: .05em; color: var(--mute); }
  .overlay.open a { transform: none; transition-delay: calc(.25s + var(--i, 0) * 70ms); }
  .overlay-foot { color: var(--mute); font-size: 13px; }
  @media (max-width: 899px) {
    .pill { display: none; }
    .menu-btn { display: inline-flex; align-items: center; margin-left: auto; }
  }
  @media (prefers-reduced-motion: reduce) {
    .overlay, .overlay a, .ind, .mark { transition: none; }
    .brand:hover .mark { transform: none; }
  }
}`}</style>
    </>
  );
}