# Rimaz Saththar · Portfolio

A portfolio laid out as a desk of frosted-glass folders. Each part of the portfolio is a folder: hover one and its glass leans toward you, click it and the files fan out. A project file opens that project's page, with its demo video, screenshots and architecture.

## What's on the desk

| Folder | Files | Opening a file |
|---|---|---|
| Projects | Sentinel, RateGuard, Drivon, Clientele, Clovio | The project page |
| More projects | ShopSphere, LinkForge, RecruitFlow, PriceTracker | The project page |
| Experience | QuickBrix, freelance QA | A Quick Look note |
| Open source | Jaeger, WSO2 Identity Server, OpenSSL, Sorbet, Gravitino, NUnit, sudo-rs | The pull request on GitHub |
| Writing | Three articles | The article on Hashnode |
| About | Bio, education, recognition, toolbox | A Quick Look note |

Below the desk, **All projects** lists every project in one place, and a dock at the bottom of every page links back to the desk, the project list, the blog and contact.

Each project page has, where they exist: the demo video played in the page with English captions, the screenshot gallery with a full-size viewer, the architecture diagram, the numbers that matter, what was built, and the stack.

## Stack

- **Next.js 16** (App Router, statically generated) with **React 19** and TypeScript
- **Tailwind CSS v4** with the **shadcn** project structure (`components/ui`)
- **Glass Folder Cards** by Kedhareswer Naidu (21st.dev), adapted in `src/components/ui/glass-folder-cards.tsx`
- **Dock** from **React Bits**, added through the shadcn registry
- **GSAP** with ScrollTrigger for the entrance and reveal animations
- **Lenis** for smooth scrolling, driven by GSAP's ticker
- **Geist** and **Geist Mono** through `next/font`

Motion respects `prefers-reduced-motion`: Lenis stops smoothing, GSAP reveals are skipped, and the folders stop animating.

## Content

Everything the site shows lives in [`src/content/site.ts`](src/content/site.ts). Screenshots, videos and diagrams are in `public/projects/<slug>/`.

Where a project's repository had no screenshots, they were captured from the app running locally (LinkForge, RecruitFlow) or from a local run of the script (PriceTracker). Projects without an architecture image get a diagram drawn by `src/components/project/ArchitectureDiagram.tsx` from the project's code and README.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run lint
npm run build
```

## Deploy

Import the repository into Vercel. It detects Next.js; no environment variables are needed.
