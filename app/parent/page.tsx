'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

type Lang = 'en' | 'ar';

const STRINGS = {
  en: {
    title: 'Parent Settings',
    subtitle: 'Customize language and what settings students can access.',
    back: '← Back',
    languageTitle: 'Language',
    languageDesc: 'Choose the language shown in the student experience.',
    english: 'English',
    arabic: 'Arabic',
    studentSettingsTitle: 'Student settings',
    studentSettingsDesc: 'Allow students to open their own settings page.',
    enabled: 'Enabled',
    disabled: 'Disabled',
    dyslexicText: 'Enable dyslexic text',
    screenReader: 'Screen reader',
    colorFontAdjust: 'Color and font size adjustments',
    contrast: 'Contrast',
    contrastHigh: 'Increased contrast',
    contrastNormal: 'Normal contrast',
    contrastLow: 'Less contrast',
    fontSize: 'Font size',
    fontSmall: 'Small',
    fontMedium: 'Medium',
    fontLarge: 'Large',
  },
  ar: {
    title: 'إعدادات الوالدين',
    subtitle: 'تخصيص اللغة والإعدادات التي يمكن للطالب الوصول إليها.',
    back: 'رجوع →',
    languageTitle: 'اللغة',
    languageDesc: 'اختر اللغة التي ستظهر في تجربة الطالب.',
    english: 'الإنجليزية',
    arabic: 'العربية',
    studentSettingsTitle: 'إعدادات الطالب',
    studentSettingsDesc: 'السماح للطلاب بفتح صفحة الإعدادات الخاصة بهم.',
    enabled: 'مفعل',
    disabled: 'غير مفعل',
    dyslexicText: 'تمكين خط عسر القراءة',
    screenReader: 'قارئ الشاشة',
    colorFontAdjust: 'تعديلات الألوان وحجم الخط',
    contrast: 'التباين',
    contrastHigh: 'تباين مرتفع',
    contrastNormal: 'تباين عادي',
    contrastLow: 'تباين منخفض',
    fontSize: 'حجم الخط',
    fontSmall: 'صغير',
    fontMedium: 'متوسط',
    fontLarge: 'كبير',
  },
};

export default function ParentPage() {
  const [language, setLanguage] = useState<Lang>('en');
  const [studentSettingsEnabled, setStudentSettingsEnabled] = useState<boolean>(false);
  const [dyslexicTextEnabled, setDyslexicTextEnabled] = useState<boolean>(false);
  const [screenReaderEnabled, setScreenReaderEnabled] = useState<boolean>(false);
  const [colorFontAdjustEnabled, setColorFontAdjustEnabled] = useState<boolean>(false);
  const [contrast, setContrast] = useState<'high' | 'normal' | 'low'>('normal');
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');

  const t = STRINGS[language];

  // Load saved settings
  useEffect(() => {
    try {
      const savedLang = (localStorage.getItem('numo-language') as Lang | null) ?? 'en';
      if (savedLang === 'en' || savedLang === 'ar') setLanguage(savedLang);

      const savedStudentSettings = localStorage.getItem('numo-student-settings-enabled');
      if (savedStudentSettings !== null) {
        setStudentSettingsEnabled(savedStudentSettings === 'true');
      }
    } catch {
      // ignore (e.g., SSR / blocked storage)
    }
  }, []);

  const updateLanguage = (next: Lang) => {
    setLanguage(next);
    try {
      localStorage.setItem('numo-language', next);
    } catch {
      // ignore
    }
  };

  const toggleStudentSettings = () => {
    setStudentSettingsEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('numo-student-settings-enabled', String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#F7F4EC] text-[#1f2937] flex items-center justify-center p-6"
    >
      <main className="w-full max-w-3xl rounded-2xl bg-white/70 backdrop-blur border border-[#E6DEC7] shadow-sm p-10">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
            <p className="mt-1 text-sm text-[#6b7280]">{t.subtitle}</p>
          </div>
          <Link
            href="/"
            className="text-sm text-[#6E93B8] hover:underline whitespace-nowrap"
          >
            {t.back}
          </Link>
        </div>

        <div className="mt-6 h-px w-full bg-[#E6DEC7]" />

        <div className="mt-8 grid gap-6">
          {/* Language */}
          <section className="rounded-2xl bg-white/60 backdrop-blur border border-[#E6DEC7] shadow-sm p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">{t.languageTitle}</h2>
                <p className="mt-1 text-sm text-[#6b7280]">{t.languageDesc}</p>
              </div>
            </div>

            <div className="mt-4 inline-flex rounded-2xl border border-[#E6DEC7] bg-white/60 backdrop-blur p-1">
              <button
                type="button"
                onClick={() => updateLanguage('en')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  language === 'en'
                    ? 'bg-[#6E93B8] text-white shadow-sm'
                    : 'text-[#1f2937] hover:shadow-sm'
                }`}
              >
                {t.english}
              </button>
              <button
                type="button"
                onClick={() => updateLanguage('ar')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  language === 'ar'
                    ? 'bg-[#6E93B8] text-white shadow-sm'
                    : 'text-[#1f2937] hover:shadow-sm'
                }`}
              >
                {t.arabic}
              </button>
            </div>
          </section>

          {/* Student Settings Toggle */}
          <section className="rounded-2xl bg-white/60 backdrop-blur border border-[#E6DEC7] shadow-sm p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">{t.studentSettingsTitle}</h2>
                <p className="mt-1 text-sm text-[#6b7280]">{t.studentSettingsDesc}</p>
              </div>

              <button
                type="button"
                onClick={toggleStudentSettings}
                className={`relative inline-flex h-9 w-16 items-center rounded-full border border-[#E6DEC7] transition ${
                  studentSettingsEnabled ? 'bg-[#CFE0F0]' : 'bg-white/60'
                }`}
                aria-pressed={studentSettingsEnabled}
                aria-label="Toggle student settings"
              >
                <span
                  className={`inline-block h-7 w-7 rounded-full bg-white shadow-sm ring-1 ring-[#E6DEC7] transform transition ${
                    studentSettingsEnabled ? 'translate-x-8' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="mt-3 text-xs text-[#6b7280]">
              {language === 'ar' ? 'الحالة:' : 'Currently:'}{' '}
              <span className="font-medium">
                {studentSettingsEnabled ? t.enabled : t.disabled}
              </span>
            </div>
          </section>
        </div>

        {/* Dyslexic Text */}
        <section className="mt-6 rounded-2xl bg-white/60 backdrop-blur border border-[#E6DEC7] shadow-sm p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">{t.dyslexicText}</h2>
            </div>

            <button
              type="button"
              onClick={() => setDyslexicTextEnabled((p) => !p)}
              className={`relative inline-flex h-9 w-16 items-center rounded-full border border-[#E6DEC7] transition ${
                dyslexicTextEnabled ? 'bg-[#CFE0F0]' : 'bg-white/60'
              }`}
            >
              <span
                className={`inline-block h-7 w-7 rounded-full bg-white shadow-sm ring-1 ring-[#E6DEC7] transform transition ${
                  dyslexicTextEnabled ? 'translate-x-8' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </section>

        {/* Screen Reader */}
        <section className="mt-6 rounded-2xl bg-white/60 backdrop-blur border border-[#E6DEC7] shadow-sm p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">{t.screenReader}</h2>
            </div>

            <button
              type="button"
              onClick={() => setScreenReaderEnabled((p) => !p)}
              className={`relative inline-flex h-9 w-16 items-center rounded-full border border-[#E6DEC7] transition ${
                screenReaderEnabled ? 'bg-[#CFE0F0]' : 'bg-white/60'
              }`}
            >
              <span
                className={`inline-block h-7 w-7 rounded-full bg-white shadow-sm ring-1 ring-[#E6DEC7] transform transition ${
                  screenReaderEnabled ? 'translate-x-8' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </section>

        {/* Color + Font Adjustments */}
        <section className="mt-6 rounded-2xl bg-white/60 backdrop-blur border border-[#E6DEC7] shadow-sm p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">{t.colorFontAdjust}</h2>
            </div>

            <button
              type="button"
              onClick={() => setColorFontAdjustEnabled((p) => !p)}
              className={`relative inline-flex h-9 w-16 items-center rounded-full border border-[#E6DEC7] transition ${
                colorFontAdjustEnabled ? 'bg-[#CFE0F0]' : 'bg-white/60'
              }`}
            >
              <span
                className={`inline-block h-7 w-7 rounded-full bg-white shadow-sm ring-1 ring-[#E6DEC7] transform transition ${
                  colorFontAdjustEnabled ? 'translate-x-8' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {colorFontAdjustEnabled && (
            <div className="mt-5 space-y-5">
              <div>
                <p className="text-sm font-medium mb-2">{t.contrast}</p>
                <div className="flex gap-4">
                  <div className="flex flex-col items-start">
                    <button onClick={() => setContrast('low')} className={`px-3 py-1 rounded-lg border ${contrast==='low'?'bg-[#6E93B8] text-white':'bg-white/60'}`}>{t.contrastLow}</button>
                    <span className="text-xs text-[#6b7280] mt-1">for sensory averse learners</span>
                  </div>

                  <div className="flex flex-col items-start">
                    <button onClick={() => setContrast('normal')} className={`px-3 py-1 rounded-lg border ${contrast==='normal'?'bg-[#6E93B8] text-white':'bg-white/60'}`}>{t.contrastNormal}</button>
                  </div>

                  <div className="flex flex-col items-start">
                    <button onClick={() => setContrast('high')} className={`px-3 py-1 rounded-lg border ${contrast==='high'?'bg-[#6E93B8] text-white':'bg-white/60'}`}>{t.contrastHigh}</button>
                    <span className="text-xs text-[#6b7280] mt-1">for sensory seeking/motivated learners</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium mb-2">{t.fontSize}</p>
                <div className="flex gap-2">
                  <button onClick={() => setFontSize('small')} className={`px-3 py-1 rounded-lg border ${fontSize==='small'?'bg-[#6E93B8] text-white':'bg-white/60'}`}>{t.fontSmall}</button>
                  <button onClick={() => setFontSize('medium')} className={`px-3 py-1 rounded-lg border ${fontSize==='medium'?'bg-[#6E93B8] text-white':'bg-white/60'}`}>{t.fontMedium}</button>
                  <button onClick={() => setFontSize('large')} className={`px-3 py-1 rounded-lg border ${fontSize==='large'?'bg-[#6E93B8] text-white':'bg-white/60'}`}>{t.fontLarge}</button>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
