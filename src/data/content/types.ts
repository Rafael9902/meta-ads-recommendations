/** Shapes of the content blocks shared by the module pages. */

export interface KeyPoint {
  title: string;
  text: string;
}

export interface KeyPointsBlock {
  title: string;
  items: KeyPoint[];
}

export interface RecommendationsBlock {
  title: string;
  items: string[];
}

export interface ChecklistBlock {
  title: string;
  intro: string;
  items: string[];
}

export interface QuizOption {
  label: string;
  correct?: boolean;
}

export interface QuizQuestion {
  prompt: string;
  /** One or more options can be correct. */
  options: QuizOption[];
}

export interface QuizBlock {
  title: string;
  intro: string;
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
