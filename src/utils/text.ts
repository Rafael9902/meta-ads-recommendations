/** Lowercase, accent-free text for forgiving search: "Métricas" → "metricas". */
export const normalizeForSearch = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
