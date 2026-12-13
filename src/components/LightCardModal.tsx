import React, { useState } from 'react';
import { BookOpen, Sun } from 'lucide-react';
import type { DistrictMeta } from '../types/game';

interface LightCardModalProps {
  district: DistrictMeta;
  mode: 'victory' | 'out-of-hearts';
  onContinue: (selectedReflection?: string) => void;
}

/**
 * بطاقة النور: خلفية كريمية بإطار زخرفي، الآية والحديث والتخريج وسؤال تأمل
 */
export const LightCardModal: React.FC<LightCardModalProps> = ({
  district,
  mode,
  onContinue,
}) => {
  const [selectedChoice, setSelectedChoice] = useState<string>(district.reflectionChoices[0] ?? '');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#15294B]/50 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="light-card-title"
    >
      <div className="animate-screen relative my-auto w-full max-w-2xl rounded-[20px] border-4 border-[#FFC857] bg-[#FFF8EC] p-5 text-[#1E2147] shadow-[0_0_24px_rgba(255,200,87,0.45)] sm:p-8">
        {/* Ornamental geometric border inset */}
        <div className="pointer-events-none absolute inset-2.5 rounded-[14px] border border-[#E0A526]/40" />

        <div className="relative z-10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E0A526]/25 pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-[#E0A526]" strokeWidth={2} />
              <h2 id="light-card-title" className="font-cairo text-2xl font-extrabold text-[#1E2147]">
                بطاقة النور — {district.virtueTitle}
              </h2>
            </div>
            <span className="font-cairo text-sm font-bold text-[#9A6B12]">
              {mode === 'out-of-hearts' ? 'استراحة للتأمل ثم إعادة المحاولة' : district.name}
            </span>
          </div>

          {mode === 'out-of-hearts' && (
            <p className="rounded-xl bg-[#FFC857]/20 px-4 py-3 text-base font-medium text-[#1E2147]">
              نفدت القلوب في هذه المحاولة، ولا بأس! اقرئي بطاقة النور لتتزودي، ثم أعيدي المحاولة بعزيمة أجمل.
            </p>
          )}

          {/* Quranic Verses (Amiri Quran 26px, line-height 2) */}
          <div className="space-y-3 rounded-2xl bg-[#1E2147]/[0.04] p-4 text-center">
            {district.verses.map((v, idx) => (
              <div key={idx}>
                <p className="font-quran text-[#1E2147]">{v.text}</p>
                <p className="mt-1 font-cairo text-sm font-bold text-[#7A5610]">{v.surahRef}</p>
              </div>
            ))}
          </div>

          {/* Hadiths with exact Takhrij */}
          <div className="space-y-2.5">
            {district.hadiths.map((h, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-1 rounded-xl border border-[#E0A526]/30 bg-white/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <p className="text-[18px] font-medium leading-relaxed text-[#1E2147]">{h.text}</p>
                <span className="shrink-0 font-cairo text-sm font-bold text-[#2E3670]">
                  ({h.takhrij})
                </span>
              </div>
            ))}
          </div>

          {/* Reflection Question */}
          <div className="rounded-2xl border border-[#2EC4B6]/40 bg-[#2EC4B6]/10 p-4">
            <p className="flex items-center gap-2 font-cairo text-lg font-bold text-[#1E2147]">
              <Sun className="h-5 w-5 text-[#1D8F84]" strokeWidth={2} />
              <span>{district.reflectionPrompt}</span>
            </p>
            <div className="mt-3 grid gap-2">
              {district.reflectionChoices.map((choice) => {
                const active = selectedChoice === choice;
                return (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => setSelectedChoice(choice)}
                    className={`w-full rounded-xl border-2 px-4 py-2.5 text-right text-base font-medium transition ${
                      active
                        ? 'border-[#2EC4B6] bg-[#2EC4B6]/20 text-[#0B1030]'
                        : 'border-[#1E2147]/15 bg-white/80 text-[#1E2147] hover:border-[#2EC4B6]/60'
                    }`}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={() => onContinue(selectedChoice)}
              className="btn-game btn-primary w-full px-8 text-lg sm:w-auto"
            >
              {mode === 'out-of-hearts' ? 'أعدتُ قراءتها — أعيد المحاولة' : 'أضف لرصيدي وتابعي'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
