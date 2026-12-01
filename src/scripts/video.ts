import { enhance } from './lifecycle';

/** YouTube serves this tiny gray image when a video has no larger thumbnail. */
const PLACEHOLDER_WIDTH = 120;

/** Falls back to the always-available thumbnail when the larger one is missing. */
function initThumbnailFallbacks(): void {
  enhance<HTMLImageElement>('img[data-fallback-src]', (img) => {
    const fallback = () => {
      const src = img.dataset.fallbackSrc;
      if (src && img.src !== src) img.src = src;
    };
    const check = () => {
      if (img.naturalWidth > 0 && img.naturalWidth <= PLACEHOLDER_WIDTH) fallback();
    };

    img.addEventListener('error', fallback);
    img.addEventListener('load', check);
    if (img.complete) {
      if (img.naturalWidth === 0 && img.currentSrc) fallback();
      else check();
    }
  });
}

/** Swaps each video thumbnail link for the YouTube player when clicked. */
export function initVideoFacades(): void {
  initThumbnailFallbacks();

  enhance<HTMLAnchorElement>('a[data-embed-src]', (facade) => {
    facade.addEventListener(
      'click',
      (event) => {
        event.preventDefault();

        const iframe = document.createElement('iframe');
        iframe.src = facade.dataset.embedSrc ?? '';
        iframe.title = facade.dataset.title ?? 'Video';
        iframe.allow =
          'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        iframe.allowFullscreen = true;

        facade.replaceWith(iframe);
        iframe.focus();
      },
      { once: true },
    );
  });
}
