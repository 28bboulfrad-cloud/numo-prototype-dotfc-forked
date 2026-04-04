'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useCallback, useEffect, useState } from 'react';
import { LESSONS } from '@/app/lib/lessons';
import type { Lang } from '@/app/lib/types';

const STRINGS = {
  en: {
    explanation: 'Explanation',
    nextUp: 'Next Up: Guided Practice',
    button: 'Go to Practice',
    noVideo: 'Video coming soon — your teacher will upload it shortly.',
  },
  ar: {
    explanation: 'الشرح',
    nextUp: 'التالي: التدريب الموجه',
    button: 'الانتقال إلى التدريب',
    noVideo: 'الفيديو قادم قريبًا — سيرفعه معلمك قريبًا.',
  },
};

function VideoPageContent() {
  const [language, setLanguage] = useState<Lang>('en');
  const router = useRouter();
  const searchParams = useSearchParams();
  const lessonId = searchParams.get('lesson') ?? 'lesson-1';
  const lesson = LESSONS[lessonId];

  useEffect(() => {
    const savedLang = (localStorage.getItem('numo-language') as Lang | null) ?? 'en';
    if (savedLang === 'en' || savedLang === 'ar') setLanguage(savedLang);
  }, []);

  const t = STRINGS[language];
  const title = lesson?.title[language] ?? lessonId;

  const handleNext = useCallback(() => {
    localStorage.setItem(`${lessonId}-explanation-complete`, 'true');
    router.push(`/student/1/practice?lesson=${lessonId}`);
  }, [router, lessonId]);

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#F7F4EC] text-[#1f2937] flex items-center justify-center"
    >
      <main className="w-full max-w-3xl px-8 sm:px-10 py-12 flex flex-col gap-8 rounded-2xl bg-white/70 backdrop-blur border border-[#E6DEC7] shadow-sm">
        <h1 className="text-3xl font-semibold tracking-tight">
          {title}: {t.explanation}
        </h1>

        <div className="w-full rounded-2xl overflow-hidden border border-[#E6DEC7] bg-black/5 min-h-[240px] flex items-center justify-center">
          {lesson?.videoUrl ? (
            <video src={lesson.videoUrl} controls className="w-full h-full" />
          ) : (
            <p className="text-[#6b7280] text-sm px-6 py-12 text-center">{t.noVideo}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm text-[#6b7280]">{t.nextUp}</span>
          <button
            onClick={handleNext}
            className="inline-flex w-fit rounded-xl bg-[#6E93B8] px-6 py-2 text-white font-medium shadow-md hover:shadow-lg hover:brightness-105 active:brightness-95 transition"
          >
            {t.button}
          </button>
        </div>
      </main>
    </div>
  );
}

export default function VideoPage() {
  return (
    <Suspense>
      <VideoPageContent />
    </Suspense>
  );
}
