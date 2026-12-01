/**
 * Helpers for scripts under Astro's ClientRouter, which swaps pages without a full reload:
 * bundled scripts run only once, so setup must re-run after every navigation.
 */

/** Runs `init` on the first load and after every client-side navigation. */
export function onPageLoad(init: () => void): void {
  document.addEventListener('astro:page-load', init);
}

/**
 * Calls `setup` once per matching element. Elements are marked, so running it again
 * (e.g. the same script loaded by two pages) never attaches listeners twice.
 */
export function enhance<T extends HTMLElement>(selector: string, setup: (element: T) => void): void {
  document.querySelectorAll<T>(selector).forEach((element) => {
    if (element.dataset.enhanced) return;
    element.dataset.enhanced = 'true';
    setup(element);
  });
}
