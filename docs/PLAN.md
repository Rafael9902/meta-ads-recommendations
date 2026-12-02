# Plan — Guía de recomendaciones Meta Ads (static site)

Static, Spanish-language educational site for restaurant MIPYMES in Bucaramanga.
UDI thesis project. Design source: Figma file `raaqOf5dV39xRQ6tSvVTiK` ("Page 1").

## 1. Sitemap

| Route | Figma frame | Node | Notes |
|---|---|---|---|
| `/` | Frame 2 | `17:33` | Hero, Propósito (`#proposito`), Explora los módulos (`#modulos`), Creadoras (`#creadoras`), footer |
| `/modulo-1-configura-tu-cuenta` | Frame 7 | `105:52` | Checklist |
| `/modulo-2-elige-tu-objetivo` | Frame 8 | `110:85` | Quiz "Juega y Aprende" |
| `/modulo-3-llega-a-tu-publico` | Frame 9 | `130:52` | |
| `/modulo-4-define-tu-presupuesto` | Frame 10 | `175:90` | Budget calculator (`182:52`) |
| `/modulo-5-anunciate-con-confianza` | Frame 11 | `183:94` | Checklist, steps |
| `/modulo-6-crea-contenido-atractivo` | Frame 12 | `190:89` | |
| `/modulo-7-evita-errores-comunes` | Frame 13 | `190:165` | |
| `/modulo-8-analiza-tus-resultados` | Frame 14 | `190:241` | Tips |
| `/glosario` | Frame 15 | `235:88` | Search, A–Z filter |
| (menu, global) | Frame 6 | `86:620` | "Tu ruta de aprendizaje" drawer |

## 2. Stack

- **Astro 6** (static output, zero JS by default) + **plain CSS** with custom properties.
  Astro 7 requires Node ≥ 22.23; Astro 6 runs on the installed Node 22. Upgrade later if needed.
- Fonts from Figma: **Righteous** (headings) and **Inder** (body), self-hosted via `@fontsource`.
- Colors from Figma: blue `#3670FF`, yellow `#F9D602`, dark `#171717`, light `#EFEFEF`.
- **pnpm** as package manager (no impact on runtime; fast, strict, auto-detected by hosts).
- Host: Cloudflare Workers with static assets (Cloudflare's successor to Pages), deployed with Wrangler.

## 3. Structure

```
src/
  styles/          tokens.css (design tokens), global.css (reset + base)
  layouts/         BaseLayout (head/SEO + header + menu + footer), ModuleLayout
  components/      small reusable UI pieces (one responsibility each)
  data/            site config, modules list, glossary, mocked links/videos
  pages/           one file per route
public/assets/     exported Figma images/icons
```

Scripts register through `src/scripts/lifecycle.ts` (`onPageLoad` + `enhance`) so they re-run after each
client-side navigation without binding twice.

Principles: one source of truth for content (`src/data`), components get data via props,
no hardcoded colors/sizes outside `tokens.css`, JS only where interaction is needed.

### Module template

Each module page is `src/pages/<slug>.astro`: `ModuleLayout` (hero + video + prev/next nav)
wrapping the module's own sections from `src/components/module/`. The text lives in
`src/data/content/modulo-N.ts`, typed by `src/data/content/types.ts`.

| Component | Figma section |
|---|---|
| `ModuleHero` | "MÓDULO N", title, intro |
| `VideoSection` + `VideoEmbed` | Blue band with the video (YouTube facade, loads on click) |
| `KeyPoints` | "Qué debes tener en cuenta" cards |
| `Recommendations` | Yellow band with check list |
| `Checklist` | Checklist saved in `localStorage` |
| `Quiz` | "Juega y Aprende" (M2) / "Actividad interactiva" (M6, `variant="activity"`, photo answers) |
| `ComparisonTable` | Real `<table>` comparing options; stacked cards on phones (M4 budget types) |
| `BudgetCalculator` | Daily COP × days form with live thousands formatting (M4, Figma node `182:52`) |
| `NumberedSteps` | `pills`: 2 columns (M5) · `tiles`: blue tiles in 3 columns (M7) |
| `DetailCards` | White cards with yellow title strip, paragraphs and optional note (M3 segmentation types) |
| `ModuleNav` | "Página Inicio" / "Módulo anterior" / "Siguiente módulo" |

Sections take color/layout props because modules alternate themes (e.g. M1 blue video + yellow
recommendations, M2 yellow video + blue recommendations, M2 key points in a 2×2 grid).

## 4. Interactive features (vanilla JS, small)

| Feature | Where | Behavior |
|---|---|---|
| Page navigation | Global | Astro `ClientRouter`: swaps pages without reload + view-transition animation; links prefetched on hover |
| Menu drawer | Global | Open/close, Esc, focus trap |
| Checklist | M1, M5 | Persist in `localStorage` (`checklist:<module>`) via `src/scripts/storage.ts` |
| Quiz | M2, M6 | Correct / try-again feedback; answers persist in `localStorage` (`quiz:<module>`) |
| Budget calculator | M4 | daily × days, `Intl.NumberFormat('es-CO')` COP |
| Glossary | /glosario | Letter filter shows only terms starting with that letter; accent-insensitive search on term names; letter and search reset each other; "Limpiar búsqueda" resets both |

## 5. Responsive

Desktop design is 1920px; content capped ~1280–1400px. Tablet 2-col grids, mobile single column,
full-screen menu.

## 6. Performance & SEO

- Static HTML per page, one `<h1>`, semantic sections, `lang="es-CO"`.
- Unique `<title>`/description, Open Graph, canonical, `sitemap.xml`, `robots.txt`.
- JSON-LD: `Course` (+ modules) and `DefinedTermSet` (glossary).
- Optimized images (Astro `<Image>`, WebP/AVIF, explicit sizes), self-hosted fonts with `font-display: swap`.
- Videos as click-to-load facades. Target Lighthouse ≥ 95.

## 7. Workflow

Page by page, each reviewed and approved before the next. Work in progress is reviewed on the
dev server (`pnpm dev --port 4322`); the public tunnel serves the last approved `pnpm build`.

1. Setup + shared shell (header, menu, footer) + **Home** — ✅ approved
2. Module 1 (defines the module template) — ✅ approved
3. Modules 2–8 — Modules 2–8 ✅ approved (M8 name pending client review)
4. Glosario — ✅ approved
5. Responsive / a11y / performance pass
6. Deploy — ✅ Cloudflare Workers (static assets); auto-deploy on push to `main` (Workers Builds, build cache on); tunnel retired

## 8. Pending from the client (mocked for now)

- Video URLs — each module has its own YouTube URL in `src/data/modules.ts`.
- Valentina Avendaño's email — mocked in `src/data/creators.ts` (other social links come from Figma).
- External links — Meta policies (M5) and metrics video (M8) taken from Figma.
- Production domain — `recomendaciones-meta-ads.com` (set in `astro.config.mjs`); shared for now through a Cloudflare tunnel from a local machine.
- Footer differs between frames (Home has no copyright; Module 1 has only copyright).
  Unified to: brand + links + copyright on every page.
- Glosario label said "MÓDULO 8" in Figma (copy-paste) — removed.
- Glosario: Figma had the ROI and "Presupuesto total" definitions mixed up; ROI fixed, "Presupuesto total" definition written from Module 4 — to confirm.
- Module 8 name: "Analiza tus resultados" (page) vs "Mide tus resultados" (menu) — kept as in Figma, to confirm.
- Hosting / domain.
