'use client'

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type Lang = 'en' | 'ar';

const STRINGS = {
  en: {
    title: 'Lesson 1: Questions',
    nextUp: 'Next Up: Finish Lesson',
    prev: 'Previous',
    next: 'Next',
    finish: 'Finish lesson',
    questionLabel: 'Question',
    selectOne: 'Select one answer to continue.',
    check: 'Check answer',
    correct: 'Correct! ✅',
    wrongTryAgain: 'Not quite — try again.',
    wrongMovingOn: 'Not quite — moving on.',
  },
  ar: {
    title: 'الدرس 1: الأسئلة',
    nextUp: 'التالي: إنهاء الدرس',
    prev: 'السابق',
    next: 'التالي',
    finish: 'إنهاء الدرس',
    questionLabel: 'سؤال',
    selectOne: 'اختر إجابة للمتابعة.',
    check: 'تحقق من الإجابة',
    correct: 'صحيح! ✅',
    wrongTryAgain: 'ليست صحيحة — حاول مرة أخرى.',
    wrongMovingOn: 'ليست صحيحة — سننتقل للسؤال التالي.',
  },
};

type Question = {
  id: string;
  imageSrc: string;
  prompt: { en: string; ar: string };
  options: { en: string[]; ar: string[] };
  correctIndex: number;
};

const QUESTIONS: Question[] = [
  {
    id: 'q1',
    imageSrc: '/content/question-1.png',
    prompt: {
      en: 'If a right triangle has legs with the values 6 and 8, what is the value of x (the hypotenuse)?',
      ar: 'إذا كان للمثلث القائم ضلعان طولهما ٦ و٨، فما قيمة x (الوتر)؟',
    },
    options: {
      en: ['8', '9', '10', '12'],
      ar: ['٨', '٩', '١٠', '١٢'],
    },
    correctIndex: 2,
  },
  {
    id: 'q2',
    imageSrc: '/content/question-2.png',
    prompt: {
      en: 'If a right triangle has legs with the values 9 and 12, what is the value of x (the hypotenuse)?',
      ar: 'إذا كان للمثلث القائم ضلعان طولهما ٩ و١٢، فما قيمة x (الوتر)؟',
    },
    options: {
      en: ['13', '14', '15', '18'],
      ar: ['١٣', '١٤', '١٥', '١٨'],
    },
    correctIndex: 2,
  },
];

export default function GuidedPracticePage() {
  const router = useRouter();

  const [language, setLanguage] = useState<Lang>('en');

  useEffect(() => {
    const savedLang = (localStorage.getItem('numo-language') as Lang | null) ?? 'en';
    if (savedLang === 'en' || savedLang === 'ar') setLanguage(savedLang);
  }, []);

  const t = STRINGS[language];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [attempts, setAttempts] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState<Record<string, 'none' | 'correct' | 'wrong'>>({});
  const [completed, setCompleted] = useState<Record<string, boolean>>({});

  const current = QUESTIONS[currentIndex];
  const total = QUESTIONS.length;
  const selected = answers[current.id];
  const currentAttempts = attempts[current.id] ?? 0;
  const currentFeedback = feedback[current.id] ?? 'none';
  const isCurrentCompleted = completed[current.id] ?? false;

  const completedCount = Object.values(completed).filter(Boolean).length;
  const allAnswered = completedCount === total;

  const handleFinishLesson = () => {
    let correct = 0;
    for (const q of QUESTIONS) {
      if (answers[q.id] === q.correctIndex) correct += 1;
    }

    localStorage.setItem('lesson-1-correct', String(correct));
    localStorage.setItem('lesson-1-total', String(total));
    localStorage.setItem('lesson-1-questions-complete', 'true');
    router.push('/student/1/reward');
  };

  const goNext = () => {
    setCurrentIndex((i) => Math.min(total - 1, i + 1));
  };

  const handleCheck = () => {
    if (selected === undefined || isCurrentCompleted) return;

    const isCorrect = selected === current.correctIndex;

    if (isCorrect) {
      setFeedback((prev) => ({ ...prev, [current.id]: 'correct' }));
      setCompleted((prev) => ({ ...prev, [current.id]: true }));
      return;
    }

    // wrong
    if (currentAttempts === 0) {
      setAttempts((prev) => ({ ...prev, [current.id]: 1 }));
      setFeedback((prev) => ({ ...prev, [current.id]: 'wrong' }));
      return;
    }

    // second wrong -> move on
    setFeedback((prev) => ({ ...prev, [current.id]: 'wrong' }));
    setCompleted((prev) => ({ ...prev, [current.id]: true }));

    // brief moment to read feedback, then auto-advance
    window.setTimeout(() => {
      goNext();
    }, 700);
  };

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#F7F4EC] text-[#1f2937] flex items-center justify-center"
    >
      <main className="w-full max-w-3xl px-8 sm:px-10 py-12 flex flex-col gap-8 rounded-2xl bg-white/70 backdrop-blur border border-[#E6DEC7] shadow-sm">
        {/* Title */}
        <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>

        {/* Question Card */}
        <div className="rounded-2xl bg-white/60 backdrop-blur border border-[#E6DEC7] shadow-sm p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="text-sm font-medium text-[#6b7280]">
              {t.questionLabel} {currentIndex + 1} / {total}
            </div>
            {!allAnswered && !isCurrentCompleted && (
              <div className="text-xs text-[#6b7280]">
                {t.selectOne}
              </div>
            )}
          </div>

          <div className="mt-4 rounded-2xl overflow-hidden border border-[#E6DEC7] bg-black/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.imageSrc} alt={current.prompt[language]} className="w-full h-auto" />
          </div>

          <h2 className="mt-5 text-lg sm:text-xl font-semibold text-[#1f2937]">
            {current.prompt[language]}
          </h2>

          <div className="mt-4 grid gap-3">
            {current.options[language].map((opt, idx) => {
              const isSelected = selected === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isCurrentCompleted}
                  onClick={() =>
                    setAnswers((prev) => ({
                      ...prev,
                      [current.id]: idx,
                    }))
                  }
                  className={
                    "w-full text-left rounded-2xl border px-4 py-3 text-sm sm:text-base transition " +
                    (isSelected
                      ? "border-[#6E93B8] bg-[#CFE0F0] text-[#1f2937] shadow-sm"
                      : (isCurrentCompleted
                          ? "border-[#E6DEC7] bg-white/40 opacity-70 cursor-not-allowed"
                          : "border-[#E6DEC7] bg-white/60 hover:shadow-sm"))
                  }
                >
                  <span
                    className={
                      "inline-flex items-center justify-center w-7 h-7 mr-3 rounded-full text-sm font-semibold transition " +
                      (isSelected
                        ? "bg-[#6E93B8] text-white"
                        : "bg-white border border-[#E6DEC7] text-[#1f2937]")
                    }
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="text-sm font-medium">
              {currentFeedback === 'correct' && (
                <span className="text-emerald-700">{t.correct}</span>
              )}
              {currentFeedback === 'wrong' && !isCurrentCompleted && (
                <span className="text-rose-700">{t.wrongTryAgain}</span>
              )}
              {currentFeedback === 'wrong' && isCurrentCompleted && currentAttempts >= 1 && (
                <span className="text-rose-700">{t.wrongMovingOn}</span>
              )}
            </div>

            <button
              type="button"
              onClick={handleCheck}
              disabled={selected === undefined || isCurrentCompleted}
              className={
                "rounded-xl bg-[#6E93B8] text-white px-4 py-2 text-sm font-medium shadow-md transition " +
                (selected === undefined || isCurrentCompleted
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:shadow-lg hover:brightness-105 active:brightness-95")
              }
            >
              {t.check}
            </button>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              disabled={currentIndex === 0}
              className={
                "rounded-xl border border-[#E6DEC7] bg-white/60 backdrop-blur px-4 py-2 text-sm font-medium shadow-sm transition " +
                (currentIndex === 0 ? "opacity-50 cursor-not-allowed" : "hover:shadow-md hover:-translate-y-0.5")
              }
            >
              {t.prev}
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={currentIndex === total - 1 || !isCurrentCompleted}
              className={
                "rounded-xl bg-[#6E93B8] text-white px-4 py-2 text-sm font-medium shadow-md transition " +
                (currentIndex === total - 1 || !isCurrentCompleted
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:shadow-lg hover:brightness-105 active:brightness-95")
              }
            >
              {t.next}
            </button>
          </div>
        </div>

        {/* Finish */}
        <div className="flex flex-col gap-2">
          <span className="text-sm text-[#6b7280]">{t.nextUp}</span>
          <button
            onClick={handleFinishLesson}
            disabled={!allAnswered}
            className={
              "inline-flex w-fit rounded-xl bg-[#6E93B8] px-6 py-2 text-white font-medium shadow-md transition " +
              (!allAnswered ? "opacity-50 cursor-not-allowed" : "hover:shadow-lg hover:brightness-105 active:brightness-95")
            }
          >
            {t.finish}
          </button>
        </div>
      </main>
    </div>
  );
}