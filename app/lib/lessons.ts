import { Lesson } from './types';

export const LESSONS: Record<string, Lesson> = {
  'lesson-1': {
    id: 'lesson-1',
    title: {
      en: 'Evaluating Expressions (1)',
      ar: 'تقييم التعابير (١)',
    },
    videoUrl: '/videos/expressions-1.mp4',
    questionIds: ['1-1-q1', '1-1-q2', '1-1-q3', '1-1-q4', '1-1-q5'],
    theme: 'neutral',
  },

  'lesson-2': {
    id: 'lesson-2',
    title: {
      en: 'Evaluating Expressions (2)',
      ar: 'تقييم التعابير (٢)',
    },
    videoUrl: '/videos/expressions-2.mp4',
    questionIds: ['1-2-q1', '1-2-q2', '1-2-q3', '1-2-q4', '1-2-q5'],
    theme: 'neutral',
  },

  'lesson-3': {
    id: 'lesson-3',
    title: {
      en: 'Simplifying Expressions (1)',
      ar: 'تبسيط التعابير (١)',
    },
    videoUrl: '/videos/simplify-1.mp4',
    questionIds: ['1-3-q1', '1-3-q2', '1-3-q3', '1-3-q4', '1-3-q5'],
    theme: 'neutral',
  },

  'lesson-4': {
    id: 'lesson-4',
    title: {
      en: 'Simplifying Expressions (2)',
      ar: 'تبسيط التعابير (٢)',
    },
    videoUrl: '/videos/simplify-2.mp4',
    questionIds: ['1-3-q6', '1-3-q7', '1-3-q8', '1-3-q9', '1-3-q10'],
    theme: 'neutral',
  },

  'lesson-5': {
    id: 'lesson-5',
    title: {
      en: 'Mixed Practice (1)',
      ar: 'تمارين مختلطة (١)',
    },
    questionIds: ['1-1-q1', '1-2-q2', '1-3-q3', '1-1-q4', '1-2-q5'],
    theme: 'neutral',
  },

  'lesson-6': {
    id: 'lesson-6',
    title: {
      en: 'Mixed Practice (2)',
      ar: 'تمارين مختلطة (٢)',
    },
    questionIds: ['1-2-q6', '1-3-q7', '1-1-q8', '1-2-q9', '1-3-q10'],
    theme: 'neutral',
  },
};
