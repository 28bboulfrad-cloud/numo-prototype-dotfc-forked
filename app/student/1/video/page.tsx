'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

type Lang = 'en' | 'ar';

const STRINGS = {
  en: {
    title: 'Lesson 1: Explanation',
    placeholder: 'Explanation goes here',
    nextUp: 'Next Up: Guided Practice',
    button: 'Go to Practice',
  },
  ar: {
    title: 'الدرس 1: الشرح',
    placeholder: 'سيتم عرض الشرح هنا',
    nextUp: 'التالي: التدريب الموجه',
    button: 'الانتقال إلى التدريب',
  },
};

export default function VideoPage() {
  const [language, setLanguage] = useState<Lang>('en');

  useEffect(() => {
    const savedLang = (localStorage.getItem('numo-language') as Lang | null) ?? 'en';
    if (savedLang === 'en' || savedLang === 'ar') setLanguage(savedLang);
  }, []);

  const t = STRINGS[language];

  const router = useRouter();

  const handleNext = useCallback(() => {
    localStorage.setItem('lesson-1-explanation-complete', 'true');
    router.push('/student/1/practice');
  }, [router]);

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#F7F4EC] text-[#1f2937] flex items-center justify-center"
    >
      <main className="w-full max-w-3xl px-8 sm:px-10 py-12 flex flex-col gap-8 rounded-2xl bg-white/70 backdrop-blur border border-[#E6DEC7] shadow-sm">
        {/* Title */}
        <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>

        {/* Video */}
        <div className="w-full rounded-2xl overflow-hidden border border-[#E6DEC7] bg-black">
          <video
            src="/content/lesson-1.mp4"
            controls
            className="w-full h-full"
          />
        </div>

        {/* Next Section */}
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
