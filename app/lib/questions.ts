import { Question } from './types';

/**
 * Question bank — Quiz sections 1.1, 1.2, 1.3
 * IDs follow the pattern: q{unit}-{section}-q{number}
 */
export const QUESTIONS: Record<string, Question> = {

  // ─── Quiz 1.1 — Order of Operations (no variables) ───────────────────────

  'q1-1-q1': {
    id: 'q1-1-q1',
    prompt: {
      en: 'Evaluate 6 + 3 × 4',
      ar: 'احسب 6 + 3 × 4',
    },
    options: { en: ['14', '18', '36', '21'], ar: ['14', '18', '36', '21'] },
    correctIndex: 1,
  },
  'q1-1-q2': {
    id: 'q1-1-q2',
    prompt: {
      en: 'Evaluate (8 + 5) × 2',
      ar: 'احسب (8 + 5) × 2',
    },
    options: { en: ['21', '30', '26', '16'], ar: ['21', '30', '26', '16'] },
    correctIndex: 2,
  },
  'q1-1-q3': {
    id: 'q1-1-q3',
    prompt: {
      en: 'Evaluate 20 − 3² + 7',
      ar: 'احسب 20 − 3² + 7',
    },
    options: { en: ['14', '26', '28', '18'], ar: ['14', '26', '28', '18'] },
    correctIndex: 3,
  },
  'q1-1-q4': {
    id: 'q1-1-q4',
    prompt: {
      en: 'Evaluate 18 ÷ 3 + 5 × 2',
      ar: 'احسب 18 ÷ 3 + 5 × 2',
    },
    options: { en: ['16', '22', '10', '18'], ar: ['16', '22', '10', '18'] },
    correctIndex: 0,
  },
  'q1-1-q5': {
    id: 'q1-1-q5',
    prompt: {
      en: 'Evaluate (12 − 4) ÷ 2 + 6',
      ar: 'احسب (12 − 4) ÷ 2 + 6',
    },
    options: { en: ['8', '10', '14', '12'], ar: ['8', '10', '14', '12'] },
    correctIndex: 1,
  },
  'q1-1-q6': {
    id: 'q1-1-q6',
    prompt: {
      en: 'Evaluate 9 + 4 × 3',
      ar: 'احسب 9 + 4 × 3',
    },
    options: { en: ['39', '17', '21', '24'], ar: ['39', '17', '21', '24'] },
    correctIndex: 2,
  },
  'q1-1-q7': {
    id: 'q1-1-q7',
    prompt: {
      en: 'Evaluate (7 + 6) × 3',
      ar: 'احسب (7 + 6) × 3',
    },
    options: { en: ['27', '39', '21', '42'], ar: ['27', '39', '21', '42'] },
    correctIndex: 1,
  },
  'q1-1-q8': {
    id: 'q1-1-q8',
    prompt: {
      en: 'Evaluate 15 − 2³ + 4',
      ar: 'احسب 15 − 2³ + 4',
    },
    options: { en: ['3', '11', '15', '7'], ar: ['3', '11', '15', '7'] },
    correctIndex: 1,
  },
  'q1-1-q9': {
    id: 'q1-1-q9',
    prompt: {
      en: 'Evaluate 24 ÷ 4 + 6 × 3',
      ar: 'احسب 24 ÷ 4 + 6 × 3',
    },
    options: { en: ['18', '42', '24', '30'], ar: ['18', '42', '24', '30'] },
    correctIndex: 2,
  },
  'q1-1-q10': {
    id: 'q1-1-q10',
    prompt: {
      en: 'Evaluate (10 − 3) × 5 + 2',
      ar: 'احسب (10 − 3) × 5 + 2',
    },
    options: { en: ['35', '37', '40', '47'], ar: ['35', '37', '40', '47'] },
    correctIndex: 1,
  },
  'q1-1-q11': {
    id: 'q1-1-q11',
    prompt: {
      en: 'Evaluate 5² + 3 × 2',
      ar: 'احسب 5² + 3 × 2',
    },
    options: { en: ['56', '31', '22', '16'], ar: ['56', '31', '22', '16'] },
    correctIndex: 1,
  },
  'q1-1-q12': {
    id: 'q1-1-q12',
    prompt: {
      en: 'Evaluate 30 ÷ 5 + 8 × 2',
      ar: 'احسب 30 ÷ 5 + 8 × 2',
    },
    options: { en: ['22', '44', '12', '26'], ar: ['22', '44', '12', '26'] },
    correctIndex: 0,
  },
  'q1-1-q13': {
    id: 'q1-1-q13',
    prompt: {
      en: 'Evaluate 14 − (6 × 2) + 5',
      ar: 'احسب 14 − (6 × 2) + 5',
    },
    options: { en: ['3', '7', '11', '17'], ar: ['3', '7', '11', '17'] },
    correctIndex: 1,
  },
  'q1-1-q14': {
    id: 'q1-1-q14',
    prompt: {
      en: 'Evaluate (9 + 3) × 2 − 4',
      ar: 'احسب (9 + 3) × 2 − 4',
    },
    options: { en: ['24', '16', '20', '18'], ar: ['24', '16', '20', '18'] },
    correctIndex: 2,
  },
  'q1-1-q15': {
    id: 'q1-1-q15',
    prompt: {
      en: 'Evaluate 40 ÷ (5 + 5) + 7',
      ar: 'احسب 40 ÷ (5 + 5) + 7',
    },
    options: { en: ['15', '11', '9', '47'], ar: ['15', '11', '9', '47'] },
    correctIndex: 1,
  },
  'q1-1-q16': {
    id: 'q1-1-q16',
    prompt: {
      en: 'Evaluate 3² + 6 × 4',
      ar: 'احسب 3² + 6 × 4',
    },
    options: { en: ['33', '60', '25', '27'], ar: ['33', '60', '25', '27'] },
    correctIndex: 0,
  },
  'q1-1-q17': {
    id: 'q1-1-q17',
    prompt: {
      en: 'Evaluate (18 − 6) ÷ 3 + 9',
      ar: 'احسب (18 − 6) ÷ 3 + 9',
    },
    options: { en: ['9', '21', '13', '17'], ar: ['9', '21', '13', '17'] },
    correctIndex: 2,
  },
  'q1-1-q18': {
    id: 'q1-1-q18',
    prompt: {
      en: 'Evaluate 11 + 2 × (8 − 3)',
      ar: 'احسب 11 + 2 × (8 − 3)',
    },
    options: { en: ['19', '26', '31', '21'], ar: ['19', '26', '31', '21'] },
    correctIndex: 3,
  },
  'q1-1-q19': {
    id: 'q1-1-q19',
    prompt: {
      en: 'Evaluate (20 − 8) ÷ 4 + 6²',
      ar: 'احسب (20 − 8) ÷ 4 + 6²',
    },
    options: { en: ['42', '39', '45', '15'], ar: ['42', '39', '45', '15'] },
    correctIndex: 1,
  },

  // ─── Quiz 1.2 — Evaluating Expressions with Variables ────────────────────

  'q1-2-q1': {
    id: 'q1-2-q1',
    prompt: {
      en: 'Evaluate 7 + x − 2 when x = 5',
      ar: 'احسب 7 + x − 2 عندما x = 5',
    },
    options: { en: ['8', '12', '10', '14'], ar: ['8', '12', '10', '14'] },
    correctIndex: 2,
  },
  'q1-2-q2': {
    id: 'q1-2-q2',
    prompt: {
      en: 'Evaluate 12 − y + 3 when y = 4',
      ar: 'احسب 12 − y + 3 عندما y = 4',
    },
    options: { en: ['11', '9', '15', '13'], ar: ['11', '9', '15', '13'] },
    correctIndex: 0,
  },
  'q1-2-q3': {
    id: 'q1-2-q3',
    prompt: {
      en: 'Evaluate (a + 6) − 2 when a = 3',
      ar: 'احسب (a + 6) − 2 عندما a = 3',
    },
    options: { en: ['5', '7', '11', '3'], ar: ['5', '7', '11', '3'] },
    correctIndex: 1,
  },
  'q1-2-q4': {
    id: 'q1-2-q4',
    prompt: {
      en: 'Evaluate 9 + (m − 5) when m = 8',
      ar: 'احسب 9 + (m − 5) عندما m = 8',
    },
    options: { en: ['22', '12', '6', '16'], ar: ['22', '12', '6', '16'] },
    correctIndex: 1,
  },
  'q1-2-q5': {
    id: 'q1-2-q5',
    prompt: {
      en: 'Evaluate 15 − (p + 4) when p = 6',
      ar: 'احسب 15 − (p + 4) عندما p = 6',
    },
    options: { en: ['5', '7', '25', '11'], ar: ['5', '7', '25', '11'] },
    correctIndex: 0,
  },
  'q1-2-q6': {
    id: 'q1-2-q6',
    prompt: {
      en: 'Evaluate 2x² + 3 when x = 2',
      ar: 'احسب 2x² + 3 عندما x = 2',
    },
    options: { en: ['11', '19', '7', '15'], ar: ['11', '19', '7', '15'] },
    correctIndex: 0,
  },
  'q1-2-q7': {
    id: 'q1-2-q7',
    prompt: {
      en: 'Evaluate 5y² − 4 when y = −1',
      ar: 'احسب 5y² − 4 عندما y = −1',
    },
    options: { en: ['−9', '9', '1', '−1'], ar: ['−9', '9', '1', '−1'] },
    correctIndex: 2,
  },
  'q1-2-q8': {
    id: 'q1-2-q8',
    prompt: {
      en: 'Evaluate (t − 2)² + 1 when t = 5',
      ar: 'احسب (t − 2)² + 1 عندما t = 5',
    },
    options: { en: ['14', '10', '6', '20'], ar: ['14', '10', '6', '20'] },
    correctIndex: 1,
  },
  'q1-2-q9': {
    id: 'q1-2-q9',
    prompt: {
      en: 'Evaluate 10 + (n − 3)² when n = 7',
      ar: 'احسب 10 + (n − 3)² عندما n = 7',
    },
    options: { en: ['26', '30', '18', '42'], ar: ['26', '30', '18', '42'] },
    correctIndex: 0,
  },
  'q1-2-q10': {
    id: 'q1-2-q10',
    prompt: {
      en: 'Evaluate 3a² − 2 when a = 3',
      ar: 'احسب 3a² − 2 عندما a = 3',
    },
    options: { en: ['7', '29', '79', '25'], ar: ['7', '29', '79', '25'] },
    correctIndex: 3,
  },
  'q1-2-q11': {
    id: 'q1-2-q11',
    prompt: {
      en: 'Evaluate 8 − (x + 1) + 4 when x = 6',
      ar: 'احسب 8 − (x + 1) + 4 عندما x = 6',
    },
    options: { en: ['17', '3', '5', '7'], ar: ['17', '3', '5', '7'] },
    correctIndex: 2,
  },
  'q1-2-q12': {
    id: 'q1-2-q12',
    prompt: {
      en: 'Evaluate (y + 2) − (y − 3) when y = 9',
      ar: 'احسب (y + 2) − (y − 3) عندما y = 9',
    },
    options: { en: ['5', '19', '1', '14'], ar: ['5', '19', '1', '14'] },
    correctIndex: 0,
  },
  'q1-2-q13': {
    id: 'q1-2-q13',
    prompt: {
      en: 'Evaluate 6 + 2t − 5 when t = 4',
      ar: 'احسب 6 + 2t − 5 عندما t = 4',
    },
    options: { en: ['13', '9', '11', '7'], ar: ['13', '9', '11', '7'] },
    correctIndex: 1,
  },
  'q1-2-q14': {
    id: 'q1-2-q14',
    prompt: {
      en: 'Evaluate (m + 7) − 3 + m when m = 2',
      ar: 'احسب (m + 7) − 3 + m عندما m = 2',
    },
    options: { en: ['10', '8', '4', '12'], ar: ['10', '8', '4', '12'] },
    correctIndex: 1,
  },
  'q1-2-q15': {
    id: 'q1-2-q15',
    prompt: {
      en: 'Evaluate 11 − (p − 2) + 5 when p = 8',
      ar: 'احسب 11 − (p − 2) + 5 عندما p = 8',
    },
    options: { en: ['16', '4', '10', '20'], ar: ['16', '4', '10', '20'] },
    correctIndex: 2,
  },

  // ─── Quiz 1.3 — Simplifying Expressions ──────────────────────────────────

  'q1-3-q1': {
    id: 'q1-3-q1',
    prompt: {
      en: 'Simplify 8x + 5x − 3',
      ar: 'بسّط 8x + 5x − 3',
    },
    options: { en: ['3x − 3', '13x − 3', '13x + 3', '40x − 3'], ar: ['3x − 3', '13x − 3', '13x + 3', '40x − 3'] },
    correctIndex: 1,
  },
  'q1-3-q2': {
    id: 'q1-3-q2',
    prompt: {
      en: 'Simplify −6a + 2a + 7',
      ar: 'بسّط −6a + 2a + 7',
    },
    options: { en: ['−4a + 7', '4a + 7', '−8a + 7', '−4a − 7'], ar: ['−4a + 7', '4a + 7', '−8a + 7', '−4a − 7'] },
    correctIndex: 0,
  },
  'q1-3-q3': {
    id: 'q1-3-q3',
    prompt: {
      en: 'Simplify 9y − 4y + 6 − 2',
      ar: 'بسّط 9y − 4y + 6 − 2',
    },
    options: { en: ['5y + 8', '13y + 4', '5y + 4', '5y − 4'], ar: ['5y + 8', '13y + 4', '5y + 4', '5y − 4'] },
    correctIndex: 2,
  },
  'q1-3-q4': {
    id: 'q1-3-q4',
    prompt: {
      en: 'Simplify 12m − 7m + 5',
      ar: 'بسّط 12m − 7m + 5',
    },
    options: { en: ['5m + 5', '19m + 5', '5m − 5', 'm + 5'], ar: ['5m + 5', '19m + 5', '5m − 5', 'm + 5'] },
    correctIndex: 0,
  },
  'q1-3-q5': {
    id: 'q1-3-q5',
    prompt: {
      en: 'Simplify −3n + 8n − 4',
      ar: 'بسّط −3n + 8n − 4',
    },
    options: { en: ['11n − 4', '5n + 4', '5n − 4', '−5n − 4'], ar: ['11n − 4', '5n + 4', '5n − 4', '−5n − 4'] },
    correctIndex: 2,
  },
  'q1-3-q6': {
    id: 'q1-3-q6',
    prompt: {
      en: 'Simplify 6x − 2x + 9',
      ar: 'بسّط 6x − 2x + 9',
    },
    options: { en: ['4x + 9', '8x + 9', '4x − 9', '−4x + 9'], ar: ['4x + 9', '8x + 9', '4x − 9', '−4x + 9'] },
    correctIndex: 0,
  },
  'q1-3-q7': {
    id: 'q1-3-q7',
    prompt: {
      en: 'Simplify −5a + 9a − 1',
      ar: 'بسّط −5a + 9a − 1',
    },
    options: { en: ['14a − 1', '4a + 1', '−4a − 1', '4a − 1'], ar: ['14a − 1', '4a + 1', '−4a − 1', '4a − 1'] },
    correctIndex: 3,
  },
  'q1-3-q8': {
    id: 'q1-3-q8',
    prompt: {
      en: 'Simplify 10y + 3y − 8',
      ar: 'بسّط 10y + 3y − 8',
    },
    options: { en: ['13y + 8', '7y − 8', '13y − 8', '30y − 8'], ar: ['13y + 8', '7y − 8', '13y − 8', '30y − 8'] },
    correctIndex: 2,
  },
  'q1-3-q9': {
    id: 'q1-3-q9',
    prompt: {
      en: 'Simplify 14m − 6m + 2',
      ar: 'بسّط 14m − 6m + 2',
    },
    options: { en: ['8m + 2', '20m + 2', '8m − 2', '−8m + 2'], ar: ['8m + 2', '20m + 2', '8m − 2', '−8m + 2'] },
    correctIndex: 0,
  },
  'q1-3-q10': {
    id: 'q1-3-q10',
    prompt: {
      en: 'Simplify −7n + 4n + 6',
      ar: 'بسّط −7n + 4n + 6',
    },
    options: { en: ['3n + 6', '−11n + 6', '−3n − 6', '−3n + 6'], ar: ['3n + 6', '−11n + 6', '−3n − 6', '−3n + 6'] },
    correctIndex: 3,
  },
  'q1-3-q11': {
    id: 'q1-3-q11',
    prompt: {
      en: 'Simplify 3x + 7x − 5',
      ar: 'بسّط 3x + 7x − 5',
    },
    options: { en: ['10x + 5', '10x − 5', '4x − 5', '21x − 5'], ar: ['10x + 5', '10x − 5', '4x − 5', '21x − 5'] },
    correctIndex: 1,
  },
  'q1-3-q12': {
    id: 'q1-3-q12',
    prompt: {
      en: 'Simplify −8a + 5a + 3',
      ar: 'بسّط −8a + 5a + 3',
    },
    options: { en: ['−3a + 3', '3a + 3', '−13a + 3', '−3a − 3'], ar: ['−3a + 3', '3a + 3', '−13a + 3', '−3a − 3'] },
    correctIndex: 0,
  },
  'q1-3-q13': {
    id: 'q1-3-q13',
    prompt: {
      en: 'Simplify 11y − 3y + 4',
      ar: 'بسّط 11y − 3y + 4',
    },
    options: { en: ['14y + 4', '8y − 4', '8y + 4', '−8y + 4'], ar: ['14y + 4', '8y − 4', '8y + 4', '−8y + 4'] },
    correctIndex: 2,
  },
  'q1-3-q14': {
    id: 'q1-3-q14',
    prompt: {
      en: 'Simplify 13m − 9m − 2',
      ar: 'بسّط 13m − 9m − 2',
    },
    options: { en: ['4m + 2', '22m − 2', '4m − 2', '−4m − 2'], ar: ['4m + 2', '22m − 2', '4m − 2', '−4m − 2'] },
    correctIndex: 2,
  },
  'q1-3-q15': {
    id: 'q1-3-q15',
    prompt: {
      en: 'Simplify −2n + 6n − 7',
      ar: 'بسّط −2n + 6n − 7',
    },
    options: { en: ['4n + 7', '4n − 7', '−4n − 7', '8n − 7'], ar: ['4n + 7', '4n − 7', '−4n − 7', '8n − 7'] },
    correctIndex: 1,
  },
  'q1-3-q16': {
    id: 'q1-3-q16',
    prompt: {
      en: 'Simplify 4x + 9x − 6',
      ar: 'بسّط 4x + 9x − 6',
    },
    options: { en: ['13x + 6', '5x − 6', '36x − 6', '13x − 6'], ar: ['13x + 6', '5x − 6', '36x − 6', '13x − 6'] },
    correctIndex: 3,
  },
  'q1-3-q17': {
    id: 'q1-3-q17',
    prompt: {
      en: 'Simplify −9a + 2a + 8',
      ar: 'بسّط −9a + 2a + 8',
    },
    options: { en: ['7a + 8', '−7a + 8', '−7a − 8', '11a + 8'], ar: ['7a + 8', '−7a + 8', '−7a − 8', '11a + 8'] },
    correctIndex: 1,
  },
  'q1-3-q18': {
    id: 'q1-3-q18',
    prompt: {
      en: 'Simplify 7y + 8y − 5',
      ar: 'بسّط 7y + 8y − 5',
    },
    options: { en: ['15y + 5', '15y − 5', '56y − 5', 'y − 5'], ar: ['15y + 5', '15y − 5', '56y − 5', 'y − 5'] },
    correctIndex: 1,
  },
  'q1-3-q19': {
    id: 'q1-3-q19',
    prompt: {
      en: 'Simplify 15m − 8m + 1',
      ar: 'بسّط 15m − 8m + 1',
    },
    options: { en: ['7m + 1', '23m + 1', '7m − 1', '−7m + 1'], ar: ['7m + 1', '23m + 1', '7m − 1', '−7m + 1'] },
    correctIndex: 0,
  },
  'q1-3-q20': {
    id: 'q1-3-q20',
    prompt: {
      en: 'Simplify −4n + 10n − 3',
      ar: 'بسّط −4n + 10n − 3',
    },
    options: { en: ['6n + 3', '−6n − 3', '6n − 3', '14n − 3'], ar: ['6n + 3', '−6n − 3', '6n − 3', '14n − 3'] },
    correctIndex: 2,
  },
};
