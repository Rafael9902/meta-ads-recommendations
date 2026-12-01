/**
 * Remembers which checklist items the visitor ticked, per checklist, in localStorage.
 * Markup: <ul data-checklist="key"> with <input type="checkbox" value="index"> inside.
 */
import { enhance } from './lifecycle';

const storageKeyFor = (key: string): string => `checklist:${key}`;

function readChecked(key: string): Set<string> {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKeyFor(key)) ?? '[]');
    return new Set(Array.isArray(saved) ? saved.map(String) : []);
  } catch {
    // Storage blocked or corrupted: start empty.
    return new Set();
  }
}

function writeChecked(key: string, checked: Set<string>): void {
  try {
    localStorage.setItem(storageKeyFor(key), JSON.stringify([...checked]));
  } catch {
    // Storage blocked (e.g. private mode): the checklist still works, it just won't persist.
  }
}

export function initChecklists(): void {
  enhance('[data-checklist]', (list) => {
    const key = list.dataset.checklist;
    if (!key) return;

    const boxes = list.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
    const checked = readChecked(key);

    boxes.forEach((box) => {
      box.checked = checked.has(box.value);
    });

    list.addEventListener('change', (event) => {
      const box = event.target;
      if (!(box instanceof HTMLInputElement)) return;

      if (box.checked) checked.add(box.value);
      else checked.delete(box.value);
      writeChecked(key, checked);
    });
  });
}
