/**
 * Quizzes ("Juega y Aprende", "Actividad interactiva"): each question keeps one answer;
 * clicking another option replaces it. The chosen option shows "Correcto" or
 * "Intenta de nuevo"; after a wrong answer the correct option is revealed
 * ("Respuesta correcta"). The question's explanation then appears, prefixed with
 * "¡Correcto!" only when the answer was right. Results are announced to screen readers.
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
  answer: 'Respuesta correcta',
} as const;

const VERDICT = '¡Correcto!';
const RESET_MESSAGE = 'Actividad reiniciada. Puedes responder de nuevo.';

type OptionState = keyof typeof FEEDBACK;

/** Saved answers: question index → [chosen option index]. Older saves may hold several; the last wins. */
type QuizProgress = Record<string, number[]>;

const storageKeyFor = (key: string): string => `quiz:${key}`;

const isCorrect = (option: HTMLButtonElement): boolean => option.dataset.correct === 'true';

function setState(option: HTMLButtonElement, state: OptionState | null): void {
  if (state) option.dataset.state = state;
  else delete option.dataset.state;

  const feedback = option.querySelector('.quiz__feedback');
  if (feedback) feedback.textContent = state ? FEEDBACK[state] : '';
}

/** Paints one question from the visitor's saved answer (empty: unanswered). */
function renderQuestion(
  question: HTMLElement,
  options: HTMLButtonElement[],
  answered: number[],
): void {
  const last = answered.at(-1);
  const chosen = last === undefined ? undefined : options[last];
  const gotItRight = chosen ? isCorrect(chosen) : false;

  options.forEach((option) => {
    if (option === chosen) setState(option, gotItRight ? 'correct' : 'wrong');
    else setState(option, chosen && !gotItRight && isCorrect(option) ? 'answer' : null);
  });

  const explanation = question.querySelector<HTMLElement>('[data-quiz-explanation]');
  if (!explanation) return;
  explanation.hidden = !chosen;
  const verdict = explanation.querySelector('[data-quiz-verdict]');
  if (verdict) verdict.textContent = gotItRight ? VERDICT : '';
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

        progress[questionIndex] = [options.indexOf(option)];
        saveProgress(storageKeyFor(key), progress);

        renderQuestion(question, options, progress[questionIndex]);
        updateResetButton();
        if (resetStatus) resetStatus.textContent = '';

        if (status) {
          const label = option.querySelector('.quiz__label')?.textContent ?? '';
          const result = FEEDBACK[isCorrect(option) ? 'correct' : 'wrong'];
          const answer = options.find((o) => o.dataset.state === 'answer');
          const answerLabel = answer?.querySelector('.quiz__label')?.textContent;
          // The verdict would repeat "Correcto", so announce only the explanation text.
          const explanation = question.querySelector('[data-quiz-explanation]')?.lastChild?.textContent ?? '';
          status.textContent = [
            `${label}: ${result}.`,
            answerLabel ? `${FEEDBACK.answer}: ${answerLabel}.` : '',
            explanation.trim(),
          ]
            .filter(Boolean)
            .join(' ');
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
