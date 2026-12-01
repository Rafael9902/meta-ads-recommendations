/**
 * Public path of the current page. Pages are built as `.html` files
 * (`/glosario.html`, `/index.html`) but served as clean URLs (`/glosario`, `/`).
 */
export const cleanPath = (url: URL): string =>
  url.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '') || '/';
