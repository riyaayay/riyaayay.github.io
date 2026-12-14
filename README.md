# riyaayay.github.io

Riya Rathod's portfolio — React, Vite, Tailwind CSS, Lenis, and GSAP (ScrollTrigger + Flip).

## What was added

- **Abyssal editorial aesthetic & typography** (`index.html`, `tailwind.config.js`, `src/index.css`): Matte `#050507` primary background, `#0C0C10` elevated obsidian surfaces with 1px hairline borders (`rgba(242, 239, 233, 0.11)`), `#F2EFE9` warm bone text, `#8E8A84` warm ash secondary text, and `#E58AA5` rose accent; `Newsreader` display headings, `Plus Jakarta Sans` body copy, and `IBM Plex Mono` (`tabular-nums`) for metrics, indices, and dates.
- **Hero jellyfish video backdrop** (`src/components/BackgroundVideo.jsx`): Persistent full-page `/media/hero-loop.mp4` (`fixed inset-0 z-0`, `object-[72%_center]`, `opacity-50`, `mix-blend-lighten`) with a soft radial CSS mask behind all sections, pausing when the tab is hidden or `prefers-reduced-motion: reduce` is enabled.
- **Smooth scrolling** (`src/components/SmoothScroll.jsx`): Lenis synced to GSAP ScrollTrigger (bypassed automatically under `prefers-reduced-motion`).
- **Single-file typed content model** (`src/data.js`): JSDoc-typed data store covering Hero, About, Education, Experience, all 25 projects across 6 categories (plus Featured 4), 6 skill groups, Achievements, Certifications, Languages, and Contact links.
- **Interactive project rail & drawer** (`src/components/Projects.jsx`, `src/components/ProjectCard.jsx`, `src/components/ProjectDrawer.jsx`): Single unified horizontal card rail defaulting to `Featured (4)` with a single-row scrollable filter bar (`Featured`, `All`, plus all 6 tracks), right-edge fade mask, ScrollTrigger deck-to-rail deal and `gsap/Flip` physical re-sorting, uniform `310px` cards, pointer drag, arrow navigation, and a right-side slide-over detail drawer with Prev/Next stepping.

## Run locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Edit content

All personal info, education, experience, skills, achievements, certifications, and projects live in `src/data.js`. Edit that file to update text, metrics, or links without changing components.

Resume PDF lives at `public/Riya_Rathod_Resume.pdf` (served at `/Riya_Rathod_Resume.pdf`), and the hero video loop lives at `public/media/hero-loop.mp4`.

## Build

```bash
npm run build
```

Outputs a static site to `dist/`. You can preview the production build locally with:

```bash
npm run preview
```

## Deploy to GitHub Pages

This repo is a **user site** (`riyaayay.github.io`), served from the domain root (`base: "/"` in `vite.config.js`).

### Option A: GitHub Actions (already configured)

`.github/workflows/deploy.yml` runs `npm ci` and `npm run build` on pushes to `main` and deploys `./dist` to GitHub Pages.

1. In the GitHub repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to `main` — check the **Actions** tab for build and deploy status.

### Option B: `gh-pages` package (manual deploy)

```bash
npm run deploy
```

Builds `dist/` and pushes it to the `gh-pages` branch.
