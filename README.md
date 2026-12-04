# Surendranath B · Portfolio

A personal portfolio built with **Angular 19** (standalone components, signals, new control flow), **GSAP** (ScrollTrigger animations) and **Three.js** (3D hero scene).

## Run it

```bash
npm install
npm start          # opens on http://localhost:4200
```

## Edit your content

Everything you'd want to change (name, roles, about text, skills, jobs, featured work, email, links) is in one file:

```
src/app/data/profile.data.ts
```

The resume download is `public/Surendranath-B-Resume.pdf`.

## Project structure

```
src/app/
├── data/profile.data.ts            ← all site content
├── shared/reveal.directive.ts      ← GSAP scroll-reveal directive (appReveal)
└── components/
    ├── hero-scene/                 ← Three.js particle sphere + wireframe core
    ├── hero/                       ← animated name, typewriter roles, counters
    ├── about/
    ├── skills/                     ← spotlight cards + outlined marquee
    ├── experience/                 ← timeline that fills on scroll
    ├── features/                   ← 3D tilt cards
    └── contact/                    ← copy-to-clipboard email + footer
```

## Libraries used

| Library  | Used for |
|----------|----------|
| GSAP + ScrollTrigger | Intro timeline, scroll reveals, timeline fill, card tilt |
| Three.js | Interactive 3D hero background |

Ideas to add next: Lenis (smooth scrolling), Lottie (animated icons), Angular Material or PrimeNG (components), a dark/light toggle, or a projects page fed from the GitHub API.

## Deploy for free

**Vercel:** push to GitHub, import the repo at vercel.com, and it detects Angular automatically.

**GitHub Pages:**
```bash
ng add angular-cli-ghpages
ng deploy --base-href=/<repo-name>/
```
