# Guía de recomendaciones Meta Ads

Static educational site for restaurant MIPYMES in Bucaramanga (UDI thesis project).
Built with [Astro](https://astro.build) and plain CSS. See [`docs/PLAN.md`](docs/PLAN.md) for the full plan.

## Requirements

- Node.js 22 (`.nvmrc`)
- pnpm 10

## Commands

| Command        | What it does                                   |
| -------------- | ---------------------------------------------- |
| `pnpm install` | Install dependencies                           |
| `pnpm dev`     | Dev server at http://localhost:4321            |
| `pnpm build`   | Type-check and build the static site to `dist/` |
| `pnpm preview` | Serve the built site locally                   |
| `pnpm run deploy` | Manual build and publish to Cloudflare (needs `wrangler login`) |

## Where things live

| Path                   | Contents                                                         |
| ---------------------- | ---------------------------------------------------------------- |
| `src/data/`            | All content and config: site info, modules, creators, links      |
| `src/data/content/`    | Text of each module page (`modulo-1.ts`, ...)                    |
| `src/styles/tokens.css`| Design tokens (colors, fonts, sizes) taken from Figma            |
| `src/layouts/`         | Page shells (`BaseLayout` = SEO + header + menu + footer)        |
| `src/components/`      | Reusable UI pieces; page-specific ones in subfolders (`home/`, `module/`) |
| `src/scripts/`         | Small client-side scripts (menu, checklist, video)               |
| `src/assets/`          | Images and icons exported from Figma (optimized at build time)   |

To edit text, change the files in `src/data/` — components only receive data through props.

## Hosting

The site is served by Cloudflare (Workers with static assets) at <https://guia-recomendaciones-restaurantes.com>.

**Every push to `main` deploys automatically** (Cloudflare Workers Builds, connected to this GitHub
repo, with build cache enabled): Cloudflare runs `pnpm build` and then `npx wrangler deploy`.
Builds, logs and rollbacks are in the Cloudflare dashboard under Workers & Pages →
`guia-recomendaciones-restaurantes` → Deployments.

- `wrangler.toml` — project name, custom domains (`guia-recomendaciones-restaurantes.com` and `www`) and asset settings.
- `worker/index.ts` — tiny script that redirects `http://` and `www.` to `https://guia-recomendaciones-restaurantes.com`.
- `public/_headers` — security headers, HSTS and long-term caching for `/_astro/*`.
- Unknown URLs are answered with `src/pages/404.astro`.
