/** Shared id for the learning-path menu dialog. */
export const MENU_ID = 'menu-aprendizaje';

/** Wires the open/close behavior of the learning-path menu dialog. */
export function initMenu(): void {
  const menu = document.getElementById(MENU_ID);
  if (!(menu instanceof HTMLDialogElement)) return;

  const close = () => menu.close();

  document.querySelectorAll('[data-menu-open]').forEach((button) => {
    button.addEventListener('click', () => menu.showModal());
  });

  menu.querySelector('[data-menu-close]')?.addEventListener('click', close);

  // Close when clicking the backdrop (outside the panel).
  menu.addEventListener('click', (event) => {
    if (event.target === menu) close();
  });

  // Close after choosing a link so in-page anchors (/#creadoras) work too.
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
}
