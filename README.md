# Novelgrasp

The website for **Novelgrasp**, an independent AI robotics research laboratory
studying how machines acquire, generalize, and improve physical skills through
experience.

> Building machines that learn through experience.

The site is set like a scientific publication: a white page, the official black
logo, sans headings over serif reading text, and one working figure.

## Tech stack

- [Next.js](https://nextjs.org) 15 (App Router)
- [TypeScript](https://www.typescriptlang.org) 5
- [Tailwind CSS](https://tailwindcss.com) 4
- Markdown content system (`gray-matter` + `remark`)
- Deploys to [Vercel](https://vercel.com) with zero configuration

## Getting started

### Prerequisites

- Node.js 20.9+ (see [`.nvmrc`](./.nvmrc))
- [pnpm](https://pnpm.io) 9+

### Local development

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
pnpm build     # type-check + optimized production build
pnpm start     # serve the production build locally
```

### Other scripts

| Command           | Description                                  |
| ----------------- | -------------------------------------------- |
| `pnpm dev`        | Start the development server                  |
| `pnpm build`      | Production build (runs TypeScript type-check) |
| `pnpm start`      | Serve the production build                    |
| `pnpm lint`       | Run ESLint                                   |
| `pnpm typecheck`  | Run `tsc --noEmit`                           |
| `pnpm format`     | Format the codebase with Prettier            |

## Project structure

```
├── content/                 # Markdown content (updates, publications)
│   ├── updates/             #   research updates → /research/<slug>
│   └── publications/        #   publications   → /publications/<slug>
├── public/                  # Official brand assets + generated logo and social images
├── scripts/
│   └── generate-assets.py   # Derives web logo, favicons, and social images
├── src/
│   ├── app/                 # App Router pages, layout, metadata, sitemap, robots
│   ├── components/          # Reusable UI, layout, figure, and content components
│   └── lib/                 # Site config, research data, content loader, utils
├── next.config.mjs
├── postcss.config.mjs
└── tsconfig.json
```

## Content system

Research updates and publications are plain Markdown files with YAML
frontmatter, read at build time by `src/lib/content.ts`. See
[`content/README.md`](./content/README.md) for the exact schema.

To add a research update, create `content/updates/my-note.md`:

```md
---
title: "My first note"
date: "2027-01-15"
description: "A one-line summary shown in listings."
---

Markdown content here.
```

It will appear at `/research/my-note` and in the updates lists automatically.

## Configuration

Site-wide values live in [`src/lib/site.ts`](./src/lib/site.ts):

- `name`, `tagline`, `description`
- `url` — production URL (also settable via `NEXT_PUBLIC_SITE_URL`)
- `email` — contact address
- `founder` — name and role
- `links.github` / `links.huggingface` — the official GitHub and Hugging Face
  profiles

Research directions and the flagship project are defined in
[`src/lib/research.ts`](./src/lib/research.ts).

## GitHub setup

The repository is already initialized and connected to:

    https://github.com/novelgrasp/website.git

To make the initial commit and publish:

```bash
git add .
git commit -m "Initial commit"
git branch -M main
git push -u origin main
```

The repository is structured to be pushed to GitHub as-is — all configuration,
generated assets, and content are included, and nothing outside the repo is
required to build.

## Deploying to Vercel

1. Push the repository to GitHub.
2. In [Vercel](https://vercel.com/new), **Import Project** and select the repo.
3. Vercel auto-detects Next.js — no build settings are needed.
4. (Optional) add an environment variable:
   - `NEXT_PUBLIC_SITE_URL=https://novelgrasp.com`
5. Deploy.

Every push to `main` triggers a production deployment; pull requests get
preview deployments automatically.

## Custom domain (novelgrasp.com)

1. In the Vercel dashboard, open your project → **Settings → Domains**.
2. Add `novelgrasp.com`.
3. At your DNS provider, point the domain to Vercel:
   - `A` record → `76.76.21.21`
   - `CNAME` record `www` → `cname.vercel-dns.com`
4. Vercel issues and renews the SSL certificate automatically.

The site uses `metadataBase` and a generated sitemap so canonical URLs,
Open Graph tags, and `robots.txt` all follow `NEXT_PUBLIC_SITE_URL`
automatically.

## Regenerating brand assets

The official files, `public/novelgrasp-logo.png` and
`public/novelgrasp-favicon.png`, are never modified. Web versions are derived
from them with Pillow:

```bash
python scripts/generate-assets.py
```

This writes the trimmed logo used in the header and footer, the favicon set in
`src/app/` (`favicon.ico`, `icon.png`, `apple-icon.png`), and the social preview
images. The favicon mark is centred on a white tile so it stays visible on dark
browser tabs.

## Design system

Tokens are defined in [`src/app/globals.css`](./src/app/globals.css).

- **Color**: white page, near-black ink, a pale grey plate for figures and the
  footer, and one blue for links and the live quantities in figures.
- **Type**: `Schibsted Grotesk` for headings and interface, `STIX Two Text` for
  reading. Both are self-hosted through `next/font`.
- **Layout**: a 12-column grid. Headings sit in a 4-column margin and content in
  the remaining 8. `Section` implements this.
- **Figure**: `GraspFigure` is an interactive textbook demonstration of
  force closure for a two-jaw grasp. The geometry is in
  [`src/lib/grasp.ts`](./src/lib/grasp.ts). It is not a laboratory result and its
  caption says so.
- **Motion**: none beyond direct response to input.

## License

[MIT](./LICENSE)
