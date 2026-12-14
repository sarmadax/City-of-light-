import React from 'react';
import { Award, Printer, RotateCcw } from 'lucide-react';
import { CREDITS, DISTRICT_ORDER, FINALE_QUOTE } from '../data/texts';
import type { GameProgress } from '../types/game';
import { HeroineSvg, NoorSvg } from './Characters';
import { Logo } from './Logo';

interface FinaleCertificateScreenProps {
  progress: GameProgress;
  onBackToMap: () => void;
  onResetChallenge: () => void;
}

export const FinaleCertificateScreen: React.FC<FinaleCertificateScreenProps> = ({
  progress,
  onBackToMap,
  onResetChallenge,
}) => {
  const playerName = progress.profile?.nickname || 'سفيرة الأخلاق';
  const schoolName =
    progress.profile?.stage === 'high' ? CREDITS.highSchool : CREDITS.middleSchool;
  const completedCount = DISTRICT_ORDER.filter((id) => progress.districts[id].completed).length;
  const formattedDate = new Date().toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="animate-screen mx-auto flex min-h-screen max-w-5xl flex-col items-center px-3 py-6 sm:px-6">
      {/* Top Celebration Banner (hidden when printing) */}
      <div className="no-print mb-6 w-full card-surface p-5 sm:p-7 text-center">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <HeroineSvg
            hijabColor={progress.profile?.hijabColor ?? 'teal'}
            mood="happy"
            className="h-28 w-24 shrink-0"
          />
          <div className="max-w-xl text-center sm:text-right">
            <h1 className="font-cairo text-2xl sm:text-[32px] font-extrabold text-[#C87D00]">
              المدينة مضيئة بنور أخلاقكِ!
            </h1>
            <p className="mt-2 text-[18px] leading-relaxed text-[#15294B]">{FINALE_QUOTE}</p>
          </div>
          <NoorSvg mood="celebrate" className="h-24 w-20 shrink-0" />
        </div>

        {/* Illuminated Daytime City SVG */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-[#FDE68A] bg-[#FFF9ED] p-2">
          <svg viewBox="0 0 600 130" className="h-28 w-full sm:h-32" aria-hidden="true">
            <defs>
              <linearGradient id="dayCitySky" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#FEF3C7" />
              </linearGradient>
            </defs>
            <rect width="600" height="130" rx="12" fill="url(#dayCitySky)" />
            <circle cx="520" cy="36" r="22" fill="#FFC857" opacity="0.9" />
            <rect x="26" y="64" width="66" height="66" rx="4" fill="#F59E0B" />
            <rect x="104" y="42" width="76" height="88" rx="4" fill="#38BDF8" />
            <rect x="192" y="54" width="84" height="76" rx="4" fill="#8B5CF6" />
            <path d="M296 58 C296 26, 356 26, 356 58 Z" fill="#FBBF24" />
            <rect x="288" y="58" width="76" height="72" rx="4" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2" />
            <rect x="376" y="48" width="74" height="82" rx="4" fill="#EC4899" />
            <rect x="462" y="62" width="110" height="68" rx="4" fill="#169C8D" />
            {[42, 62, 124, 148, 212, 240, 316, 396, 422, 486, 520].map((x, i) => (
              <rect key={i} x={x} y={76} width="12" height="18" rx="3" fill="#FFFDF7" />
            ))}
          </svg>
        </div>
      </div>

      {/* Printable A4 Landscape Certificate */}
      <section
        className="print-only-area relative w-full max-w-4xl rounded-[20px] border-[6px] border-[#E0A526] bg-[#FFF8EC] p-6 text-[#1E2147] shadow-[0_12px_32px_rgba(200,125,0,0.22)] sm:p-10"
        aria-label="شهادة سفيرة الأخلاق"
      >
        {/* Inner Islamic star border frame */}
        <div className="pointer-events-none absolute inset-3 rounded-[14px] border-2 border-[#2E3670]/35" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="flex w-full flex-wrap items-center justify-between gap-4 border-b border-[#E0A526]/35 pb-4">
            <div className="flex items-center gap-3 text-right">
              <img
                src="/assets/aistudio/______________________________________SVG_-_PNG__1__8519d1f8.png"
                alt="شعار وزارة التعليم"
                className="h-12 w-auto object-contain sm:h-14"
              />
              <div>
                <p className="font-cairo text-xs sm:text-sm font-bold text-[#2E3670]">
                  المملكة العربية السعودية
                </p>
                <p className="font-cairo text-sm sm:text-base font-extrabold text-[#1E2147]">
                  {schoolName}
                </p>
              </div>
            </div>
            <Logo size="sm" showText={false} />
            <div className="text-left">
              <p className="font-cairo text-xs sm:text-sm font-bold text-[#2E3670]">مشروع مدينة النور</p>
              <p className="text-xs sm:text-sm text-[#1E2147]/80">{formattedDate}</p>
            </div>
          </div>

          <div className="mt-5 inline-flex items-center gap-2 text-[#9A6B12]">
            <Award className="h-7 w-7 text-[#E0A526]" />
            <span className="font-cairo text-xl font-bold">شهادة شكر وتقدير</span>
          </div>

          <h2 className="mt-2 font-cairo text-3xl sm:text-4xl font-extrabold text-[#1E2147]">
            سفيرة الأخلاق في مدينة النور
          </h2>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#1E2147]/90">
            تُمنح هذه الشهادة للطالبة المتألقة:
          </p>

          <p className="mt-2 border-b-2 border-[#E0A526] px-8 pb-1 font-cairo text-2xl sm:text-3xl font-extrabold text-[#1D8F84]">
            {playerName}
          </p>

          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#1E2147]/90">
            من <span className="font-bold">{schoolName}</span>، لإتمامها{' '}
            {completedCount === DISTRICT_ORDER.length
              ? 'جميع محطات مدينة النور الست عشرة'
              : `${completedCount} من محطات مدينة النور الست عشرة`}{' '}
            بجدارة وتميّز في القيم والأخلاق الإسلامية، سائلين الله لها دوام التوفيق والنور.
          </p>

          {/* Footer signatures */}
          <div className="mt-8 grid w-full gap-6 border-t border-[#E0A526]/35 pt-6 sm:grid-cols-3 text-center">
            <div>
              <p className="font-cairo text-sm font-bold text-[#2E3670]">إعداد المعلمتين</p>
              <p className="mt-1 font-cairo text-base font-bold text-[#1E2147]">
                {CREDITS.authors}
              </p>
            </div>
            <div>
              <p className="font-cairo text-sm font-bold text-[#2E3670]">إنجاز الطالبة</p>
              <p className="mt-1 font-cairo text-base font-bold text-[#1D8F84] tabular-nums">
                {progress.gems} جوهرة · {progress.badges.length} أوسمة
              </p>
            </div>
            <div>
              <p className="font-cairo text-sm font-bold text-[#2E3670]">
                مديرة المدرسة: {CREDITS.principal}
              </p>
              <p className="mt-3 text-sm text-[#1E2147]/70">التوقيع: ...............................</p>
            </div>
          </div>
        </div>
      </section>

      {/* Print / Replay actions (hidden when printing) */}
      <div className="no-print mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => window.print()}
          className="btn-game btn-primary flex items-center gap-2 px-8 text-lg"
        >
          <Printer className="h-5 w-5" />
          <span>طباعة الشهادة (A4 أفقي)</span>
        </button>

        <button
          type="button"
          onClick={onBackToMap}
          className="btn-game btn-secondary px-6 text-base"
        >
          العودة للخريطة
        </button>

        <button
          type="button"
          onClick={onResetChallenge}
          className="btn-game btn-secondary flex items-center gap-2 px-6 text-base"
        >
          <RotateCcw className="h-4 w-4" />
          <span>إعادة التحدي</span>
        </button>
      </div>
    </div>
  );
};
