import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CREDITS, HIJAB_COLORS } from '../data/texts';
import type { HijabColorId, PlayerProfile, StageType } from '../types/game';
import { HeroineSvg } from './Characters';

interface HeroSetupScreenProps {
  initialProfile: PlayerProfile | null;
  onSave: (profile: PlayerProfile) => void;
  onBack: () => void;
}

export const HeroSetupScreen: React.FC<HeroSetupScreenProps> = ({
  initialProfile,
  onSave,
  onBack,
}) => {
  const [nickname, setNickname] = useState(initialProfile?.nickname ?? '');
  const [hijabColor, setHijabColor] = useState<HijabColorId>(initialProfile?.hijabColor ?? 'teal');
  const [stage, setStage] = useState<StageType>(initialProfile?.stage ?? 'middle');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nickname.trim();
    if (cleaned.length < 2) {
      setError('فضلاً اكتبي اسمك المستعار (حرفين على الأقل).');
      return;
    }
    onSave({ nickname: cleaned, hijabColor, stage });
  };

  return (
    <div className="animate-screen mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 py-6 sm:px-8">
      <div className="mb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-[#2E3670] bg-[#1B2150] px-4 py-2 font-cairo text-sm font-bold text-[#FFF8EC] hover:border-[#FFC857]"
        >
          <ArrowRight className="h-4 w-4" />
          <span>رجوع</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="card-surface p-5 sm:p-8">
        <h1 className="font-cairo text-2xl sm:text-[32px] font-extrabold text-[#FFC857] text-center">
          صمّمي بطلتكِ
        </h1>
        <p className="mt-1 text-center text-base text-[#FFF8EC]/80">
          اختاري لون حجابك واسمك المستعار ومرحلتك الدراسية لتبدئي رحلة الإضاءة.
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-[200px_1fr] md:items-center">
          {/* Live Heroine Preview */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#2E3670] bg-[#0B1030]/60 p-4">
            <HeroineSvg hijabColor={hijabColor} mood="happy" className="h-40 w-32" />
            <p className="mt-2 font-cairo text-base font-bold text-[#FFC857]">
              {nickname.trim() || 'حاملة النور'}
            </p>
            <p className="text-xs text-[#FFF8EC]/70">
              {stage === 'middle' ? CREDITS.middleSchool : CREDITS.highSchool}
            </p>
          </div>

          {/* Options */}
          <div className="space-y-5">
            {/* Nickname */}
            <div>
              <label htmlFor="hero-nickname" className="block font-cairo text-base font-bold text-[#FFF8EC]">
                الاسم المستعار
              </label>
              <input
                id="hero-nickname"
                type="text"
                maxLength={24}
                value={nickname}
                onChange={(e) => {
                  setNickname(e.target.value);
                  setError('');
                }}
                placeholder="مثال: سارة النور"
                className="mt-2 min-h-[52px] w-full rounded-2xl border border-[#2E3670] bg-[#0B1030]/80 px-4 text-lg text-[#FFF8EC] placeholder:text-[#FFF8EC]/40 focus:border-[#FFC857] focus:outline-none"
              />
              {error && <p className="mt-1.5 text-sm font-bold text-[#FF6B6B]">{error}</p>}
            </div>

            {/* 6 Hijab colors */}
            <div>
              <span className="block font-cairo text-base font-bold text-[#FFF8EC]">
                لون الحجاب (6 ألوان)
              </span>
              <div className="mt-2.5 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                {HIJAB_COLORS.map((color) => {
                  const selected = hijabColor === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setHijabColor(color.id)}
                      className={`flex h-12 items-center justify-center rounded-xl border-2 transition ${
                        selected ? 'border-[#FFC857] scale-105' : 'border-[#2E3670]'
                      }`}
                      style={{ backgroundColor: color.main }}
                      aria-label={color.label}
                      title={color.label}
                    >
                      {selected && <Check className="h-5 w-5 text-[#0B1030]" strokeWidth={3} />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stage selector */}
            <div>
              <span className="block font-cairo text-base font-bold text-[#FFF8EC]">
                المرحلة الدراسية
              </span>
              <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setStage('middle')}
                  className={`min-h-[56px] rounded-2xl border-2 px-4 py-3 text-right transition ${
                    stage === 'middle'
                      ? 'border-[#2EC4B6] bg-[#2EC4B6]/15 text-[#FFF8EC]'
                      : 'border-[#2E3670] bg-[#0B1030]/60 text-[#FFF8EC]/80'
                  }`}
                >
                  <p className="font-cairo text-base font-bold">المرحلة المتوسطة</p>
                  <p className="text-xs text-[#FFC857]">{CREDITS.middleSchool}</p>
                </button>
                <button
                  type="button"
                  onClick={() => setStage('high')}
                  className={`min-h-[56px] rounded-2xl border-2 px-4 py-3 text-right transition ${
                    stage === 'high'
                      ? 'border-[#2EC4B6] bg-[#2EC4B6]/15 text-[#FFF8EC]'
                      : 'border-[#2E3670] bg-[#0B1030]/60 text-[#FFF8EC]/80'
                  }`}
                >
                  <p className="font-cairo text-base font-bold">المرحلة الثانوية</p>
                  <p className="text-xs text-[#FFC857]">{CREDITS.highSchool}</p>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 flex justify-end">
          <button type="submit" className="btn-game btn-primary w-full px-10 text-lg sm:w-auto">
            دخول خريطة المدينة
          </button>
        </div>
      </form>
    </div>
  );
};
