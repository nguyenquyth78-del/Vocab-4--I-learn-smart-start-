export interface VocabularyItem {
  id: string;
  unit: string;
  unit_order: number;
  topic: string;
  word: string;
  ipa: string;
  meaning: string;
  example?: string;
}

export type QuizType = 'spelling' | 'listening' | 'meaning';

export interface Progress {
  score: number;
  completedUnits: string[];
  totalAnswers: number;
  correctAnswers: number;
}
