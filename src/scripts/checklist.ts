/**
 * Remembers which checklist items the visitor ticked, per checklist, in localStorage.
 * Markup: <ul data-checklist="key"> with <input type="checkbox" value="index"> inside.
 */
import { enhance } from './lifecycle';
import { loadProgress, saveProgress } from './storage';

const storageKeyFor = (key: string): string => `checklist:${key}`;

export function initChecklists(): void {
  enhance('[data-checklist]', (list) => {
    const key = list.dataset.checklist;
    if (!key) return;

    const boxes = list.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
    const checked = new Set(loadProgress<string[]>(storageKeyFor(key), []).map(String));

    boxes.forEach((box) => {
      box.checked = checked.has(box.value);
    });

    list.addEventListener('change', (event) => {
      const box = event.target;
      if (!(box instanceof HTMLInputElement)) return;

      if (box.checked) checked.add(box.value);
      else checked.delete(box.value);
      saveProgress(storageKeyFor(key), [...checked]);
    });
  });
}
