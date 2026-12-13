import React from 'react';
import {
  ArrowRight,
  Clock,
  Gem,
  Heart,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface TopHudProps {
  title: string;
  hearts: number;
  maxHearts?: number;
  gems: number;
  gemBurstKey?: number;
  timerSeconds?: number | null;
  timerPaused?: boolean;
  onToggleTimer?: () => void;
  onPause?: () => void;
  onBack: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  title,
  hearts,
  maxHearts = 3,
  gems,
  gemBurstKey = 0,
  timerSeconds,
  timerPaused = false,
  onToggleTimer,
  onPause,
  onBack,
  muted,
  onToggleMute,
}) => {
  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <header className="w-full px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 rounded-[22px] border border-[#CBE6DF] bg-white/95 px-3 py-2.5 shadow-[0_6px_20px_rgba(15,76,92,0.08)] sm:px-4">
        {/* Right side: Back + Title */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#CBE6DF] bg-[#F1FAF7] text-[#15294B] transition hover:border-[#169C8D] focus-visible:outline-3 focus-visible:outline-[#C87D00]"
            aria-label="رجوع"
            title="رجوع"
          >
            <ArrowRight className="h-5 w-5" strokeWidth={2} />
          </button>
          <span className="truncate font-cairo text-base font-extrabold text-[#C87D00] sm:text-lg">
            {title}
          </span>
        </div>

        {/* Center/Left: Hearts, Gems, Timer, Pause, Mute */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Hearts */}
          <div className="flex items-center gap-1 rounded-full border border-[#FECDD3] bg-[#FFF1F2] px-2.5 py-1.5" aria-label={`القلوب المتبقية ${hearts}`}>
            {Array.from({ length: maxHearts }).map((_, idx) => {
              const alive = idx < hearts;
              return (
                <Heart
                  key={idx}
                  className={`h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-200 ${
                    alive ? 'fill-[#F43F5E] text-[#E11D48] scale-100' : 'text-[#FECDD3] scale-90'
                  }`}
                  strokeWidth={2}
                />
              );
            })}
          </div>

          {/* Gems counter + flying gem burst */}
          <div
            className="relative flex items-center gap-1.5 rounded-full border border-[#CBE6DF] bg-[#F1FAF7] px-3 py-1.5 font-cairo text-sm font-bold text-[#0F766E] tabular-nums"
            aria-label={`الجواهر ${gems}`}
          >
            <Gem className="h-4 w-4 text-[#169C8D]" strokeWidth={2} />
            <span>{gems}</span>
            {gemBurstKey > 0 && (
              <span
                key={gemBurstKey}
                className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 animate-gem-fly"
                style={{ '--tx': '0px', '--ty': '-44px' } as React.CSSProperties}
                aria-hidden="true"
              >
                <Gem className="h-5 w-5 text-[#E09600] drop-shadow-[0_0_8px_rgba(255,200,87,0.8)]" />
              </span>
            )}
          </div>

          {/* Optional Timer with Pause/Resume option */}
          {typeof timerSeconds === 'number' && (
            <div className="flex items-center gap-1 rounded-full border border-[#FDE68A] bg-[#FFF9ED] px-2.5 py-1.5 font-cairo text-sm font-bold tabular-nums text-[#15294B]">
              <Clock className="h-4 w-4 text-[#C87D00]" strokeWidth={2} />
              <span>{formatTime(timerSeconds)}</span>
              {onToggleTimer && (
                <button
                  type="button"
                  onClick={onToggleTimer}
                  className="mr-1 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#15294B] shadow-xs hover:text-[#169C8D] focus-visible:outline-2 focus-visible:outline-[#C87D00]"
                  aria-label={timerPaused ? 'استئناف المؤقت' : 'إيقاف المؤقت'}
                  title={timerPaused ? 'استئناف المؤقت' : 'إيقاف المؤقت'}
                >
                  {timerPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                </button>
              )}
            </div>
          )}

          {/* Pause Game */}
          {onPause && (
            <button
              type="button"
              onClick={onPause}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#CBE6DF] bg-white text-[#15294B] transition hover:border-[#169C8D] focus-visible:outline-3 focus-visible:outline-[#C87D00]"
              aria-label="إيقاف مؤقت"
              title="إيقاف مؤقت"
            >
              <Pause className="h-5 w-5" strokeWidth={2} />
            </button>
          )}

          {/* Always-visible Mute toggle */}
          <button
            type="button"
            onClick={onToggleMute}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#CBE6DF] bg-white text-[#15294B] transition hover:border-[#169C8D] focus-visible:outline-3 focus-visible:outline-[#C87D00]"
            aria-label={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
            title={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
          >
            {muted ? (
              <VolumeX className="h-5 w-5 text-[#E11D48]" strokeWidth={2} />
            ) : (
              <Volume2 className="h-5 w-5 text-[#169C8D]" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
