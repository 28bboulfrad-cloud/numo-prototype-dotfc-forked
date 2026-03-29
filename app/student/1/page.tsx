'use client';

import Link from "next/link";
import { useEffect, useState } from "react";

type Lang = 'en' | 'ar';

const STRINGS = {
  en: {
    reset: 'Reset Progress',
    student: 'Sample Student',
    age: 'Age',
    completedSection: 'Intro to right triangles',
    lessonProgress: 'Lesson Progress',
    explanation: 'Explanation',
    questions: 'Questions',
    futureSection: 'Pythagorean theorem',
    futureLesson: 'Future lesson',
    back: '← Back to Students',
    completed: 'Lesson Complete',
    settings: 'Settings',
    studentSettingsTitle: 'Student Settings',
    studentSettingsDesc: 'Choose your language.',
    cancel: 'Cancel',
    save: 'Save',
    english: 'English',
    arabic: 'العربية',
  },
  ar: {
    reset: 'إعادة التقدم',
    student: 'طالب تجريبي',
    age: 'العمر',
    completedSection: 'مقدمة في المثلثات القائمة',
    lessonProgress: 'تقدم الدرس',
    explanation: 'الشرح',
    questions: 'الأسئلة',
    futureSection: 'نظرية فيثاغورس',
    futureLesson: 'درس قادم',
    back: 'رجوع إلى الطلاب ←',
    completed: 'اكتمل الدرس',
    settings: 'الإعدادات',
    studentSettingsTitle: 'إعدادات الطالب',
    studentSettingsDesc: 'اختر لغتك.',
    cancel: 'إلغاء',
    save: 'حفظ',
    english: 'الإنجليزية',
    arabic: 'العربية',
  },
};

export default function StudentPage() {
  const [language, setLanguage] = useState<Lang>('en');
  const [studentSettingsEnabled, setStudentSettingsEnabled] = useState<boolean>(false);
  const [showStudentSettings, setShowStudentSettings] = useState<boolean>(false);
  const [draftLanguage, setDraftLanguage] = useState<Lang>('en');
  const [lessonCompleted, setLessonCompleted] = useState<boolean | null>(null);
  const [explanationComplete, setExplanationComplete] = useState<boolean>(false);
  const [questionsComplete, setQuestionsComplete] = useState<boolean>(false);

  // Only run on client
  useEffect(() => {
    const savedLang = (localStorage.getItem('numo-language') as Lang | null) ?? 'en';
    if (savedLang === 'en' || savedLang === 'ar') setLanguage(savedLang);

    const studentSettingsToggle = localStorage.getItem('numo-student-settings-enabled') === 'true';
    setStudentSettingsEnabled(studentSettingsToggle);
    setDraftLanguage(savedLang === 'ar' ? 'ar' : 'en');

    const completed = localStorage.getItem("lesson-1-completed") === "true";
    const explanation = localStorage.getItem("lesson-1-explanation-complete") === "true";
    const questions = localStorage.getItem("lesson-1-questions-complete") === "true";

    setLessonCompleted(completed);
    setExplanationComplete(explanation);
    setQuestionsComplete(questions);
  }, []);

  const t = STRINGS[language];

  const handleReset = () => {
    localStorage.removeItem("lesson-1-completed");
    localStorage.removeItem("lesson-1-explanation-complete");
    localStorage.removeItem("lesson-1-questions-complete");
    setLessonCompleted(false);
    setExplanationComplete(false);
    setQuestionsComplete(false);
  };

  const handleSaveStudentSettings = () => {
    try {
      localStorage.setItem('numo-language', draftLanguage);
    } catch {
      // ignore
    }
    setLanguage(draftLanguage);
    setShowStudentSettings(false);
  };

  // Don't render anything until we know client state
  if (lessonCompleted === null) return null;

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#F7F4EC] text-[#1f2937] flex flex-col items-center"
    >
      {/* Top Actions */}
      <div className="w-full max-w-3xl px-6 py-4 flex justify-end">
        {studentSettingsEnabled && (
          <button
            onClick={() => setShowStudentSettings(true)}
            className="rounded-xl border border-[#E6DEC7] bg-white/60 backdrop-blur px-4 py-2 text-sm font-medium text-[#1f2937] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition"
          >
            {t.settings}
          </button>
        )}
      </div>

      <main className="w-full max-w-3xl px-6 py-6 flex flex-col gap-8">
        {/* Student Info */}
        <div className="w-full rounded-2xl bg-white/70 backdrop-blur border border-[#E6DEC7] shadow-sm p-6">
          <h1 className="text-3xl font-semibold tracking-tight">{t.student}</h1>
          <p className="text-sm text-[#6b7280] mt-1">{t.age}: 8</p>
        </div>

        {/* Lesson Path */}
        <div className="relative flex flex-col items-center gap-16 w-full rounded-2xl bg-white/60 backdrop-blur border border-[#E6DEC7] shadow-sm p-8">
          {/* SVG Pathway */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 200 1080"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Solid line: from start to just after current lesson */}
            <path
              d="M100 80
                 C100 200, 50 300, 100 400
                 S150 600, 100 700"
              stroke="#6b7280"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Dotted line: from after 'Pythagorean theorem' label to end */}
            <path
              d="M100 700
                 S50 860, 100 880"
              stroke="#6b7280"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              strokeDasharray="8 12"
            />
          </svg>

          {/* Completed Section Label */}
          <div className="w-full -mt-2 flex items-center gap-4 text-sm text-[#4b5563]">
            <div className="flex-1 h-px bg-[#E6DEC7]" />
            <span className="whitespace-nowrap">{t.completedSection}</span>
            <div className="flex-1 h-px bg-[#E6DEC7]" />
          </div>

          {/* Completed Lesson */}
          <div className="relative group z-10 -translate-x-8">
            <div className="w-24 h-24 rounded-full bg-[#CFE0F0] flex items-center justify-center shadow-md ring-1 ring-[#E6DEC7]">
              <span className="text-3xl font-bold text-[#1f2937]">✓</span>
            </div>

            <div className="absolute left-1/2 top-full mt-4 -translate-x-1/2 w-52 rounded-2xl bg-white/80 backdrop-blur border border-[#E6DEC7] shadow-lg opacity-0 group-hover:opacity-100 transition">
              <div className="p-3 text-sm text-[#6b7280] text-center">
                {t.completed}
              </div>
            </div>
          </div>

          {/* Current Lesson */}
          <div className="relative group z-30 translate-x-6">
            <Link
              href="/student/1/video"
              className="w-24 h-24 rounded-full bg-[#6E93B8] flex items-center justify-center text-white shadow-lg transition-transform hover:shadow-xl hover:scale-105 relative ring-1 ring-[#E6DEC7]"
            >
              {!lessonCompleted && <span className="text-3xl">★</span>}
              {lessonCompleted && <span className="text-3xl">✓</span>}

              {/* Progress Bar Overlay */}
              <div className="absolute left-1/2 top-full mt-4 -translate-x-1/2 w-60 rounded-2xl bg-white/80 backdrop-blur border border-[#E6DEC7] shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                <div className="p-4 flex flex-col items-center">
                  <div className="text-sm font-semibold text-[#1f2937] mb-2 tracking-tight">{t.lessonProgress}</div>
                  <div className="flex w-full gap-1">
                    {/* Explanation Segment */}
                    <div className="flex-1 flex flex-col items-center">
                      <div className={`w-full h-3 rounded-full ${explanationComplete ? 'bg-[#6E93B8]' : 'bg-[#E6DEC7]/60'}`} />
                      <span className="text-xs text-[#6b7280] mt-1">{t.explanation}</span>
                    </div>
                    {/* Questions Segment */}
                    <div className="flex-1 flex flex-col items-center">
                      <div className={`w-full h-3 rounded-full ${questionsComplete ? 'bg-[#6E93B8]' : 'bg-[#E6DEC7]/60'}`} />
                      <span className="text-xs text-[#6b7280] mt-1">{t.questions}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Future Section Label */}
          <div className="w-full relative z-20 bg-transparent py-4 flex items-center gap-4 text-sm text-[#4b5563]">
            <div className="flex-1 h-px bg-[#E6DEC7]" />
            <span className="whitespace-nowrap bg-[#F7F4EC] px-3">
              {t.futureSection}
            </span>
            <div className="flex-1 h-px bg-[#E6DEC7]" />
          </div>

          {/* Future Lesson */}
          <div className="relative group z-10 translate-x-0">
            <div className="w-20 h-20 rounded-full bg-[#E6DEC7]/70 text-[#6b7280] flex items-center justify-center text-lg font-semibold ring-1 ring-[#E6DEC7]">
              ○
            </div>

            <div className="absolute left-1/2 top-full mt-4 -translate-x-1/2 w-52 rounded-2xl bg-white/80 backdrop-blur border border-[#E6DEC7] shadow-lg opacity-0 group-hover:opacity-100 transition">
              <div className="p-3 text-sm text-[#6b7280] text-center">
                {t.futureLesson}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="text-sm text-[#6E93B8] hover:underline"
          >
            {t.back}
          </Link>

          <button
            onClick={handleReset}
            className="rounded-xl bg-[#6E93B8] text-white px-4 py-2 text-sm font-medium shadow-md hover:shadow-lg hover:brightness-105 active:brightness-95 transition"
          >
            {t.reset}
          </button>
        </div>
      </main>

      {showStudentSettings && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-6">
          <div className="w-full max-w-sm rounded-2xl bg-white/80 backdrop-blur border border-[#E6DEC7] shadow-lg p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">{t.studentSettingsTitle}</h2>
                <p className="mt-1 text-sm text-[#6b7280]">{t.studentSettingsDesc}</p>
              </div>
              <button
                onClick={() => setShowStudentSettings(false)}
                className="text-sm text-[#6b7280] hover:text-[#6E93B8] transition"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 inline-flex w-full justify-center rounded-2xl border border-[#E6DEC7] bg-white/60 backdrop-blur p-1">
              <button
                type="button"
                onClick={() => setDraftLanguage('en')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  draftLanguage === 'en'
                    ? 'bg-[#6E93B8] text-white shadow-sm'
                    : 'text-[#1f2937] hover:shadow-sm'
                }`}
              >
                {t.english}
              </button>
              <button
                type="button"
                onClick={() => setDraftLanguage('ar')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  draftLanguage === 'ar'
                    ? 'bg-[#6E93B8] text-white shadow-sm'
                    : 'text-[#1f2937] hover:shadow-sm'
                }`}
              >
                {t.arabic}
              </button>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowStudentSettings(false)}
                className="rounded-xl border border-[#E6DEC7] bg-white/60 backdrop-blur px-4 py-2 text-sm"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleSaveStudentSettings}
                className="rounded-xl bg-[#6E93B8] px-4 py-2 text-white text-sm shadow-md hover:shadow-lg hover:brightness-105 active:brightness-95 transition"
              >
                {t.save}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}