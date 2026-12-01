import { enhance } from './lifecycle';

/** Shared id for the learning-path menu dialog. */
export const MENU_ID = 'menu-aprendizaje';

/** Wires the open/close behavior of the learning-path menu dialog. */
export function initMenu(): void {
  const menu = document.getElementById(MENU_ID);
  if (!(menu instanceof HTMLDialogElement)) return;

  enhance('[data-menu-open]', (button) => {
    button.addEventListener('click', () => {
      if (!menu.open) menu.showModal();
    });
  });

  enhance<HTMLDialogElement>(`#${MENU_ID}`, (dialog) => {
    const close = () => dialog.close();

    dialog.querySelector('[data-menu-close]')?.addEventListener('click', close);

    // Close when clicking the backdrop (outside the panel).
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) close();
    });

    // Close after choosing a link so in-page anchors (/#creadoras) work too.
    dialog.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
  });
}
