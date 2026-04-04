import { Lesson } from './types';
import { VIDEOS } from './videos';

export const LESSONS: Record<string, Lesson> = {
  'lesson-1': {
    id: 'lesson-1',
    title: {
      en: 'Order of Operations (1)',
      ar: 'ترتيب العمليات (١)',
    },
    videoUrl: VIDEOS['lesson-1'],
    questionIds: ['q1-1-q1', 'q1-1-q2', 'q1-1-q3', 'q1-1-q4', 'q1-1-q5'],
    theme: 'neutral',
  },

  'lesson-2': {
    id: 'lesson-2',
    title: {
      en: 'Order of Operations (2)',
      ar: 'ترتيب العمليات (٢)',
    },
    videoUrl: VIDEOS['lesson-2'],
    questionIds: ['q1-1-q6', 'q1-1-q7', 'q1-1-q8', 'q1-1-q9', 'q1-1-q10'],
    theme: 'neutral',
  },

  'lesson-3': {
    id: 'lesson-3',
    title: {
      en: 'Evaluating Expressions',
      ar: 'تقييم التعابير',
    },
    videoUrl: VIDEOS['lesson-3'],
    questionIds: ['q1-2-q1', 'q1-2-q2', 'q1-2-q3', 'q1-2-q4', 'q1-2-q5'],
    theme: 'neutral',
  },

  'lesson-4': {
    id: 'lesson-4',
    title: {
      en: 'Evaluating with Exponents',
      ar: 'التقييم مع الأسس',
    },
    videoUrl: VIDEOS['lesson-4'],
    questionIds: ['q1-2-q6', 'q1-2-q7', 'q1-2-q8', 'q1-2-q9', 'q1-2-q10'],
    theme: 'neutral',
  },

  'lesson-5': {
    id: 'lesson-5',
    title: {
      en: 'Simplifying Expressions (1)',
      ar: 'تبسيط التعابير (١)',
    },
    videoUrl: VIDEOS['lesson-5'],
    questionIds: ['q1-3-q1', 'q1-3-q2', 'q1-3-q3', 'q1-3-q4', 'q1-3-q5'],
    theme: 'neutral',
  },

  'lesson-6': {
    id: 'lesson-6',
    title: {
      en: 'Simplifying Expressions (2)',
      ar: 'تبسيط التعابير (٢)',
    },
    videoUrl: VIDEOS['lesson-6'],
    questionIds: ['q1-3-q6', 'q1-3-q7', 'q1-3-q8', 'q1-3-q9', 'q1-3-q10'],
    theme: 'neutral',
  },
};
