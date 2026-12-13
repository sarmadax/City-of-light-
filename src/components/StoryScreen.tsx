import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { STORY_SCENES } from '../data/texts';
import { NoorSvg, ShadowSvg } from './Characters';

interface StoryScreenProps {
  onFinish: () => void;
}

export const StoryScreen: React.FC<StoryScreenProps> = ({ onFinish }) => {
  const [sceneIndex, setSceneIndex] = useState(0);
  const scene = STORY_SCENES[sceneIndex];
  const isLast = sceneIndex === STORY_SCENES.length - 1;

  return (
    <div className="animate-screen mx-auto flex min-h-screen max-w-3xl flex-col justify-between px-4 py-6 sm:px-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {STORY_SCENES.map((s, idx) => (
            <span
              key={s.id}
              className={`h-2.5 rounded-full transition-all ${
                idx === sceneIndex ? 'w-8 bg-[#169C8D]' : 'w-2.5 bg-[#CBE6DF]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onFinish}
          className="rounded-full border border-[#CBE6DF] bg-white px-4 py-2 font-cairo text-sm font-bold text-[#4A6282] transition hover:border-[#169C8D] hover:text-[#15294B]"
        >
          تخطي
        </button>
      </div>

      <main className="my-auto py-6">
        <div className="card-surface overflow-hidden p-5 sm:p-8">
          {/* Illustrated scene frame */}
          <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-2xl border border-[#CBE6DF] bg-gradient-to-b from-[#EAF8F5] to-[#FFF9EE] p-4 sm:h-64">
            {scene.mood === 'bright' && (
              <svg viewBox="0 0 360 170" className="h-full w-full" aria-hidden="true">
                <circle cx="180" cy="85" r="70" fill="#FFC857" opacity="0.22" />
                <rect x="40" y="75" width="60" height="80" rx="6" fill="#FFFFFF" stroke="#E09600" strokeWidth="1.5" />
                <rect x="115" y="45" width="65" height="110" rx="6" fill="#F1FAF7" stroke="#169C8D" strokeWidth="1.5" />
                <rect x="195" y="55" width="65" height="100" rx="6" fill="#FFFFFF" stroke="#E09600" strokeWidth="1.5" />
                <rect x="275" y="70" width="50" height="85" rx="6" fill="#F1FAF7" stroke="#E09600" strokeWidth="1.5" />
                {/* Glowing warm windows */}
                {[52, 74, 128, 152, 208, 232, 288].map((x, idx) => (
                  <rect key={idx} x={x} y={idx % 2 === 0 ? 92 : 68} width="12" height="18" rx="3" fill="#FFC857" />
                ))}
              </svg>
            )}

            {scene.mood === 'shadow' && (
              <div className="flex flex-col items-center gap-2">
                <ShadowSvg strength={1.05} className="h-36 w-36" />
                <p className="font-cairo text-sm font-bold text-[#5B3788]">انطفأت المصابيح واحدًا بعد الآخر...</p>
              </div>
            )}

            {scene.mood === 'noor' && (
              <div className="flex flex-col items-center gap-2">
                <NoorSvg mood="welcome" className="h-36 w-36" />
                <p className="font-cairo text-sm font-bold text-[#C87D00]">نور: آخر فانوس مضيء</p>
              </div>
            )}
          </div>

          <div className="mt-6 space-y-2 text-center">
            <p className="font-cairo text-sm font-bold text-[#0F766E]">{scene.speaker}</p>
            <p className="text-[18px] sm:text-xl leading-relaxed text-[#15294B]">{scene.text}</p>
          </div>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => (isLast ? onFinish() : setSceneIndex((i) => i + 1))}
              className="btn-game btn-primary flex items-center gap-2 px-10 text-lg"
            >
              <span>{isLast ? 'لنبدأ معًا' : 'التالي'}</span>
              <ArrowLeft className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </main>

      <div />
    </div>
  );
};
