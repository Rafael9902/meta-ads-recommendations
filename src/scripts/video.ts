/** Swaps each video thumbnail link for the YouTube player when clicked. */
export function initVideoFacades(): void {
  const facades = document.querySelectorAll<HTMLAnchorElement>('a[data-embed-src]');

  facades.forEach((facade) => {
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
