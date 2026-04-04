export type Lang = 'en' | 'ar';

export type Lesson = {
  id: string;
  title: Record<Lang, string>;
  videoUrl?: string;
  questionIds: string[];
  theme: string;
};

export type Question = {
  id: string;
  prompt: Record<Lang, string>;
  options: Record<Lang, string[]>;
  correctIndex: number;
};
