# Md. Faisal Ahmed — Portfolio

Quiet, light, single-scroll portfolio. Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Lenis.
No GSAP, no WebGL, no external runtime scripts, fonts self-hosted.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Content

All text lives in `src/lib/data.ts` (PROFILE, NAV, SKILL_GROUPS, EXPERIENCE, EDUCATION, PROJECTS, CERTIFICATIONS, ACHIEVEMENTS),
taken only from the résumé PDFs (including embedded hyperlinks). Components only read from it.
Not in the résumé, therefore not on the site: coding-platform stats, ID number, CGPA, testimonials, extra social links.
The Achievements counters use only numbers the résumé states (10+ projects, 5-member team, 3.50+ GPA, 1 month to Co-Lead, HSC 4.17, SSC 4.11).

## Sections

| # | id | Component | Idea |
|---|----|-----------|------|
| – | top | `hero/Hero.tsx` | looping intro video, multiply-blended into the paper; sound button; pauses when <35 % visible |
| 01 | about | `sections/About.tsx` + `ui/IdCard.tsx` | hanging lanyard ID card (damped pendulum, 3D flip) |
| 02 | skills | `sections/Skills.tsx` | periodic table of skills, family filter, logo inspector |
| 03 | work | `sections/Work.tsx` | expanding accordion gallery, illustrative CSS UIs |
| 04 | certifications | `sections/Certifications.tsx` | ink-flood index list |
| 05 | experience | `sections/Experience.tsx` | scroll-drawn timeline (education + experience + community) |
| 06 | achievements | `sections/Achievements.tsx` | pinned horizontal gallery with count-up numbers |
| 07 | contact | `sections/Contact.tsx` | hopping-letter heading, copy-email chip, footer |

## Rebuilding the hero video

```bash
pip install numpy pillow          # ffmpeg with libx264, libvpx-vp9, libopus required
python3 scripts/build-hero-assets.py --video intro.mp4 --photo me.png
# optional: --crop W:H:X:Y (source pixels)  --photo-crop W:H:X:Y  --white 0.9
```
It detects/crops the person (4:5, head to toe), whitens the backdrop (auto-measured colorlevels), cross-fades the last 0.5 s
into the first 0.5 s for video (xfade) and audio (numpy equal-power, sample-accurate), and writes `public/hero/hero.mp4`,
`hero.webm`, `poster.webp`, `public/portrait-bust.webp` and `public/og.jpg`. Never retimes, so lips stay in sync.

## Credits & licences

Brand logos in `public/logos`: Devicon (MIT, `LICENSE-devicon.txt`). Logos remain trademarks of their owners.
Fonts: Inter Tight, Instrument Serif, JetBrains Mono (SIL OFL), via Fontsource.

## Notes

- First-load JS ≈ 118 kB; below-the-fold sections are code-split.
- `prefers-reduced-motion`: no smooth scroll, no autoplay, no pinned gallery (becomes a scrollable row), no decorative motion.
- Set `metadataBase` in `src/app/layout.tsx` to your deployed URL so the Open Graph image resolves.
