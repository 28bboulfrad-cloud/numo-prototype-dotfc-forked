'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SHOP_ITEMS } from '@/app/lib/shop';
import type { Lang } from '@/app/lib/types';

const STRINGS = {
  en: {
    title: '🛍️ Shop',
    points: 'pts',
    buy: 'Buy',
    owned: 'Owned ✓',
    notEnough: 'Not enough points',
    back: '← Back',
    empty: 'Complete lessons to earn points!',
  },
  ar: {
    title: '🛍️ المتجر',
    points: 'نقطة',
    buy: 'شراء',
    owned: 'مملوك ✓',
    notEnough: 'نقاط غير كافية',
    back: 'رجوع ←',
    empty: 'أكمل الدروس لتكسب النقاط!',
  },
};

export default function ShopPage() {
  const [language, setLanguage] = useState<Lang>('en');
  const [points, setPoints] = useState<number>(0);
  const [purchased, setPurchased] = useState<string[]>([]);
  const [justBought, setJustBought] = useState<string | null>(null);

  useEffect(() => {
    const savedLang = (localStorage.getItem('numo-language') as Lang | null) ?? 'en';
    if (savedLang === 'en' || savedLang === 'ar') setLanguage(savedLang);
    setPoints(parseInt(localStorage.getItem('numo-points') ?? '0', 10));
    try {
      const raw = localStorage.getItem('numo-shop-purchased');
      setPurchased(raw ? JSON.parse(raw) : []);
    } catch {
      setPurchased([]);
    }
  }, []);

  const t = STRINGS[language];

  const handleBuy = (itemId: string, cost: number) => {
    if (points < cost) return;
    const newPoints = points - cost;
    const newPurchased = [...purchased, itemId];
    localStorage.setItem('numo-points', String(newPoints));
    localStorage.setItem('numo-shop-purchased', JSON.stringify(newPurchased));
    setPoints(newPoints);
    setPurchased(newPurchased);
    setJustBought(itemId);
    setTimeout(() => setJustBought(null), 2000);
  };

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#F7F4EC] text-[#1f2937] flex flex-col items-center"
    >
      {/* Top bar */}
      <div className="w-full max-w-3xl px-6 py-4 flex items-center justify-between">
        <Link href="/student/1" className="text-sm text-[#6E93B8] hover:underline">
          {t.back}
        </Link>
        <div className="flex items-center gap-2 rounded-xl border border-[#E6DEC7] bg-white/60 backdrop-blur px-4 py-2 text-sm font-semibold text-[#6E93B8] shadow-sm">
          ⭐ {points} {t.points}
        </div>
      </div>

      <main className="w-full max-w-3xl px-6 py-4 flex flex-col gap-6">
        <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>

        {points === 0 && purchased.length === 0 && (
          <p className="text-sm text-[#6b7280]">{t.empty}</p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {SHOP_ITEMS.map((item) => {
            const isOwned = purchased.includes(item.id);
            const canAfford = points >= item.cost;
            const isBought = justBought === item.id;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border p-5 flex flex-col items-center gap-3 text-center transition ${
                  isOwned
                    ? 'bg-[#CFE0F0]/40 border-[#6E93B8]/40'
                    : 'bg-white/60 backdrop-blur border-[#E6DEC7] shadow-sm'
                }`}
              >
                <span className="text-4xl">{item.emoji}</span>
                <div>
                  <p className="font-semibold text-sm">{item.name[language]}</p>
                  <p className="text-xs text-[#6b7280] mt-0.5">{item.description[language]}</p>
                </div>
                <div className="text-sm font-medium text-[#6E93B8]">
                  ⭐ {item.cost} {t.points}
                </div>

                {isOwned ? (
                  <span className="text-xs font-medium text-[#6E93B8] bg-[#CFE0F0] px-3 py-1 rounded-full">
                    {t.owned}
                  </span>
                ) : (
                  <button
                    onClick={() => handleBuy(item.id, item.cost)}
                    disabled={!canAfford}
                    title={!canAfford ? t.notEnough : undefined}
                    className={`rounded-xl px-4 py-1.5 text-sm font-medium transition ${
                      isBought
                        ? 'bg-emerald-500 text-white'
                        : canAfford
                        ? 'bg-[#6E93B8] text-white shadow-sm hover:shadow-md hover:brightness-105 active:brightness-95'
                        : 'bg-[#E6DEC7] text-[#6b7280] cursor-not-allowed opacity-70'
                    }`}
                  >
                    {isBought ? '✓' : t.buy}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
