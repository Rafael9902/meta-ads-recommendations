import { enhance } from './lifecycle';

/** Swaps each video thumbnail link for the YouTube player when clicked. */
export function initVideoFacades(): void {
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
