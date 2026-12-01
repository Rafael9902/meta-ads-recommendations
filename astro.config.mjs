// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE_URL = 'https://recomendaciones-meta-ads.com';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  integrations: [sitemap()],
  // Load a page as soon as the visitor hovers or focuses its link, so clicks feel instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Lets `pnpm preview` / `pnpm dev` answer requests arriving through the Cloudflare tunnel.
  server: { allowedHosts: ['recomendaciones-meta-ads.com', 'www.recomendaciones-meta-ads.com'] },
});
