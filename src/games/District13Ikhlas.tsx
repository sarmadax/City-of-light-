import React, { useEffect, useMemo, useState } from 'react';
import { Compass, Eye, EyeOff } from 'lucide-react';
import { NoorSvg } from '../components/Characters';
import { FeedbackDrawer } from '../components/FeedbackDrawer';
import { TopHud } from '../components/TopHud';
import { CITY_13_CASES } from '../data/newCitiesData';
import { DISTRICTS } from '../data/texts';
import { sound } from '../utils/audio';
import { shuffleArray } from '../utils/storage';
import type { DistrictGameProps } from './common';

export const District13Ikhlas: React.FC<DistrictGameProps> = ({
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
  const meta = DISTRICTS[13];
  const cases = useMemo(() => shuffleArray(CITY_13_CASES), []);
  const [cIdx, setCIdx] = useState(0);
  const [lens, setLens] = useState<'public' | 'secret'>('public');
  const [shuffledChoices, setShuffledChoices] = useState<string[]>([]);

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

  const currentCase = cases[cIdx];

  useEffect(() => {
    if (!currentCase) return;
    setLens('public');
    setShuffledChoices(shuffleArray([currentCase.sincereChoice, currentCase.showOffChoice]));
  }, [cIdx, currentCase]);

  const handleChoose = (choice: string) => {
    if (feedback.visible || !currentCase) return;
    if (choice === currentCase.sincereChoice) {
      sound.playCorrect();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setMaxStreak((m) => Math.max(m, nextStreak));
      setCorrectCount((c) => c + 1);
      setTotalAttempts((t) => t + 1);
      setEarnedGems((g) => g + 2);
      setGemBurstKey((k) => k + 1);
      onEarnGems(2);
      setFeedback({ visible: true, isCorrect: true, message: currentCase.explanationSincere });
    } else {
      sound.playWrong();
      setStreak(0);
      setTotalAttempts((t) => t + 1);
      onRecordMistake(13, currentCase.situation);
      const rem = onLoseHeart();
      setFeedback({ visible: true, isCorrect: false, message: currentCase.explanationShowOff });
      if (rem <= 0) {
        window.setTimeout(() => onOutOfHearts(), 450);
      }
    }
  };

  const handleNext = () => {
    setFeedback((f) => ({ ...f, visible: false }));
    if (hearts <= 0) return;
    if (cIdx + 1 < cases.length) {
      setCIdx((i) => i + 1);
    } else {
      onWin({
        gemsEarned: earnedGems,
        correctCount,
        totalCount: Math.max(1, totalAttempts),
        maxStreak,
      });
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
              <Compass className="h-5 w-5 text-[#7C3AED]" />
              <h1 className="font-cairo text-xl font-bold text-[#7C3AED]">
                كشّاف النية الخفية ({cIdx + 1}/{cases.length})
              </h1>
            </div>
            <span className="font-cairo text-sm font-bold text-[#C87D00]">التتابع: {streak}</span>
          </div>

          {currentCase && (
            <div className="mt-5 space-y-5">
              <div className="rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF] p-5 text-center">
                <p className="font-cairo text-xs font-bold text-[#6D28D9]">الموقف:</p>
                <h2 className="mt-1 font-cairo text-xl sm:text-2xl font-extrabold text-[#15294B]">
                  {currentCase.situation}
                </h2>
              </div>

              {/* Dual Observatory Lens Toggle */}
              <div className="rounded-2xl border border-[#CBE6DF] bg-[#F9FDFC] p-4">
                <div className="flex gap-2 rounded-xl bg-[#EEF2FF] p-1">
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setLens('public');
                    }}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 font-cairo text-sm font-bold transition ${
                      lens === 'public'
                        ? 'bg-white text-[#4C1D95] shadow-xs'
                        : 'text-[#4A6282] hover:text-[#15294B]'
                    }`}
                  >
                    <Eye className="h-4 w-4" />
                    <span>عدسة أمام الناس</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setLens('secret');
                    }}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 font-cairo text-sm font-bold transition ${
                      lens === 'secret'
                        ? 'bg-[#7C3AED] text-white shadow-xs'
                        : 'text-[#4A6282] hover:text-[#15294B]'
                    }`}
                  >
                    <EyeOff className="h-4 w-4" />
                    <span>عدسة الخفاء (مراقبة الله)</span>
                  </button>
                </div>

                <p className="mt-3 text-center text-base font-medium text-[#15294B]">
                  {lens === 'public' ? currentCase.publicView : currentCase.secretView}
                </p>
              </div>

              <div className="grid gap-3">
                {shuffledChoices.map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    disabled={feedback.visible}
                    onClick={() => handleChoose(choice)}
                    className="btn-game btn-secondary min-h-[58px] px-5 py-3 text-base sm:text-lg"
                  >
                    {choice}
                  </button>
                ))}
              </div>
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
            جرّبي عدسة الخفاء! العمل الصالح يكون أثقل حين تراقبين الله لا كاميرات الناس.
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
