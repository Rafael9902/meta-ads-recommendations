// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE_URL = 'https://guia-recomendaciones-restaurantes.com';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  // Emit `page.html` files so Cloudflare Pages serves `/page` directly (no trailing-slash redirect).
  build: { format: 'file' },
  integrations: [sitemap()],
  // Load a page as soon as the visitor hovers or focuses its link, so clicks feel instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
