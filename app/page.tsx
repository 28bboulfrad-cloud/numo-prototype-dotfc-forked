'use client';
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

type Lang = 'en' | 'ar';

const STRINGS = {
  en: {
    title: 'Choose a Student',
    student: 'Sample Student',
    age: 'Age',
    progressNotStarted: 'Progress: Lesson 1 — Not Started',
    progressInProgress: 'Progress: Lesson 1 — In Progress',
    progressComplete: 'Progress: Lesson 1 — Complete',
    demo: 'Demo Student',
    addStudent: 'Add Student',
    parentSettings: 'Parent Settings',
    parentAccess: 'Parent Access',
    enterPass: 'Enter passcode to continue',
    passPlaceholder: 'Passcode',
    cancel: 'Cancel',
    enter: 'Enter',
    wrongPass: 'Incorrect passcode',
  },
  ar: {
    title: 'اختر طالبًا',
    student: 'طالب تجريبي',
    age: 'العمر',
    progressNotStarted: 'التقدم: الدرس 1 — لم يبدأ',
    progressInProgress: 'التقدم: الدرس 1 — قيد التقدم',
    progressComplete: 'التقدم: الدرس 1 — مكتمل',
    demo: 'طالب تجريبي',
    addStudent: 'إضافة طالب',
    parentSettings: 'إعدادات الوالدين',
    parentAccess: 'دخول الوالدين',
    enterPass: 'أدخل رمز المرور للمتابعة',
    passPlaceholder: 'رمز المرور',
    cancel: 'إلغاء',
    enter: 'دخول',
    wrongPass: 'رمز المرور غير صحيح',
  },
};

export default function Home() {
  const [language, setLanguage] = useState<Lang>('en');
  const [progress, setProgress] = useState<'not-started' | 'in-progress' | 'complete'>('not-started');
  const router = useRouter();
  const [showPassPrompt, setShowPassPrompt] = useState(false);
  const [passcode, setPasscode] = useState("");

  useEffect(() => {
    const savedLang = (localStorage.getItem('numo-language') as Lang | null) ?? 'en';
    if (savedLang === 'en' || savedLang === 'ar') setLanguage(savedLang);

    const explanationDone = localStorage.getItem('lesson-1-explanation-complete') === 'true';
    const questionsDone = localStorage.getItem('lesson-1-questions-complete') === 'true';

    if (explanationDone && questionsDone) {
      setProgress('complete');
    } else if (explanationDone || questionsDone) {
      setProgress('in-progress');
    } else {
      setProgress('not-started');
    }
  }, []);

  const t = STRINGS[language];

  const progressLabel =
    progress === 'complete'
      ? t.progressComplete
      : progress === 'in-progress'
      ? t.progressInProgress
      : t.progressNotStarted;

  const handleParentAccess = () => {
    if (passcode.toLowerCase() === "numo") {
      router.push("/parent");
    } else {
      alert(t.wrongPass);
    }
  };

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="flex min-h-screen items-center justify-center bg-[#F7F4EC] text-[#1f2937] font-sans"
    >
      <main className="w-full max-w-3xl flex flex-col gap-10 py-16 px-8 sm:px-10 rounded-2xl bg-white/70 backdrop-blur border border-[#E6DEC7] shadow-sm">
        {/* Logo */}
        <div className="flex justify-center">
          <Image
            className=""
            src="/favicon.ico"
            alt="Numo logo"
            width={100}
            height={20}
            priority
          />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-semibold tracking-tight text-center">{t.title}</h1>

        {/* Student List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Sample Student Card */}
          <Link
            href="/student/1"
            className="rounded-2xl border border-[#E6DEC7] bg-white/60 backdrop-blur p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition"
          >
            <h2 className="text-lg font-medium">{t.student}</h2>
            <p className="text-sm text-[#6b7280]">{t.age}: 8</p>
            <p className="mt-2 text-sm">{progressLabel}</p>
            <span className="mt-3 inline-block text-xs font-medium text-[#6E93B8]">{t.demo}</span>
          </Link>

          {/* Add Student Card */}
          <Link
            href="/add-student"
            className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E6DEC7] bg-white/40 backdrop-blur p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition"
          >
            <span className="text-3xl font-bold text-[#6E93B8]">+</span>
            <span className="mt-2 text-sm font-medium text-[#1f2937]">{t.addStudent}</span>
          </Link>
        </div>
        <div className="flex justify-center pt-4">
          <button
            onClick={() => setShowPassPrompt(true)}
            className="rounded-xl border border-[#E6DEC7] bg-white/60 backdrop-blur px-5 py-2 text-sm font-medium text-[#1f2937] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition"
          >
            {t.parentSettings}
          </button>
        </div>
        {showPassPrompt && (
          <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
            <div className="w-full max-w-sm rounded-2xl bg-white/80 backdrop-blur border border-[#E6DEC7] shadow-lg p-6 text-center">
              <h2 className="text-lg font-semibold mb-2">{t.parentAccess}</h2>
              <p className="text-sm text-[#6b7280] mb-4">{t.enterPass}</p>

              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full rounded-xl border border-[#E6DEC7] px-4 py-2 mb-4 focus:outline-none"
                placeholder={t.passPlaceholder}
              />

              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setShowPassPrompt(false)}
                  className="rounded-xl border border-[#E6DEC7] bg-white/60 px-4 py-2 text-sm"
                >
                  {t.cancel}
                </button>
                <button
                  onClick={handleParentAccess}
                  className="rounded-xl bg-[#6E93B8] px-4 py-2 text-white text-sm shadow-md"
                >
                  {t.enter}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
