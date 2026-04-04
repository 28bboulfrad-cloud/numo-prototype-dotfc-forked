import { Question } from './types';

export const QUESTIONS: Record<string, Question> = {
  '1-1-q1': {
    id: '1-1-q1',
    prompt: {
      en: 'Evaluate 9 + 2x when x = 4',
      ar: 'احسب 9 + 2x عندما x = 4',
    },
    options: {
      en: ['11', '13', '17', '18'],
      ar: ['11', '13', '17', '18'],
    },
    correctIndex: 2,
  },

  '1-1-q2': {
    id: '1-1-q2',
    prompt: {
      en: 'Evaluate 3y − 5 when y = 7',
      ar: 'احسب 3y − 5 عندما y = 7',
    },
    options: {
      en: ['16', '21', '10', '5'],
      ar: ['16', '21', '10', '5'],
    },
    correctIndex: 0,
  },

  // add more...
};
