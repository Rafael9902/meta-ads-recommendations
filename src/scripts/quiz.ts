/**
 * "Juega y Aprende" quiz: clicking an option shows "Correcto" or "Intenta de nuevo"
 * on it and announces the result to screen readers.
 * Markup: [data-quiz-question] containing buttons with data-correct="true|false",
 * a .quiz__feedback span inside each button, and one [data-quiz-status] live region.
 */
import { enhance } from './lifecycle';

const FEEDBACK = {
  correct: 'Correcto',
  wrong: 'Intenta de nuevo',
} as const;

export function initQuizzes(): void {
  enhance('[data-quiz-question]', (question) => {
    const status = question.querySelector<HTMLElement>('[data-quiz-status]');

    question.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const option = event.target.closest<HTMLButtonElement>('button[data-correct]');
      if (!option) return;

      const result = option.dataset.correct === 'true' ? 'correct' : 'wrong';
      option.dataset.state = result;

      const feedback = option.querySelector('.quiz__feedback');
      if (feedback) feedback.textContent = FEEDBACK[result];

      const label = option.querySelector('.quiz__label')?.textContent ?? '';
      if (status) status.textContent = `${label}: ${FEEDBACK[result]}`;
    });
  });
}
