# Sashi Pritam — Portfolio

Personal portfolio site for Sashi Pritam Manandi Anand — Software Engineer & AI Specialist. Built with Next.js (App Router), TypeScript, and Tailwind CSS.

Live: [sashipritam-portfolio.vercel.app](https://sashipritam-portfolio.vercel.app)

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS, shadcn/ui-style components (Radix primitives)
- **Motion & 3D:** Framer Motion, react-three-fiber / drei / three.js (hero WebGL element, tilt/spotlight cards)
- **Content:** react-markdown + remark-gfm (blog rendering)
- **Fonts:** Inter (body), Space Grotesk (display), JetBrains Mono

## Project Structure

```
app/
  page.tsx              Home (hero + quick links)
  about/, experience/, projects/, leadership/,
  credentials/, blog/, contact/             One route per section
  blog/[slug]/          Individual blog post pages
  api/                  Resume/cover-letter download routes, contact form
  layout.tsx            Root layout, fonts, Navbar/Footer
  globals.css           Design tokens (CSS variables) and base styles

components/              Section components (Hero, Projects, Leadership, ...)
components/ui/           Reusable UI primitives (button, card, tilt-card, ...)
lib/blog-data.ts         Blog post content (markdown strings) and metadata
hooks/                   Shared client hooks
public/                  Static assets (resume, cover letter, images)
```

## Getting Started

This project uses **pnpm** (the lockfile Vercel builds from is `pnpm-lock.yaml`). An `npm`-compatible lockfile is also kept in sync, but prefer pnpm for local development to avoid drift between the two.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
pnpm build   # production build
pnpm start   # run the production build locally
pnpm lint    # lint
```

> **Note on lockfiles:** if you add or update a dependency, update `pnpm-lock.yaml` (`pnpm install`) — Vercel's build uses `pnpm install --frozen-lockfile` and will fail if it's out of sync with `package.json`, even if `package-lock.json` is up to date.

## Updating Content

- **Resume / cover letter:** replace `public/resume.pdf` / `public/cover-letter.pdf`.
- **Blog posts:** add an entry to `lib/blog-data.ts` (`content` is a markdown string).
- **Projects, experience, leadership, certifications, publications:** edit the corresponding data array at the top of each component in `components/`.

## Deployment

Deployed on Vercel, auto-building from the `main` branch of this repository.
