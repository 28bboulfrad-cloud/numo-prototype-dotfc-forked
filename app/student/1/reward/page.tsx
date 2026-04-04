'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { POINTS_PER_LESSON } from '@/app/lib/shop';
import type { Lang } from '@/app/lib/types';

const STRINGS = {
  en: {
    title: '🎉 Lesson Complete!',
    headline: 'Great work — keep it up!',
    score: 'Your score',
    pointsEarned: 'Points earned',
    totalPoints: 'Total points',
    button: 'Back to Dashboard',
  },
  ar: {
    title: '🎉 أكملت الدرس!',
    headline: 'عمل رائع — استمر!',
    score: 'نتيجتك',
    pointsEarned: 'النقاط المكتسبة',
    totalPoints: 'مجموع النقاط',
    button: 'العودة إلى لوحة التحكم',
  },
};

function RewardPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const correct = parseInt(searchParams.get('correct') ?? '0', 10);
  const total = parseInt(searchParams.get('total') ?? '0', 10);

  const [language, setLanguage] = useState<Lang>('en');
  const [totalPoints, setTotalPoints] = useState(0);

  useEffect(() => {
    const savedLang = (localStorage.getItem('numo-language') as Lang | null) ?? 'en';
    if (savedLang === 'en' || savedLang === 'ar') setLanguage(savedLang);
    setTotalPoints(parseInt(localStorage.getItem('numo-points') ?? '0', 10));
  }, []);

  const t = STRINGS[language];
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#F7F4EC] text-[#1f2937] flex items-center justify-center p-6"
    >
      <div className="w-full max-w-md rounded-2xl bg-white/70 backdrop-blur border border-[#E6DEC7] shadow-sm p-10 text-center flex flex-col gap-6">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{t.title}</h1>
        <p className="text-lg font-medium text-[#1f2937]">{t.headline}</p>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-white/60 border border-[#E6DEC7] p-4 flex flex-col items-center gap-1">
            <span className="text-2xl font-bold text-[#6E93B8]">{correct}/{total}</span>
            <span className="text-xs text-[#6b7280]">{t.score}</span>
          </div>
          <div className="rounded-2xl bg-white/60 border border-[#E6DEC7] p-4 flex flex-col items-center gap-1">
            <span className="text-2xl font-bold text-[#6E93B8]">+{POINTS_PER_LESSON}</span>
            <span className="text-xs text-[#6b7280]">{t.pointsEarned}</span>
          </div>
          <div className="rounded-2xl bg-white/60 border border-[#E6DEC7] p-4 flex flex-col items-center gap-1">
            <span className="text-2xl font-bold text-[#6E93B8]">{totalPoints}</span>
            <span className="text-xs text-[#6b7280]">{t.totalPoints}</span>
          </div>
        </div>

        <div className="w-full rounded-full bg-[#E6DEC7] h-3 overflow-hidden">
          <div
            className="h-full bg-[#6E93B8] rounded-full transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>

        <button
          onClick={() => router.push('/student/1')}
          className="inline-flex justify-center rounded-xl bg-[#6E93B8] px-6 py-3 text-white text-base font-medium shadow-md hover:shadow-lg hover:brightness-105 active:brightness-95 transition"
        >
          {t.button}
        </button>
      </div>
    </div>
  );
}

export default function RewardPage() {
  return (
    <Suspense>
      <RewardPageContent />
    </Suspense>
  );
}
