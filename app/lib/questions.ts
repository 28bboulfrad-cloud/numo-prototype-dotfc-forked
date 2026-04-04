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

  '1-1-q3': {
    id: '1-1-q3',
    prompt: {
      en: 'Evaluate 2a + 3b when a = 5, b = 2',
      ar: 'احسب 2a + 3b عندما a = 5, b = 2',
    },
    options: {
      en: ['16', '12', '20', '14'],
      ar: ['16', '12', '20', '14'],
    },
    correctIndex: 0,
  },

  '1-1-q4': {
    id: '1-1-q4',
    prompt: {
      en: 'Evaluate x² when x = 6',
      ar: 'احسب x² عندما x = 6',
    },
    options: {
      en: ['12', '36', '18', '30'],
      ar: ['12', '36', '18', '30'],
    },
    correctIndex: 1,
  },

  '1-1-q5': {
    id: '1-1-q5',
    prompt: {
      en: 'Evaluate 4n − 7 when n = 3',
      ar: 'احسب 4n − 7 عندما n = 3',
    },
    options: {
      en: ['5', '19', '9', '7'],
      ar: ['5', '19', '9', '7'],
    },
    correctIndex: 0,
  },

  '1-2-q1': {
    id: '1-2-q1',
    prompt: {
      en: 'Evaluate 5x + 1 when x = 3',
      ar: 'احسب 5x + 1 عندما x = 3',
    },
    options: {
      en: ['14', '16', '18', '20'],
      ar: ['14', '16', '18', '20'],
    },
    correctIndex: 1,
  },

  '1-2-q2': {
    id: '1-2-q2',
    prompt: {
      en: 'Evaluate 2m − 4 when m = 9',
      ar: 'احسب 2m − 4 عندما m = 9',
    },
    options: {
      en: ['14', '22', '13', '12'],
      ar: ['14', '22', '13', '12'],
    },
    correctIndex: 0,
  },

  '1-3-q1': {
    id: '1-3-q1',
    prompt: {
      en: 'Simplify 3x + 2x',
      ar: 'بسّط 3x + 2x',
    },
    options: {
      en: ['6x', '5x', '5x²', 'x⁵'],
      ar: ['6x', '5x', '5x²', 'x⁵'],
    },
    correctIndex: 1,
  },

  '1-3-q2': {
    id: '1-3-q2',
    prompt: {
      en: 'Simplify 7y − 3y',
      ar: 'بسّط 7y − 3y',
    },
    options: {
      en: ['4y', '10y', '4', 'y⁴'],
      ar: ['4y', '10y', '4', 'y⁴'],
    },
    correctIndex: 0,
  },
};
