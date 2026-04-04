'use client';

import { LESSONS } from '@/app/lib/lessons';
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Lang } from '@/app/lib/types';

const lessonList = Object.values(LESSONS);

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
  const [ready, setReady] = useState<boolean>(false);
  const [progress, setProgress] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const savedLang = (localStorage.getItem('numo-language') as Lang | null) ?? 'en';
    if (savedLang === 'en' || savedLang === 'ar') setLanguage(savedLang);

    const studentSettingsToggle =
      localStorage.getItem('numo-student-settings-enabled') === 'true';
    setStudentSettingsEnabled(studentSettingsToggle);
    setDraftLanguage(savedLang === 'ar' ? 'ar' : 'en');

    const prog: Record<string, boolean> = {};
    lessonList.forEach((lesson) => {
      prog[lesson.id] =
        localStorage.getItem(`${lesson.id}-questions-complete`) === 'true';
    });
    setProgress(prog);
    setReady(true);
  }, []);

  const t = STRINGS[language];

  const handleReset = () => {
    lessonList.forEach((lesson) => {
      localStorage.removeItem(`${lesson.id}-completed`);
      localStorage.removeItem(`${lesson.id}-explanation-complete`);
      localStorage.removeItem(`${lesson.id}-questions-complete`);
    });
    setProgress({});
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

  if (!ready) return null;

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
        <div className="w-full rounded-2xl bg-white/70 backdrop-blur border border-[#E6DEC7] shadow-sm p-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">{t.student}</h1>
            <p className="text-sm text-[#6b7280] mt-1">{t.age}: 8</p>
          </div>
          <button className="rounded-xl border border-[#E6DEC7] bg-white/60 backdrop-blur px-4 py-2 text-sm font-medium text-[#1f2937] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition">
            🛍️ Shop
          </button>
        </div>

        {/* Lesson Path */}
        <div className="relative flex flex-col items-center gap-10 w-full rounded-2xl bg-white/60 backdrop-blur border border-[#E6DEC7] shadow-sm p-8">

          {/* Section Label */}
          <div className="w-full flex items-center gap-4 text-sm text-[#4b5563]">
            <div className="flex-1 h-px bg-[#E6DEC7]" />
            <span className="whitespace-nowrap">{t.completedSection}</span>
            <div className="flex-1 h-px bg-[#E6DEC7]" />
          </div>

          {/* Dynamic Lessons from Library */}
          {lessonList.map((lesson, index) => {
            const completed = progress[lesson.id] ?? false;
            const isEven = index % 2 === 0;

            return (
              <div
                key={lesson.id}
                className={`relative group z-10 ${isEven ? '-translate-x-8' : 'translate-x-8'}`}
              >
                <Link
                  href={`/student/1/video?lesson=${lesson.id}`}
                  className={`w-24 h-24 rounded-full flex items-center justify-center shadow-md ring-1 ring-[#E6DEC7] transition-transform hover:scale-105 hover:shadow-lg ${
                    completed
                      ? 'bg-[#CFE0F0] text-[#1f2937]'
                      : 'bg-[#6E93B8] text-white'
                  }`}
                >
                  <span className="text-3xl font-bold">
                    {completed ? '✓' : '★'}
                  </span>
                </Link>

                {/* Lesson tooltip */}
                <div className="absolute left-1/2 top-full mt-3 -translate-x-1/2 w-52 rounded-2xl bg-white/90 backdrop-blur border border-[#E6DEC7] shadow-lg opacity-0 group-hover:opacity-100 transition pointer-events-none z-50">
                  <div className="p-3 text-sm text-[#1f2937] text-center font-medium">
                    {lesson.title[language]}
                  </div>
                  <div className="px-3 pb-3 text-xs text-[#6b7280] text-center">
                    {completed ? t.completed : t.lessonProgress}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Future Section Label */}
          <div className="w-full flex items-center gap-4 text-sm text-[#4b5563]">
            <div className="flex-1 h-px bg-[#E6DEC7]" />
            <span className="whitespace-nowrap px-3">{t.futureSection}</span>
            <div className="flex-1 h-px bg-[#E6DEC7]" />
          </div>

          {/* Future Lesson placeholder */}
          <div className="relative group z-10">
            <div className="w-20 h-20 rounded-full bg-[#E6DEC7]/70 text-[#6b7280] flex items-center justify-center text-lg font-semibold ring-1 ring-[#E6DEC7]">
              ○
            </div>
            <div className="absolute left-1/2 top-full mt-3 -translate-x-1/2 w-52 rounded-2xl bg-white/90 backdrop-blur border border-[#E6DEC7] shadow-lg opacity-0 group-hover:opacity-100 transition pointer-events-none">
              <div className="p-3 text-sm text-[#6b7280] text-center">
                {t.futureLesson}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="text-sm text-[#6E93B8] hover:underline">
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

      {/* Student Settings Modal */}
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
