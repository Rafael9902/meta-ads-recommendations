import { enhance } from './lifecycle';
import { formatNumber, formatPesos, parseAmount } from '@/utils/currency';

/**
 * Budget calculator: total = daily amount × days, shown in Colombian pesos.
 * Markup: form[data-budget-calculator] with inputs named "daily" and "days"
 * and [data-result="daily|days|total"] outputs.
 */
export function initBudgetCalculators(): void {
  enhance<HTMLFormElement>('form[data-budget-calculator]', (form) => {
    const daily = form.elements.namedItem('daily');
    const days = form.elements.namedItem('days');
    if (!(daily instanceof HTMLInputElement) || !(days instanceof HTMLInputElement)) return;

    const output = (name: string) => form.querySelector<HTMLElement>(`[data-result="${name}"]`);

    // Show thousands separators while typing: "50000" → "50.000".
    daily.addEventListener('input', () => {
      const amount = parseAmount(daily.value);
      daily.value = amount ? formatNumber(amount) : '';
      daily.setCustomValidity('');
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const amount = parseAmount(daily.value);
      daily.setCustomValidity(amount > 0 ? '' : 'Ingresa un valor mayor que 0.');
      if (!form.reportValidity()) return;

      const dayCount = Number(days.value);
      const dailyOut = output('daily');
      const daysOut = output('days');
      const totalOut = output('total');

      if (dailyOut) dailyOut.textContent = `${formatPesos(amount)} COP`;
      if (daysOut) daysOut.textContent = `${dayCount} ${dayCount === 1 ? 'día' : 'días'}`;
      if (totalOut) totalOut.textContent = formatPesos(amount * dayCount);
    });
  });
}
