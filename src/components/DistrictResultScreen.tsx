import React from 'react';
import { Award, BookOpen, Gem, RotateCcw, Star } from 'lucide-react';
import type { DistrictMeta, HijabColorId } from '../types/game';
import { HeroineSvg, NoorSvg } from './Characters';
import { DistrictSceneSvg } from './DistrictArt';

interface DistrictResultScreenProps {
  district: DistrictMeta;
  hijabColor: HijabColorId;
  stars: number;
  gemsEarned: number;
  accuracy: number;
  streakBadgeEarned: boolean;
  hasNextDistrict: boolean;
  onNext: () => void;
  onRetry: () => void;
  onShowLightCard: () => void;
  onBackToMap: () => void;
}

export const DistrictResultScreen: React.FC<DistrictResultScreenProps> = ({
  district,
  hijabColor,
  stars,
  gemsEarned,
  accuracy,
  streakBadgeEarned,
  hasNextDistrict,
  onNext,
  onRetry,
  onShowLightCard,
  onBackToMap,
}) => {
  return (
    <div className="animate-screen mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 py-6 sm:px-8">
      <div className="card-surface p-5 text-center sm:p-8">
        <p className="font-cairo text-sm font-bold text-[#059669]">أضاء {district.name} بنور أفعالك!</p>
        <h1 className="mt-1 font-cairo text-2xl sm:text-[32px] font-extrabold text-[#C87D00]">
          إنجاز رائع!
        </h1>

        {/* Lit district illustration (2s illuminate animation) */}
        <div className="mt-4 rounded-2xl border border-[#FDE68A] bg-[#FFF9ED] p-3">
          <DistrictSceneSvg id={district.id} lit justLit className="h-36 w-full" />
        </div>

        {/* Success quote */}
        <p className="mt-4 text-[18px] leading-relaxed text-[#15294B]">
          {district.successQuoteSpeaker ? `${district.successQuoteSpeaker}: ` : ''}
          {district.successQuote}
        </p>

        {/* Stars */}
        <div className="mt-5 flex items-center justify-center gap-3">
          {[1, 2, 3].map((s) => (
            <Star
              key={s}
              className={`h-10 w-10 transition-transform ${
                s <= stars ? 'fill-[#FFC857] text-[#E09600] scale-110 drop-shadow-[0_4px_10px_rgba(224,150,0,0.35)]' : 'text-[#CBD5E1]'
              }`}
              strokeWidth={2}
            />
          ))}
        </div>

        {/* Metrics */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-3">
            <p className="text-xs font-medium text-[#4A6282]">الجواهر المكتسبة</p>
            <p className="mt-1 flex items-center justify-center gap-1.5 font-cairo text-2xl font-extrabold text-[#0F766E] tabular-nums">
              <Gem className="h-5 w-5 text-[#169C8D]" />
              <span>+{gemsEarned}</span>
            </p>
          </div>
          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFF9ED] p-3">
            <p className="text-xs font-medium text-[#4A6282]">دقة الأداء</p>
            <p className="mt-1 font-cairo text-2xl font-extrabold text-[#C87D00] tabular-nums">
              {accuracy}%
            </p>
          </div>
          <div className="col-span-2 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-3 sm:col-span-1">
            <p className="text-xs font-medium text-[#4A6282]">الوسام</p>
            <p className="mt-1 flex items-center justify-center gap-1 font-cairo text-base font-bold text-[#065F46]">
              <Award className="h-5 w-5 text-[#E09600]" />
              <span>{streakBadgeEarned ? `${district.badgeTitle} + تتابع` : district.badgeTitle}</span>
            </p>
          </div>
        </div>

        {/* Characters celebrating */}
        <div className="mt-5 flex items-center justify-center gap-4">
          <HeroineSvg hijabColor={hijabColor} mood="happy" className="h-24 w-20" />
          <NoorSvg mood="celebrate" className="h-20 w-16" />
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onNext}
            className="btn-game btn-primary px-8 text-lg"
          >
            {hasNextDistrict
              ? district.id < 6
                ? 'الحي التالي'
                : 'المدينة التالية'
              : 'التتويج وشهادة السفيرة'}
          </button>
          <button
            type="button"
            onClick={onRetry}
            className="btn-game btn-secondary flex items-center justify-center gap-2 px-6 text-base"
          >
            <RotateCcw className="h-4 w-4" />
            <span>إعادة</span>
          </button>
          <button
            type="button"
            onClick={onShowLightCard}
            className="btn-game btn-secondary flex items-center justify-center gap-2 px-6 text-base"
          >
            <BookOpen className="h-4 w-4 text-[#C87D00]" />
            <span>بطاقة النور</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onBackToMap}
          className="mt-4 font-cairo text-sm font-bold text-[#4A6282] hover:text-[#169C8D]"
        >
          العودة إلى الخريطة
        </button>
      </div>
    </div>
  );
};
