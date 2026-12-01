import type { ImageMetadata } from 'astro';
import type { MaterialIconName } from '@/components/icons/material';

/** Shapes of the content blocks shared by the module pages. */

export interface KeyPoint {
  title: string;
  text: string;
  /** Material Symbols icon shown in the card's colored square. */
  icon?: MaterialIconName;
}

export interface KeyPointsBlock {
  title: string;
  items: KeyPoint[];
}

export interface RecommendationsBlock {
  title: string;
  items: string[];
}

export interface ChecklistItem {
  title: string;
  /** Extra lines under the title, e.g. "Por qué importa: …" and "Ejemplo: …". */
  details?: string[];
}

export interface ChecklistBlock {
  title: string;
  intro: string;
  /** Plain strings for one-line items, or objects for items with details. */
  items: (string | ChecklistItem)[];
}

export interface QuizOption {
  label: string;
  correct?: boolean;
  /** Optional photo answer; when present the option is shown as an image card. */
  image?: { src: ImageMetadata; alt: string };
}

export interface QuizQuestion {
  prompt: string;
  /** One or more options can be correct. */
  options: QuizOption[];
  /**
   * Shown under the options once the visitor answers. Write it without the
   * "¡Correcto!" prefix: the quiz adds it only when the answer was right.
   */
  explanation?: string;
}

export interface QuizBlock {
  title: string;
  intro?: string;
  questions: QuizQuestion[];
}

export interface DetailCard {
  title: string;
  paragraphs: string[];
  /** Optional closing note, e.g. "Recomendación:" followed by text and/or bullets. */
  note?: { label: string; text?: string; items?: string[] };
}

export interface DetailCardsBlock {
  title: string;
  cards: DetailCard[];
}

export interface ComparisonBlock {
  title: string;
  /** Column headings, one per compared option (the first column holds the row labels). */
  columns: string[];
  rows: { label: string; cells: string[] }[];
}

export interface BudgetCalculatorCopy {
  title: string;
  intro: string;
  dailyLabel: string;
  daysLabel: string;
  submitLabel: string;
}

export interface StepsBlock {
  title: string;
  steps: string[];
}

/** Call to action shown under a module video (e.g. a link to Meta's policies). */
export interface VideoCta {
  text: string;
  label: string;
  href: string;
}

/** Closing message in the blue band at the end of a module. */
export interface ClosingBlock {
  title: string;
  text: string;
}
