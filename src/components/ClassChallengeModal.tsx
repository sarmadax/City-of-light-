import React, { useState } from 'react';
import { BarChart3, Users, X } from 'lucide-react';
import { DISTRICTS, DISTRICT_ORDER } from '../data/texts';
import type { ClassChallengeState, ClassTeam, DistrictId, GameProgress } from '../types/game';

interface ClassChallengeModalProps {
  progress: GameProgress;
  onStartClassChallenge: (teams: ClassTeam[], roomCode: string) => void;
  onStopClassChallenge: () => void;
  onSelectTeam: (index: number) => void;
  onResetMistakeStats: () => void;
  onClose: () => void;
}

const TEAM_COLORS = ['#2EC4B6', '#FFC857', '#9B5DE5', '#F15BB5', '#4EA8DE', '#43AA8B'];
const DEFAULT_TEAM_NAMES = [
  'فريق النور',
  'فريق الأمانة',
  'فريق الصدق',
  'فريق الوفاء',
  'فريق الإحسان',
  'فريق التسامح',
];

export const ClassChallengeModal: React.FC<ClassChallengeModalProps> = ({
  progress,
  onStartClassChallenge,
  onStopClassChallenge,
  onSelectTeam,
  onResetMistakeStats,
  onClose,
}) => {
  const [tab, setTab] = useState<'teams' | 'teacher'>('teams');
  const [teamCount, setTeamCount] = useState<number>(
    progress.classChallenge.teams.length >= 2 ? progress.classChallenge.teams.length : 3
  );
  const [roomCode, setRoomCode] = useState<string>(progress.classChallenge.roomCode || '4236');
  const [teamNames, setTeamNames] = useState<string[]>(() =>
    DEFAULT_TEAM_NAMES.map((name, i) => progress.classChallenge.teams[i]?.name || name)
  );

  const completedCount = DISTRICT_ORDER.filter((id) => progress.districts[id].completed).length;
  const completionPct = Math.round((completedCount / DISTRICT_ORDER.length) * 100);

  const topMistakes = Object.values(progress.mistakeStats)
    .sort((a, b) => b.wrongCount - a.wrongCount)
    .slice(0, 6);

  const handleStart = () => {
    const teams: ClassTeam[] = Array.from({ length: teamCount }).map((_, idx) => ({
      id: `team_${idx + 1}`,
      name: teamNames[idx]?.trim() || DEFAULT_TEAM_NAMES[idx],
      color: TEAM_COLORS[idx % TEAM_COLORS.length],
      gems: progress.classChallenge.teams[idx]?.gems ?? 0,
      completedDistricts: progress.classChallenge.teams[idx]?.completedDistricts ?? [],
    }));
    onStartClassChallenge(teams, roomCode.trim() || '4236');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#15294B]/50 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="class-modal-title"
    >
      <div className="animate-screen card-surface relative my-auto w-full max-w-2xl p-5 sm:p-7">
        <button
          type="button"
          onClick={onClose}
          className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#CBE6DF] bg-white text-[#15294B] hover:border-[#169C8D]"
          aria-label="إغلاق"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 id="class-modal-title" className="font-cairo text-2xl font-extrabold text-[#C87D00]">
          تحدي الفصل ولوحة المعلمة
        </h2>
        <p className="mt-1 text-sm text-[#4A6282]">
          تتعاون الفرق على جهاز واحد لإضاءة مدينة واحدة، دون إحراج لأي طالبة.
        </p>

        {/* Segmented tabs */}
        <div className="mt-4 flex gap-2 rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-1.5">
          <button
            type="button"
            onClick={() => setTab('teams')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 font-cairo text-sm font-bold transition ${
              tab === 'teams' ? 'bg-[#169C8D] text-white shadow-xs' : 'text-[#4A6282] hover:text-[#15294B]'
            }`}
          >
            <Users className="h-4 w-4" />
            <span>تحدي الفصل (2–6 فرق)</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('teacher')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 font-cairo text-sm font-bold transition ${
              tab === 'teacher' ? 'bg-[#FFC857] text-[#15294B] shadow-xs' : 'text-[#4A6282] hover:text-[#15294B]'
            }`}
          >
            <BarChart3 className="h-4 w-4" />
            <span>لوحة المعلمة</span>
          </button>
        </div>

        {tab === 'teams' ? (
          <div className="mt-5 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-cairo text-sm font-bold text-[#15294B]">
                  عدد الفرق المتعاونة:
                </label>
                <div className="mt-2 flex gap-2">
                  {[2, 3, 4, 5, 6].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setTeamCount(n)}
                      className={`h-11 flex-1 rounded-xl font-cairo font-bold transition ${
                        teamCount === n
                          ? 'bg-[#FFC857] text-[#15294B] shadow-xs'
                          : 'border border-[#CBE6DF] bg-[#F9FDFC] text-[#15294B]'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="room-code-input" className="block font-cairo text-sm font-bold text-[#15294B]">
                  رمز الدخول للعرض الصفي:
                </label>
                <input
                  id="room-code-input"
                  type="text"
                  maxLength={8}
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-xl border border-[#CBE6DF] bg-[#F9FDFC] px-4 text-center font-cairo text-lg font-bold tracking-widest text-[#C87D00] focus:border-[#169C8D] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {Array.from({ length: teamCount }).map((_, idx) => (
                <div key={idx} className="flex items-center gap-2 rounded-xl border border-[#CBE6DF] bg-[#F9FDFC] p-2">
                  <span
                    className="h-4 w-4 shrink-0 rounded-full"
                    style={{ backgroundColor: TEAM_COLORS[idx] }}
                  />
                  <input
                    type="text"
                    value={teamNames[idx]}
                    onChange={(e) => {
                      const next = [...teamNames];
                      next[idx] = e.target.value;
                      setTeamNames(next);
                    }}
                    className="w-full bg-transparent text-base text-[#15294B] focus:outline-none"
                    aria-label={`اسم الفريق ${idx + 1}`}
                  />
                </div>
              ))}
            </div>

            {progress.classChallenge.active && (
              <div className="rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-3.5">
                <p className="font-cairo text-sm font-bold text-[#0F766E]">
                  تحدي الفصل نشط حاليًا (رمز {progress.classChallenge.roomCode}) — اختاري الفريق الحالي:
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {progress.classChallenge.teams.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onSelectTeam(idx)}
                      className={`rounded-full px-3.5 py-1.5 font-cairo text-xs font-bold transition ${
                        progress.classChallenge.currentTeamIndex === idx
                          ? 'bg-[#FFC857] text-[#15294B]'
                          : 'border border-[#CBE6DF] bg-white text-[#15294B]'
                      }`}
                    >
                      {t.name} ({t.gems} جوهرة)
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3 justify-end">
              {progress.classChallenge.active && (
                <button
                  type="button"
                  onClick={onStopClassChallenge}
                  className="btn-game btn-secondary px-5 text-sm"
                >
                  العودة للعب الفردي
                </button>
              )}
              <button type="button" onClick={handleStart} className="btn-game btn-primary px-7 text-base">
                {progress.classChallenge.active ? 'تحديث الفرق' : 'بدء تحدي الفصل'}
              </button>
            </div>
          </div>
        ) : (
          /* Teacher Dashboard: completion % and most missed situations WITHOUT student names */
          <div className="mt-5 space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-4">
                <p className="text-sm font-medium text-[#4A6282]">نسبة إنجاز المدينة</p>
                <p className="mt-1 font-cairo text-3xl font-extrabold text-[#059669] tabular-nums">
                  {completionPct}%
                </p>
                <p className="mt-1 text-xs text-[#4A6282]">
                  {completedCount} من {DISTRICT_ORDER.length} محطة مضيئة
                </p>
              </div>
              <div className="rounded-2xl border border-[#FDE68A] bg-[#FFF9ED] p-4">
                <p className="text-sm font-medium text-[#4A6282]">رصيد الجواهر الكلي</p>
                <p className="mt-1 font-cairo text-3xl font-extrabold text-[#C87D00] tabular-nums">
                  {progress.gems}
                </p>
                <p className="mt-1 text-xs text-[#4A6282]">
                  النتائج مجمّعة للحوار الصفي دون أسماء طالبات
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#CBE6DF] bg-[#F9FDFC] p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-cairo text-base font-bold text-[#C87D00]">
                  أكثر المواقف خطأً (لفتح حوار صفي هادف)
                </h3>
                {topMistakes.length > 0 && (
                  <button
                    type="button"
                    onClick={onResetMistakeStats}
                    className="text-xs font-cairo font-bold text-[#E11D48] hover:underline"
                  >
                    تصفير الإحصائية
                  </button>
                )}
              </div>

              {topMistakes.length === 0 ? (
                <p className="mt-3 text-sm text-[#4A6282]">
                  لم تُسجل أخطاء بعد. ستظهر هنا المواقف الأكثر تكرارًا للخطأ بشكل مجمّع بعد اللعب.
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {topMistakes.map((m, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#CBE6DF] bg-white px-3.5 py-2.5 text-sm"
                    >
                      <div>
                        <span className="font-medium text-[#15294B]">{m.prompt}</span>
                        <span className="mr-2 text-xs font-bold text-[#0F766E]">
                          · {DISTRICTS[m.districtId as DistrictId].name}
                        </span>
                      </div>
                      <span className="shrink-0 font-cairo font-bold text-[#E11D48] tabular-nums">
                        {m.wrongCount} مرات
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
