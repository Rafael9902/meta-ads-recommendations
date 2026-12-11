/**
 * Cloudflare Worker in front of the static site (dist/).
 * It only normalizes the address — https and no "www" — with a 301 redirect;
 * everything else is served from the static assets.
 */
const CANONICAL_HOST = 'guia-recomendaciones-restaurantes.com';

interface Env {
  /** Static assets binding configured in wrangler.toml. */
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    const isWww = url.hostname === `www.${CANONICAL_HOST}`;
    if (isWww || url.protocol === 'http:') {
      url.protocol = 'https:';
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
