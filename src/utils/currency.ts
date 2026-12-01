/** Colombian number formatting, e.g. 1500000 → "1.500.000". */
const numberFormat = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });

export const formatNumber = (value: number): string => numberFormat.format(value);

/** "$1.500.000" (the "COP" label is rendered separately). */
export const formatPesos = (value: number): string => `$${formatNumber(value)}`;

/** Reads a typed amount such as "50.000" back into 50000 (0 when empty). */
export const parseAmount = (text: string): number => Number(text.replace(/\D/g, '')) || 0;
