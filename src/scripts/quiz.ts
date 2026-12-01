/**
 * Quizzes ("Juega y Aprende", "Actividad interactiva"): clicking an option shows
 * "Correcto" or "Intenta de nuevo" on it and announces the result to screen readers.
 * Answers are saved in localStorage per quiz, so they are still shown after leaving
 * the module and coming back. A "Reiniciar actividad" button clears them.
 *
 * Markup: [data-quiz="key"] containing [data-quiz-question] items (buttons with
 * data-correct="true|false", a .quiz__feedback span each, one [data-quiz-status] live
 * region), plus a [data-quiz-reset] button and a [data-quiz-reset-status] live region.
 */
import { enhance } from './lifecycle';
import { loadProgress, saveProgress } from './storage';

const FEEDBACK = {
  correct: 'Correcto',
  wrong: 'Intenta de nuevo',
} as const;

const RESET_MESSAGE = 'Actividad reiniciada. Puedes responder de nuevo.';

/** Saved answers: question index → indexes of the options the visitor clicked. */
type QuizProgress = Record<string, number[]>;

const storageKeyFor = (key: string): string => `quiz:${key}`;

function showResult(option: HTMLButtonElement): string {
  const result = option.dataset.correct === 'true' ? 'correct' : 'wrong';
  option.dataset.state = result;

  const feedback = option.querySelector('.quiz__feedback');
  if (feedback) feedback.textContent = FEEDBACK[result];
  return FEEDBACK[result];
}

function clearResult(option: HTMLButtonElement): void {
  delete option.dataset.state;
  const feedback = option.querySelector('.quiz__feedback');
  if (feedback) feedback.textContent = '';
}

export function initQuizzes(): void {
  enhance('[data-quiz]', (quiz) => {
    const key = quiz.dataset.quiz;
    if (!key) return;

    let progress = loadProgress<QuizProgress>(storageKeyFor(key), {});
    const questions = [...quiz.querySelectorAll<HTMLElement>('[data-quiz-question]')];
    const optionsOf = (question: HTMLElement) => [
      ...question.querySelectorAll<HTMLButtonElement>('button[data-correct]'),
    ];

    const resetButton = quiz.querySelector<HTMLButtonElement>('[data-quiz-reset]');
    const resetStatus = quiz.querySelector<HTMLElement>('[data-quiz-reset-status]');
    const updateResetButton = () => {
      if (resetButton) resetButton.hidden = !Object.values(progress).some((a) => a.length);
    };

    questions.forEach((question, questionIndex) => {
      const options = optionsOf(question);
      const status = question.querySelector<HTMLElement>('[data-quiz-status]');

      // Restore earlier answers silently (no announcement on page load).
      (progress[questionIndex] ?? []).forEach((optionIndex) => {
        const option = options[optionIndex];
        if (option) showResult(option);
      });

      question.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) return;
        const option = event.target.closest<HTMLButtonElement>('button[data-correct]');
        if (!option) return;

        const feedback = showResult(option);
        const label = option.querySelector('.quiz__label')?.textContent ?? '';
        if (status) status.textContent = `${label}: ${feedback}`;
        if (resetStatus) resetStatus.textContent = '';

        const answered = new Set(progress[questionIndex] ?? []);
        answered.add(options.indexOf(option));
        progress[questionIndex] = [...answered];
        saveProgress(storageKeyFor(key), progress);
        updateResetButton();
      });
    });

    resetButton?.addEventListener('click', () => {
      progress = {};
      saveProgress(storageKeyFor(key), progress);

      questions.forEach((question) => {
        optionsOf(question).forEach(clearResult);
        const status = question.querySelector<HTMLElement>('[data-quiz-status]');
        if (status) status.textContent = '';
      });

      // Move focus before hiding the button so keyboard users don't lose their place.
      const [firstQuestion] = questions;
      if (firstQuestion) optionsOf(firstQuestion)[0]?.focus();
      updateResetButton();
      if (resetStatus) resetStatus.textContent = RESET_MESSAGE;
    });

    updateResetButton();
  });
}
