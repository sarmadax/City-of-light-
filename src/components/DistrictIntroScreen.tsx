import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import type { DistrictMeta, HijabColorId } from '../types/game';
import { NoorSvg } from './Characters';
import { DistrictIcon, DistrictSceneSvg } from './DistrictArt';

interface DistrictIntroScreenProps {
  district: DistrictMeta;
  hijabColor: HijabColorId;
  onStartGame: () => void;
  onBack: () => void;
}

export const DistrictIntroScreen: React.FC<DistrictIntroScreenProps> = ({
  district,
  onStartGame,
  onBack,
}) => {
  return (
    <div className="animate-screen mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 py-6 sm:px-8">
      <div className="mb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-[#CBE6DF] bg-white px-4 py-2 font-cairo text-sm font-bold text-[#15294B] shadow-xs hover:border-[#169C8D]"
        >
          <ArrowRight className="h-4 w-4" />
          <span>العودة للخريطة</span>
        </button>
      </div>

      <div className="card-surface p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-2xl"
              style={{ backgroundColor: `${district.color}22`, border: `2px solid ${district.color}` }}
            >
              <DistrictIcon id={district.id} color={district.color} className="h-6 w-6" />
            </span>
            <div>
              <p className="font-cairo text-sm font-bold text-[#0F766E]">
                {district.id <= 6 ? `الحي ${district.id}` : `المدينة ${district.id}`} · {district.gameTypeLabel}
              </p>
              <h1 className="font-cairo text-2xl sm:text-[32px] font-extrabold text-[#C87D00]">
                {district.name}
              </h1>
            </div>
          </div>
        </div>

        {/* Scene preview */}
        <div className="mt-5 rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-3">
          <DistrictSceneSvg id={district.id} lit={false} className="h-36 w-full" />
        </div>

        {/* Noor dialogue */}
        <div className="mt-5 flex items-center gap-4 rounded-2xl border border-[#FDE68A] bg-[#FFF9ED] p-4">
          <NoorSvg mood="welcome" className="h-20 w-16 shrink-0" />
          <div>
            <p className="font-cairo text-sm font-bold text-[#B45309]">
              {district.enterQuoteSpeaker}
            </p>
            <p className="mt-1 text-[18px] leading-relaxed text-[#15294B]">{district.enterQuote}</p>
          </div>
        </div>

        {/* 3 illustrated gameplay steps */}
        <div className="mt-6">
          <h2 className="font-cairo text-lg font-bold text-[#15294B]">طريقة اللعب في 3 خطوات:</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {district.introSteps.map((step, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-2 rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-4"
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full font-cairo text-sm font-extrabold text-[#15294B]"
                  style={{ backgroundColor: district.color }}
                >
                  {idx + 1}
                </span>
                <p className="text-base leading-relaxed text-[#15294B]">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={onStartGame}
            className="btn-game btn-primary flex w-full items-center justify-center gap-2 px-10 text-lg sm:w-auto"
          >
            <Play className="h-5 w-5" />
            <span>ابدئي التحدي</span>
          </button>
        </div>
      </div>
    </div>
  );
};
