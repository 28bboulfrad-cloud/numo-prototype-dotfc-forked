'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type Lang = 'en' | 'ar';

const STRINGS = {
  en: {
    title: '🎉 Lesson Complete',
    headline: 'Good job — you did great! 🌟',
    subtext: 'Nice work — you’re ready for the next lesson.',
    button: 'Finish Lesson',
  },
  ar: {
    title: '🎉 لقد أنجزت المهمّة',
    headline: 'ممتاز! أنت جاهز للدرس التالي. 🌟',
    subtext: '',
    button: 'تم تسليم الواجب',
  },
};

interface RewardPageProps {
  correctAnswers: number;
  totalQuestions: number;
}

const RewardPage: React.FC<RewardPageProps> = ({ correctAnswers, totalQuestions }) => {
  const router = useRouter();

  const [language, setLanguage] = useState<Lang>('en');

  useEffect(() => {
    const savedLang = (localStorage.getItem('numo-language') as Lang | null) ?? 'en';
    if (savedLang === 'en' || savedLang === 'ar') setLanguage(savedLang);
  }, []);

  const t = STRINGS[language];

  const handleHome = () => {
    router.push('/student/1'); // navigate to student/1/page.tsx
  };

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#F7F4EC] text-[#1f2937] flex items-center justify-center p-6"
    >
      <div className="w-full max-w-3xl rounded-2xl bg-white/70 backdrop-blur border border-[#E6DEC7] shadow-sm p-10 text-center">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1f2937] mb-3">
          {t.title}
        </h1>
        <div className="mx-auto mb-6 h-px w-40 bg-[#E6DEC7]" />

        <div className="rounded-2xl bg-white/60 backdrop-blur border border-[#E6DEC7] shadow-sm p-6 mb-8">
          <p className="text-lg sm:text-xl font-semibold text-[#1f2937]">
            {t.headline}
          </p>
          <p className="mt-2 text-sm text-[#6b7280]">
            {t.subtext}
          </p>
        </div>

        <button
          onClick={handleHome}
          className="inline-flex justify-center rounded-xl bg-[#6E93B8] px-6 py-3 text-white text-base sm:text-lg font-medium shadow-md hover:shadow-lg hover:brightness-105 active:brightness-95 transition"
        >
          {t.button}
        </button>
      </div>
    </div>
  );
};

export default RewardPage;