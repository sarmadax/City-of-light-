import React from 'react';
import { BookMarked, Info, Play, Users, Volume2, VolumeX } from 'lucide-react';
import { CREDITS } from '../data/texts';
import type { GameProgress } from '../types/game';
import { Logo } from './Logo';

interface StartScreenProps {
  progress: GameProgress;
  onStartJourney: () => void;
  onOpenClassChallenge: () => void;
  onOpenNotebook: () => void;
  onOpenAbout: () => void;
  onToggleMute: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  progress,
  onStartJourney,
  onOpenClassChallenge,
  onOpenNotebook,
  onOpenAbout,
  onToggleMute,
}) => {
  const completedCount = Object.values(progress.districts).filter((d) => d.completed).length;

  return (
    <div className="animate-screen relative flex min-h-screen flex-col justify-between px-4 py-5 sm:px-8 sm:py-7">
      {/* Top minimal bar: Transparent Ministry logo & Mute toggle */}
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2">
        <div className="flex items-center">
          <img
            src="/assets/aistudio/______________________________________SVG_-_PNG__1__8519d1f8.png"
            alt="شعار وزارة التعليم"
            className="h-11 w-auto object-contain sm:h-14"
          />
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          className="flex h-11 items-center gap-2 rounded-full border border-[#CBE6DF] bg-white/90 px-3.5 sm:px-4 text-xs sm:text-sm font-cairo font-bold text-[#15294B] shadow-sm transition hover:border-[#169C8D] focus-visible:outline-3 focus-visible:outline-[#C87D00]"
          aria-label={progress.muted ? 'تشغيل الصوت' : 'كتم الصوت'}
        >
          {progress.muted ? (
            <>
              <VolumeX className="h-4 w-4 text-[#E11D48]" />
              <span>الصوت مكتوم</span>
            </>
          ) : (
            <>
              <Volume2 className="h-4 w-4 text-[#169C8D]" />
              <span>المؤثرات الصوتية</span>
            </>
          )}
        </button>
      </div>

      {/* Center hero with bright sunlit city & Logo */}
      <main className="mx-auto flex w-full max-w-2xl flex-col items-center text-center my-4">
        <Logo size="lg" showText />

        <p className="mt-3 max-w-lg text-[18px] leading-relaxed text-[#2D4568]">
          مغامرة تفاعلية تعيد النور إلى ستة عشر حيًّا ومدينةً بالصدق والأمانة والبر والتعاون والعلم والعدل وحسن الخلق.
        </p>

        {/* Bright Uplifting City Skyline SVG */}
        <div className="my-5 w-full max-w-xl overflow-hidden rounded-[22px] border border-[#CBE6DF] bg-white p-2 shadow-[0_10px_28px_rgba(15,76,92,0.08)]">
          <svg viewBox="0 0 560 150" className="h-32 w-full sm:h-40" aria-hidden="true">
            <defs>
              <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#D8F3EE" />
                <stop offset="60%" stopColor="#EEFBF8" />
                <stop offset="100%" stopColor="#FFF4D6" />
              </linearGradient>
            </defs>
            <rect width="560" height="150" rx="14" fill="url(#skyGrad)" />
            {/* Radiant sun */}
            <circle cx="496" cy="36" r="18" fill="#FFE082" opacity="0.6" />
            <circle cx="496" cy="36" r="11" fill="#FFC857" />
            {/* City buildings, brightening as progress grows */}
            <g>
              <rect x="24" y="66" width="58" height="84" rx="4" fill={completedCount >= 1 ? '#FDE68A' : '#CBD5E1'} stroke="#FFFFFF" strokeWidth="1.5" />
              <rect x="92" y="42" width="66" height="108" rx="4" fill={completedCount >= 3 ? '#BAE6FD' : '#CBD5E1'} stroke="#FFFFFF" strokeWidth="1.5" />
              <rect x="168" y="60" width="76" height="90" rx="4" fill={completedCount >= 6 ? '#DDD6FE' : '#CBD5E1'} stroke="#FFFFFF" strokeWidth="1.5" />
              {/* Central dome palace silhouette */}
              <path d="M262 66 C262 34, 318 34, 318 66 Z" fill={completedCount >= 16 ? '#FFC857' : '#94A3B8'} />
              <rect x="252" y="66" width="76" height="84" rx="4" fill={completedCount >= 16 ? '#FEF3C7' : '#CBD5E1'} stroke="#FFFFFF" strokeWidth="1.5" />
              <rect x="338" y="50" width="68" height="100" rx="4" fill={completedCount >= 9 ? '#FBCFE8' : '#CBD5E1'} stroke="#FFFFFF" strokeWidth="1.5" />
              <rect x="416" y="70" width="58" height="80" rx="4" fill={completedCount >= 12 ? '#A7F3D0' : '#CBD5E1'} stroke="#FFFFFF" strokeWidth="1.5" />
              <rect x="482" y="56" width="54" height="94" rx="4" fill={completedCount >= 14 ? '#99F6E4' : '#CBD5E1'} stroke="#FFFFFF" strokeWidth="1.5" />
            </g>
            {/* Windows: lit proportional to completedCount */}
            {[
              { x: 40, y: 82, lit: completedCount >= 1 },
              { x: 56, y: 82, lit: completedCount >= 2 },
              { x: 110, y: 58, lit: completedCount >= 3 },
              { x: 130, y: 58, lit: completedCount >= 4 },
              { x: 192, y: 78, lit: completedCount >= 6 },
              { x: 214, y: 78, lit: completedCount >= 7 },
              { x: 280, y: 84, lit: completedCount >= 15 },
              { x: 300, y: 84, lit: completedCount >= 16 },
              { x: 360, y: 72, lit: completedCount >= 9 },
              { x: 438, y: 88, lit: completedCount >= 12 },
              { x: 500, y: 76, lit: completedCount >= 14 },
            ].map((w, i) => (
              <rect
                key={i}
                x={w.x}
                y={w.y}
                width="10"
                height="14"
                rx="2"
                fill={w.lit ? '#FFC857' : '#94A3B8'}
              />
            ))}
            {/* Noor tiny glow in foreground */}
            <circle cx="290" cy="126" r="16" fill="#FFC857" opacity="0.35" />
            <circle cx="290" cy="126" r="5" fill="#E09600" />
          </svg>
        </div>

        {/* Action buttons */}
        <div className="flex w-full max-w-md flex-col gap-3">
          <button
            type="button"
            onClick={onStartJourney}
            className="btn-game btn-primary flex w-full items-center justify-center gap-2 px-8 text-xl"
          >
            <Play className="h-5 w-5" strokeWidth={2} />
            <span>{progress.profile ? 'تابعي الرحلة' : 'ابدئي الرحلة'}</span>
          </button>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={onOpenClassChallenge}
              className="btn-game btn-secondary flex items-center justify-center gap-2 px-4 text-base"
            >
              <Users className="h-5 w-5 text-[#169C8D]" strokeWidth={2} />
              <span>تحدي الفصل</span>
            </button>
            <button
              type="button"
              onClick={onOpenNotebook}
              className="btn-game btn-secondary flex items-center justify-center gap-2 px-4 text-base"
            >
              <BookMarked className="h-5 w-5 text-[#C87D00]" strokeWidth={2} />
              <span>دفتر النور</span>
            </button>
            <button
              type="button"
              onClick={onOpenAbout}
              className="btn-game btn-secondary flex items-center justify-center gap-2 px-4 text-base"
            >
              <Info className="h-5 w-5 text-[#0284C7]" strokeWidth={2} />
              <span>عن اللعبة</span>
            </button>
          </div>
        </div>
      </main>

      {/* School Footer */}
      <footer className="mx-auto w-full max-w-3xl text-center text-sm text-[#4A6282]">
        <p className="font-cairo font-bold text-[#0F766E]">{CREDITS.school}</p>
        <p className="mt-0.5 text-xs text-[#4A6282]">
          إعداد: {CREDITS.authors} · مديرة المدرسة: {CREDITS.principal}
        </p>
      </footer>
    </div>
  );
};
