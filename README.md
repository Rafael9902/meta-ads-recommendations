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

The site is served by **GitHub Pages** at <https://guia-recomendaciones-restaurantes.com>.

**Every push to `main` deploys automatically**: `.github/workflows/pages.yml` runs `pnpm build`
and publishes `dist/` to GitHub Pages (see the repo's Actions tab). GitHub handles HTTPS and the
`www` → apex redirect.

- The domain is registered at Cloudflare. Its DNS has 4 `A` records (`185.199.108–111.153`) and a
  `www` CNAME to `rafael9902.github.io`, all **DNS only** (grey cloud).
- `public/CNAME` — the custom domain for GitHub Pages.
- Why not Cloudflare: some Colombian ISPs block the shared Cloudflare IPs assigned to this domain,
  so the site was unreachable there. The Cloudflare Worker (`wrangler.toml`, `worker/index.ts`,
  `public/_headers`) still builds but has no custom domain; re-add the routes in `wrangler.toml`
  and switch the DNS back to move the site to Cloudflare again.
- Unknown URLs are answered with `src/pages/404.astro`.
