import type { ReactNode } from "react";

/** Real brand logos (self-hosted in /public/logos; see LICENSE files there). */
export const BRAND: Record<string, { file: string; tint: string; label: string }> = {
  cpp: { file: "cplusplus", tint: "#00599c", label: "C++" },
  c: { file: "c", tint: "#5c6bc0", label: "C" },
  javascript: { file: "javascript", tint: "#f7df1e", label: "JavaScript" },
  react: { file: "react", tint: "#61dafb", label: "React" },
  nextjs: { file: "nextjs", tint: "#888888", label: "Next.js" },
  tailwind: { file: "tailwindcss", tint: "#38bdf8", label: "Tailwind CSS" },
  reactrouter: { file: "reactrouter", tint: "#ca4245", label: "React Router" },
  vite: { file: "vitejs", tint: "#9a6cff", label: "Vite" },
  nodejs: { file: "nodejs", tint: "#5fa04e", label: "Node.js" },
  express: { file: "express", tint: "#888888", label: "Express.js" },
  mongodb: { file: "mongodb", tint: "#47a248", label: "MongoDB" },
  git: { file: "git", tint: "#f05032", label: "Git" },
  github: { file: "github", tint: "#888888", label: "GitHub" },
  vercel: { file: "vercel", tint: "#888888", label: "Vercel" },
  netlify: { file: "netlify", tint: "#00c7b7", label: "Netlify" },
  firebase: { file: "firebase", tint: "#ffca28", label: "Firebase" },
  figma: { file: "figma", tint: "#f24e1e", label: "Figma" },
  axios: { file: "axios", tint: "#5a29e4", label: "Axios" },
};

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 0.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Thin line icons in the same visual language, for concepts and non-brand tiles. */
export const CONCEPT: Record<string, ReactNode> = {
  dsa: (
    <g {...line}>
      <circle cx="12" cy="5" r="2" />
      <circle cx="6" cy="13" r="2" />
      <circle cx="18" cy="13" r="2" />
      <circle cx="3.6" cy="20" r="1.6" />
      <circle cx="8.4" cy="20" r="1.6" />
      <path d="M10.7 6.6 7.3 11.4M13.3 6.6l3.4 4.8M5.2 14.7 4.1 18.4M6.8 14.7l1 3.7" />
    </g>
  ),
  algorithms: (
    <g {...line}>
      <path d="M4 19V14M9 19V9M14 19v-6M19 19V5" />
      <path d="M2.5 20.5h19" />
      <path d="m15.5 3.5 3.5 1.5-1.5 3.5" />
    </g>
  ),
  oop: (
    <g {...line}>
      <path d="M12 3 3.5 7.5v9L12 21l8.5-4.5v-9z" />
      <path d="M12 12v9M12 12 3.5 7.5M12 12l8.5-4.5" />
    </g>
  ),
  "problem-solving": (
    <g {...line}>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" />
    </g>
  ),
  responsive: (
    <g {...line}>
      <rect x="2.5" y="4.5" width="14" height="10" rx="1.5" />
      <path d="M6 19h7M9.5 14.5V19" />
      <rect x="14.5" y="9" width="7" height="11" rx="1.5" />
      <path d="M17.2 17.5h1.6" />
    </g>
  ),
  rest: (
    <g {...line}>
      <path d="M4 8h14l-3-3M20 16H6l3 3" />
    </g>
  ),
  cap: (
    <g {...line}>
      <path d="M2 9.5 12 5l10 4.5L12 14z" />
      <path d="M6 11.7V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.3" />
      <path d="M22 9.5V15" />
    </g>
  ),
  medal: (
    <g {...line}>
      <circle cx="12" cy="14.5" r="5.5" />
      <path d="m8.5 10-3-7h5l2 4M15.5 10l3-7h-5l-2 4" />
      <path d="m12 12 1 2h2l-1.6 1.2.6 2L12 16l-2 1.2.6-2L9 14h2z" />
    </g>
  ),
};

export const isBrand = (id: string) => id in BRAND;

interface Props {
  id: string;
  size?: number;
  glow?: boolean;
  className?: string;
}

export function TechLogo({ id, size = 24, glow = false, className = "" }: Props) {
  const brand = BRAND[id];
  const style = { width: size, height: size, fontSize: size } as React.CSSProperties;
  if (brand) {
    return (
      <span className={`tl ${className}`} style={{ ...style, ["--tint" as string]: brand.tint }} aria-hidden>
        {glow && <i className="tl-glow" />}
        <img src={`/logos/${brand.file}.svg`} alt="" width={size} height={size} loading="lazy" decoding="async" />
      </span>
    );
  }
  const icon = CONCEPT[id];
  if (icon) {
    return (
      <span className={`tl ${className}`} style={{ ...style, ["--tint" as string]: "#8a8a8a" }} aria-hidden>
        {glow && <i className="tl-glow" />}
        <svg viewBox="0 0 24 24">{icon}</svg>
      </span>
    );
  }
  return (
    <span className={`tl ${className}`} style={style} aria-hidden>
      <span className="tl-mono">{id.slice(0, 2).toUpperCase()}</span>
    </span>
  );
}
