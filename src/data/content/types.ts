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
