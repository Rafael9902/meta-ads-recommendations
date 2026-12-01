/**
 * Quizzes ("Juega y Aprende", "Actividad interactiva"): clicking an option marks it
 * "Correcto" or "Intenta de nuevo". A wrong answer never reveals the right one: the
 * visitor keeps trying, and the explanation ("¡Correcto! …") appears only once they
 * pick a correct option. Results are announced to screen readers.
 *
 * Answers are saved in localStorage per quiz, so they are still shown after leaving
 * the module and coming back. A "Reiniciar actividad" button clears them.
 *
 * Markup: [data-quiz="key"] containing [data-quiz-question] items (buttons with
 * data-correct="true|false", a .quiz__feedback span each, an optional
 * [data-quiz-explanation] with a [data-quiz-verdict] inside, one [data-quiz-status]
 * live region), plus a [data-quiz-reset] button and a [data-quiz-reset-status] region.
 */
import { enhance } from './lifecycle';
import { loadProgress, saveProgress } from './storage';

const FEEDBACK = {
  correct: 'Correcto',
  wrong: 'Intenta de nuevo',
} as const;

const VERDICT = '¡Correcto!';
const RESET_MESSAGE = 'Actividad reiniciada. Puedes responder de nuevo.';

type OptionState = keyof typeof FEEDBACK;

/** Saved answers: question index → indexes of the options the visitor clicked. */
type QuizProgress = Record<string, number[]>;

const storageKeyFor = (key: string): string => `quiz:${key}`;

const isCorrect = (option: HTMLButtonElement): boolean => option.dataset.correct === 'true';

function setState(option: HTMLButtonElement, state: OptionState | null): void {
  if (state) option.dataset.state = state;
  else delete option.dataset.state;

  const feedback = option.querySelector('.quiz__feedback');
  if (feedback) feedback.textContent = state ? FEEDBACK[state] : '';
}

/** Paints one question from the set of options the visitor has chosen. */
function renderQuestion(
  question: HTMLElement,
  options: HTMLButtonElement[],
  answered: number[],
): void {
  const chosen = answered.map((index) => options[index]).filter(Boolean);
  options.forEach((option) => {
    setState(option, chosen.includes(option) ? (isCorrect(option) ? 'correct' : 'wrong') : null);
  });

  const explanation = question.querySelector<HTMLElement>('[data-quiz-explanation]');
  if (!explanation) return;
  explanation.hidden = !chosen.some(isCorrect);
  const verdict = explanation.querySelector('[data-quiz-verdict]');
  if (verdict) verdict.textContent = VERDICT;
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
      renderQuestion(question, options, progress[questionIndex] ?? []);

      question.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) return;
        const option = event.target.closest<HTMLButtonElement>('button[data-correct]');
        if (!option) return;

        const answered = new Set(progress[questionIndex] ?? []);
        answered.add(options.indexOf(option));
        progress[questionIndex] = [...answered];
        saveProgress(storageKeyFor(key), progress);

        renderQuestion(question, options, progress[questionIndex]);
        updateResetButton();
        if (resetStatus) resetStatus.textContent = '';

        if (status) {
          const label = option.querySelector('.quiz__label')?.textContent ?? '';
          const correct = isCorrect(option);
          // The verdict would repeat "Correcto", so announce only the explanation text.
          const explanation = correct
            ? (question.querySelector('[data-quiz-explanation]')?.lastChild?.textContent ?? '')
            : '';
          status.textContent = `${label}: ${FEEDBACK[correct ? 'correct' : 'wrong']}. ${explanation.trim()}`.trim();
        }
      });
    });

    resetButton?.addEventListener('click', () => {
      progress = {};
      saveProgress(storageKeyFor(key), progress);

      questions.forEach((question) => {
        renderQuestion(question, optionsOf(question), []);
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
