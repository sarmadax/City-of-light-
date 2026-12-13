import React from 'react';
import {
  Award,
  BookMarked,
  Gem,
  Lock,
  Star,
  UserCog,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CREDITS, DISTRICTS, DISTRICT_ORDER } from '../data/texts';
import type { DistrictId, GameProgress } from '../types/game';
import { HeroineSvg, ShadowSvg } from './Characters';
import { DistrictIcon, DistrictSceneSvg } from './DistrictArt';

interface MapScreenProps {
  progress: GameProgress;
  onSelectDistrict: (id: DistrictId) => void;
  onOpenHero: () => void;
  onOpenNotebook: () => void;
  onOpenClassChallenge: () => void;
  onOpenFinale: () => void;
  onSelectTeam: (idx: number) => void;
  onToggleMute: () => void;
  onGoStart: () => void;
}

export const MapScreen: React.FC<MapScreenProps> = ({
  progress,
  onSelectDistrict,
  onOpenHero,
  onOpenNotebook,
  onOpenClassChallenge,
  onOpenFinale,
  onSelectTeam,
  onToggleMute,
  onGoStart,
}) => {
  const completedCount = DISTRICT_ORDER.filter((id) => progress.districts[id].completed).length;
  const allCompleted = completedCount === 6;
  const shadowStrength = Math.max(0.25, 1.05 - completedCount * 0.14);
  const currentTeam =
    progress.classChallenge.active && progress.classChallenge.teams.length > 0
      ? progress.classChallenge.teams[progress.classChallenge.currentTeamIndex]
      : null;

  return (
    <div className="animate-screen mx-auto flex min-h-screen max-w-5xl flex-col px-3 py-4 sm:px-6 sm:py-6">
      {/* Top Bar */}
      <header className="flex flex-wrap items-center justify-between gap-2 rounded-[22px] border border-[#CBE6DF] bg-white/95 px-3 py-2.5 shadow-[0_6px_20px_rgba(15,76,92,0.08)] sm:px-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onGoStart}
            className="font-cairo text-lg font-extrabold text-[#C87D00] hover:underline"
          >
            مدينة النور
          </button>
          <span className="hidden text-xs font-medium text-[#4A6282] sm:inline">
            {progress.profile?.stage === 'high' ? CREDITS.highSchool : CREDITS.middleSchool}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-full border border-[#CBE6DF] bg-[#F1FAF7] px-3 py-1.5 font-cairo text-sm font-bold text-[#0F766E] tabular-nums">
            <Gem className="h-4 w-4 text-[#169C8D]" />
            <span>{progress.gems}</span>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FFF9ED] px-3 py-1.5 font-cairo text-sm font-bold text-[#B45309] tabular-nums">
            <Award className="h-4 w-4 text-[#E09600]" />
            <span>{progress.badges.length}</span>
          </div>

          <button
            type="button"
            onClick={onOpenHero}
            className="flex h-10 items-center gap-1.5 rounded-full border border-[#CBE6DF] bg-white px-3 font-cairo text-xs font-bold text-[#15294B] hover:border-[#169C8D]"
            title="تعديل البطلة"
          >
            <UserCog className="h-4 w-4 text-[#169C8D]" />
            <span className="hidden sm:inline">{progress.profile?.nickname || 'البطلة'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenNotebook}
            className="flex h-10 items-center gap-1.5 rounded-full border border-[#CBE6DF] bg-white px-3 font-cairo text-xs font-bold text-[#15294B] hover:border-[#C87D00]"
            title="دفتر النور"
          >
            <BookMarked className="h-4 w-4 text-[#C87D00]" />
            <span className="hidden sm:inline">دفتر النور</span>
          </button>

          <button
            type="button"
            onClick={onOpenClassChallenge}
            className="flex h-10 items-center gap-1.5 rounded-full border border-[#CBE6DF] bg-white px-3 font-cairo text-xs font-bold text-[#15294B] hover:border-[#8B5CF6]"
            title="تحدي الفصل ولوحة المعلمة"
          >
            <Users className="h-4 w-4 text-[#7C3AED]" />
            <span className="hidden sm:inline">تحدي الفصل</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#CBE6DF] bg-white text-[#15294B] hover:border-[#169C8D]"
            aria-label={progress.muted ? 'تشغيل الصوت' : 'كتم الصوت'}
          >
            {progress.muted ? (
              <VolumeX className="h-4 w-4 text-[#E11D48]" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#169C8D]" />
            )}
          </button>
        </div>
      </header>

      {/* Class Challenge active team banner */}
      {currentTeam && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#169C8D]/40 bg-white px-4 py-2.5 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: currentTeam.color }} />
            <span className="font-cairo text-sm font-bold text-[#15294B]">
              دور: <span className="text-[#C87D00]">{currentTeam.name}</span>
            </span>
            <span className="text-xs text-[#4A6282]">· رمز الفصل: {progress.classChallenge.roomCode}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {progress.classChallenge.teams.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTeam(idx)}
                className={`rounded-full px-3 py-1 font-cairo text-xs font-bold transition ${
                  idx === progress.classChallenge.currentTeamIndex
                    ? 'bg-[#169C8D] text-white'
                    : 'bg-[#F1FAF7] text-[#4A6282] hover:text-[#15294B]'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Shadow at top of map + Heroine status */}
      <section className="mt-4 flex flex-col items-center justify-between gap-4 rounded-[22px] border border-[#CBE6DF] bg-white p-4 shadow-[0_8px_24px_rgba(15,76,92,0.07)] sm:flex-row sm:px-6">
        <div className="flex items-center gap-4">
          <HeroineSvg
            hijabColor={progress.profile?.hijabColor ?? 'teal'}
            mood={allCompleted ? 'happy' : 'normal'}
            className="h-24 w-20 shrink-0"
          />
          <div>
            <h1 className="font-cairo text-xl sm:text-2xl font-extrabold text-[#C87D00]">
              خريطة مدينة النور
            </h1>
            <p className="mt-1 text-sm sm:text-base text-[#2D4568]">
              {allCompleted
                ? 'أضاءت الأحياء الستة! يمكنك الآن استلام شهادة «سفيرة الأخلاق».'
                : `أضأتِ ${completedCount} من 6 أحياء. افتحي الأحياء بالترتيب ليصغر الظل!`}
            </p>
            {progress.badges.length > 0 && (
              <p className="mt-1 text-xs font-bold text-[#0F766E]">
                الأوسمة: {progress.badges.join(' · ')}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {allCompleted ? (
            <button
              type="button"
              onClick={onOpenFinale}
              className="btn-game btn-primary flex items-center gap-2 px-6 text-base gold-glow"
            >
              <Award className="h-5 w-5" />
              <span>شهادة سفيرة الأخلاق</span>
            </button>
          ) : (
            <div className="flex flex-col items-center rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2">
              <ShadowSvg strength={shadowStrength} className="h-16 w-16" />
              <span className="font-cairo text-xs font-bold text-[#5B3788]">قوة الظل تتراجع</span>
            </div>
          )}
        </div>
      </section>

      {/* Winding Path connecting 6 Districts */}
      <section className="relative mt-5 flex-1">
        {/* Subtle winding SVG connector visible on lg+ 3-column grid */}
        <svg
          viewBox="0 0 800 420"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block opacity-45"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 140 90 C 300 90, 500 90, 660 90 C 740 90, 740 240, 660 240 C 500 240, 300 240, 140 240 C 60 240, 60 360, 140 360"
            fill="none"
            stroke="#E09600"
            strokeWidth="4"
            strokeDasharray="10 10"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DISTRICT_ORDER.map((id) => {
            const meta = DISTRICTS[id];
            const state = progress.districts[id];
            const unlocked = id <= progress.unlockedUpTo || state.completed;

            return (
              <button
                key={id}
                type="button"
                disabled={!unlocked}
                onClick={() => onSelectDistrict(id)}
                className={`card-surface group relative flex flex-col justify-between p-4 text-right transition duration-200 ${
                  unlocked
                    ? 'hover:-translate-y-1 hover:border-[#169C8D] cursor-pointer'
                    : 'opacity-65 cursor-not-allowed bg-[#F8FAFC]'
                }`}
              >
                {/* Header row */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: state.completed ? `${meta.color}22` : '#F1FAF7',
                        border: `1.5px solid ${state.completed ? meta.color : '#CBE6DF'}`,
                      }}
                    >
                      <DistrictIcon
                        id={id}
                        color={state.completed ? meta.color : '#15294B'}
                        className="h-5 w-5"
                      />
                    </span>
                    <div>
                      <p className="font-cairo text-xs font-medium text-[#4A6282]">
                        الحي {id} · {meta.gameTypeLabel}
                      </p>
                      <h2 className="font-cairo text-lg font-bold text-[#15294B] group-hover:text-[#0F766E]">
                        {meta.name}
                      </h2>
                    </div>
                  </div>

                  {!unlocked && (
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E2E8F0] text-[#64748B]">
                      <Lock className="h-4 w-4" />
                    </span>
                  )}
                </div>

                {/* District SVG Scene */}
                <div className="my-3 overflow-hidden rounded-xl border border-[#CBE6DF] bg-[#F1FAF7] p-2">
                  <DistrictSceneSvg id={id} lit={state.completed} className="h-28 w-full" />
                </div>

                {/* Footer Stars & status */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-1" aria-label={`${state.stars} من 3 نجوم`}>
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`h-5 w-5 ${
                          s <= state.stars
                            ? 'fill-[#FFC857] text-[#E09600]'
                            : 'text-[#CBD5E1]'
                        }`}
                        strokeWidth={2}
                      />
                    ))}
                  </div>

                  <span
                    className="font-cairo text-sm font-bold"
                    style={{ color: unlocked ? (state.completed ? '#059669' : '#0F766E') : '#64748B' }}
                  >
                    {!unlocked ? 'مغلق' : state.completed ? 'مضيء · أعيدي اللعب' : 'ابدئي الآن'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
