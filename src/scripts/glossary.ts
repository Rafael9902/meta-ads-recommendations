/**
 * Glossary filters: pick a letter to show only the terms that start with it, or type to
 * search term names (accent- and case-insensitive). Choosing a letter clears the search
 * and typing clears the letter, so the two never combine into an empty result.
 *
 * Markup inside [data-glossary]: input[data-glossary-input], button[data-glossary-clear],
 * buttons [data-letter-filter="A"], groups [data-letter-group], cards [data-term] with
 * data-letter and data-search, [data-glossary-empty] and a [data-glossary-status] live region.
 */
import { enhance } from './lifecycle';
import { normalizeForSearch } from '@/utils/text';

const termsLabel = (count: number): string => (count === 1 ? '1 término' : `${count} términos`);

export function initGlossary(): void {
  enhance('[data-glossary]', (root) => {
    const input = root.querySelector<HTMLInputElement>('[data-glossary-input]');
    const clearButton = root.querySelector<HTMLButtonElement>('[data-glossary-clear]');
    const form = root.querySelector<HTMLFormElement>('[data-glossary-search]');
    const letterButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-letter-filter]')];
    const groups = [...root.querySelectorAll<HTMLElement>('[data-letter-group]')];
    const cards = [...root.querySelectorAll<HTMLElement>('[data-term]')];
    const empty = root.querySelector<HTMLElement>('[data-glossary-empty]');
    const status = root.querySelector<HTMLElement>('[data-glossary-status]');
    if (!input) return;

    let selectedLetter: string | null = null;

    const apply = () => {
      const query = normalizeForSearch(input.value);

      let visible = 0;
      cards.forEach((card) => {
        const matches = selectedLetter
          ? card.dataset.letter === selectedLetter
          : (card.dataset.search ?? '').includes(query);
        card.hidden = !matches;
        if (matches) visible += 1;
      });

      groups.forEach((group) => {
        group.hidden = !group.querySelector('[data-term]:not([hidden])');
      });

      letterButtons.forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.letterFilter === selectedLetter));
      });

      if (empty) empty.hidden = visible > 0;

      if (status) {
        if (selectedLetter) {
          status.textContent = `${termsLabel(visible)} con la letra ${selectedLetter}.`;
        } else if (query) {
          const verb = visible === 1 ? 'coincide' : 'coinciden';
          status.textContent = visible
            ? `${termsLabel(visible)} ${verb} con tu búsqueda.`
            : 'No hay términos que coincidan con tu búsqueda.';
        } else {
          status.textContent = `Mostrando los ${termsLabel(cards.length)}.`;
        }
      }
    };

    input.addEventListener('input', () => {
      selectedLetter = null;
      apply();
    });

    letterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const letter = button.dataset.letterFilter ?? null;
        // Clicking the active letter again shows every term.
        selectedLetter = selectedLetter === letter ? null : letter;
        input.value = '';
        apply();
      });
    });

    clearButton?.addEventListener('click', () => {
      input.value = '';
      selectedLetter = null;
      apply();
      input.focus();
    });

    // Filtering is live; pressing Enter must not reload the page.
    form?.addEventListener('submit', (event) => event.preventDefault());
  });
}
