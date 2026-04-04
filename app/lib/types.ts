export type Lang = 'en' | 'ar';

export type Question = {
  id: string;
  prompt: { en: string; ar: string };
  options: { en: string[]; ar: string[] };
  correctIndex: number;
  imageSrc?: string;
};

export type Lesson = {
  id: string;
  title: { en: string; ar: string };
  videoUrl?: string;
  questionIds: string[];
  theme: string;
};