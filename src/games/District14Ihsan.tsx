import React, { useMemo, useState } from 'react';
import { Home } from 'lucide-react';
import { NoorSvg } from '../components/Characters';
import { FeedbackDrawer } from '../components/FeedbackDrawer';
import { TopHud } from '../components/TopHud';
import { CITY_14_DOORS } from '../data/newCitiesData';
import { DISTRICTS } from '../data/texts';
import { sound } from '../utils/audio';
import { shuffleArray } from '../utils/storage';
import type { DistrictGameProps } from './common';

export const District14Ihsan: React.FC<DistrictGameProps> = ({
  hearts,
  gems,
  muted,
  onToggleMute,
  onBackToMap,
  onLoseHeart,
  onEarnGems,
  onRecordMistake,
  onOutOfHearts,
  onWin,
}) => {
  const meta = DISTRICTS[14];
  const [litDoors, setLitDoors] = useState<string[]>([]);
  const [selectedDoorId, setSelectedDoorId] = useState<string>(CITY_14_DOORS[0].id);

  const [feedback, setFeedback] = useState<{
    visible: boolean;
    isCorrect: boolean;
    message: string;
  }>({ visible: false, isCorrect: true, message: '' });

  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [earnedGems, setEarnedGems] = useState(0);
  const [gemBurstKey, setGemBurstKey] = useState(0);
  const [pausedModal, setPausedModal] = useState(false);

  const activeDoor = CITY_14_DOORS.find((d) => d.id === selectedDoorId) ?? CITY_14_DOORS[0];

  const shuffledOptions = useMemo(() => {
    if (!activeDoor) return [];
    return shuffleArray([activeDoor.kindAct, activeDoor.harmAct]);
  }, [activeDoor]);

  const handleChooseAct = (act: string) => {
    if (feedback.visible || !activeDoor || litDoors.includes(activeDoor.id)) return;

    if (act === activeDoor.kindAct) {
      sound.playCorrect();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setMaxStreak((m) => Math.max(m, nextStreak));
      setCorrectCount((c) => c + 1);
      setTotalAttempts((t) => t + 1);
      setEarnedGems((g) => g + 2);
      setGemBurstKey((k) => k + 1);
      onEarnGems(2);
      setLitDoors((prev) => [...prev, activeDoor.id]);
      setFeedback({ visible: true, isCorrect: true, message: activeDoor.explanationKind });
    } else {
      sound.playWrong();
      setStreak(0);
      setTotalAttempts((t) => t + 1);
      onRecordMistake(14, activeDoor.doorTitle);
      const rem = onLoseHeart();
      setFeedback({ visible: true, isCorrect: false, message: activeDoor.explanationHarm });
      if (rem <= 0) {
        window.setTimeout(() => onOutOfHearts(), 450);
      }
    }
  };

  const handleNext = () => {
    setFeedback((f) => ({ ...f, visible: false }));
    if (hearts <= 0) return;

    if (litDoors.length >= CITY_14_DOORS.length) {
      onWin({
        gemsEarned: earnedGems,
        correctCount,
        totalCount: Math.max(1, totalAttempts),
        maxStreak,
      });
      return;
    }

    const nextPending = CITY_14_DOORS.find((d) => !litDoors.includes(d.id));
    if (nextPending) {
      setSelectedDoorId(nextPending.id);
    }
  };

  return (
    <div className="animate-screen flex min-h-screen flex-col pb-8">
      <TopHud
        title={meta.name}
        hearts={hearts}
        gems={gems}
        gemBurstKey={gemBurstKey}
        onPause={() => setPausedModal(true)}
        onBack={onBackToMap}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto mt-4 w-full max-w-4xl flex-1 px-3 sm:px-6">
        <div className="card-surface p-4 sm:p-6">
          <div className="flex items-center justify-between border-b border-[#CBE6DF] pb-3">
            <div className="flex items-center gap-2">
              <Home className="h-5 w-5 text-[#EA580C]" />
              <h1 className="font-cairo text-xl font-bold text-[#EA580C]">
                مبادرات الجيرة ({litDoors.length}/{CITY_14_DOORS.length})
              </h1>
            </div>
            <span className="font-cairo text-sm font-bold text-[#0F766E]">التتابع: {streak}</span>
          </div>

          {/* Neighborhood courtyard doors grid */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {CITY_14_DOORS.map((door) => {
              const lit = litDoors.includes(door.id);
              const selected = selectedDoorId === door.id;
              return (
                <button
                  key={door.id}
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setSelectedDoorId(door.id);
                  }}
                  className={`flex flex-col items-center gap-1.5 rounded-2xl border-2 p-3 text-center transition ${
                    lit
                      ? 'border-[#10B981] bg-[#ECFDF5] text-[#065F46]'
                      : selected
                      ? 'border-[#F97316] bg-[#FFF7ED] text-[#9A3412] shadow-xs'
                      : 'border-[#CBE6DF] bg-[#F9FDFC] text-[#15294B] hover:border-[#F97316]'
                  }`}
                >
                  <Home className={`h-6 w-6 ${lit ? 'text-[#059669]' : 'text-[#EA580C]'}`} />
                  <span className="font-cairo text-xs font-bold leading-snug">{door.doorTitle}</span>
                  <span className="text-[11px] font-medium">
                    {lit ? 'أضاءت الدار' : 'بحاجة لمبادرة'}
                  </span>
                </button>
              );
            })}
          </div>

          {activeDoor && (
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED] p-5">
                <h2 className="font-cairo text-lg font-extrabold text-[#9A3412]">
                  {activeDoor.doorTitle}
                </h2>
                <p className="mt-1 text-sm text-[#4A6282]">{activeDoor.residentDesc}</p>
                <p className="mt-2 font-medium text-base text-[#15294B]">
                  الموقف: {activeDoor.needDesc}
                </p>
              </div>

              {litDoors.includes(activeDoor.id) ? (
                <p className="rounded-xl border border-[#10B981] bg-[#ECFDF5] p-4 text-center font-cairo font-bold text-[#065F46]">
                  أضاءت هذه الدار بإحسانك! اختاري دارًا أخرى من الأعلى.
                </p>
              ) : (
                <div className="grid gap-3">
                  {shuffledOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={feedback.visible}
                      onClick={() => handleChooseAct(opt)}
                      className="btn-game btn-secondary min-h-[58px] px-5 py-3 text-base sm:text-lg"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <FeedbackDrawer
            visible={feedback.visible}
            isCorrect={feedback.isCorrect}
            message={feedback.message}
            onNext={handleNext}
          />
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#CBE6DF] bg-white p-3 shadow-sm">
          <NoorSvg mood="encourage" className="h-16 w-14 shrink-0" />
          <p className="text-sm sm:text-base text-[#15294B]">
            <span className="font-cairo font-bold text-[#C87D00]">نور: </span>
            زوري جميع أبواب الحي لتتعرّفي على حاجة الجيران وتزرعي الإحسان بلطف وذوق.
          </p>
        </div>
      </main>

      {pausedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#15294B]/50 backdrop-blur-xs p-4">
          <div className="card-surface w-full max-w-sm p-6 text-center">
            <h2 className="font-cairo text-2xl font-bold text-[#C87D00]">استراحة مؤقتة</h2>
            <div className="mt-6 flex flex-col gap-3">
              <button type="button" onClick={() => setPausedModal(false)} className="btn-game btn-primary w-full">
                متابعة اللعب
              </button>
              <button type="button" onClick={onBackToMap} className="btn-game btn-secondary w-full">
                العودة للخريطة
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
