import React, { useEffect, useState } from 'react';
import { Mountain } from 'lucide-react';
import { NoorSvg } from '../components/Characters';
import { FeedbackDrawer } from '../components/FeedbackDrawer';
import { TopHud } from '../components/TopHud';
import { CITY_16_SUMMIT_STEPS } from '../data/newCitiesData';
import { DISTRICTS } from '../data/texts';
import { sound } from '../utils/audio';
import { shuffleArray } from '../utils/storage';
import type { DistrictGameProps } from './common';

export const District16Azm: React.FC<DistrictGameProps> = ({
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
  const meta = DISTRICTS[16];
  const steps = CITY_16_SUMMIT_STEPS;
  const [stepIdx, setStepIdx] = useState(0);
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);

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

  const currentStep = steps[stepIdx];

  useEffect(() => {
    if (!currentStep) return;
    setShuffledOptions(shuffleArray([currentStep.steadfastChoice, currentStep.giveUpChoice]));
  }, [stepIdx, currentStep]);

  const handleChoose = (opt: string) => {
    if (feedback.visible || !currentStep) return;
    if (opt === currentStep.steadfastChoice) {
      sound.playCorrect();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setMaxStreak((m) => Math.max(m, nextStreak));
      setCorrectCount((c) => c + 1);
      setTotalAttempts((t) => t + 1);
      setEarnedGems((g) => g + 2);
      setGemBurstKey((k) => k + 1);
      onEarnGems(2);
      setFeedback({ visible: true, isCorrect: true, message: currentStep.explanationWin });
    } else {
      sound.playWrong();
      setStreak(0);
      setTotalAttempts((t) => t + 1);
      onRecordMistake(16, currentStep.altitudeLabel);
      const rem = onLoseHeart();
      setFeedback({ visible: true, isCorrect: false, message: currentStep.explanationFail });
      if (rem <= 0) {
        window.setTimeout(() => onOutOfHearts(), 450);
      }
    }
  };

  const handleNext = () => {
    setFeedback((f) => ({ ...f, visible: false }));
    if (hearts <= 0) return;

    if (stepIdx + 1 < steps.length) {
      setStepIdx((i) => i + 1);
    } else {
      onWin({
        gemsEarned: earnedGems,
        correctCount,
        totalCount: Math.max(1, totalAttempts),
        maxStreak,
      });
    }
  };

  const climberCoords = [
    { x: 42, y: 92 },
    { x: 86, y: 76 },
    { x: 132, y: 62 },
    { x: 178, y: 50 },
    { x: 224, y: 36 },
    { x: 268, y: 20 },
  ];
  const pos = climberCoords[Math.min(stepIdx, climberCoords.length - 1)];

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
              <Mountain className="h-5 w-5 text-[#CA8A04]" />
              <h1 className="font-cairo text-xl font-bold text-[#CA8A04]">
                صعود قمة العزم ({stepIdx + 1}/{steps.length})
              </h1>
            </div>
            <span className="font-cairo text-sm font-bold text-[#0F766E]">التتابع: {streak}</span>
          </div>

          {/* Live Mountain Trail SVG */}
          <div className="mt-4 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-3">
            <svg viewBox="0 0 320 110" className="h-28 w-full" aria-label="مسار القمة">
              <polygon points="10,104 95,46 180,104" fill="#A7F3D0" />
              <polygon points="120,104 268,18 312,104" fill="#34D399" />
              <polygon points="248,36 268,18 286,36" fill="#FFFFFF" />
              {/* Trail path */}
              <path
                d="M 42 92 L 86 76 L 132 62 L 178 50 L 224 36 L 268 20"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3"
                strokeDasharray="6 4"
              />
              {/* 6 Flag points */}
              {climberCoords.map((pt, i) => (
                <circle
                  key={i}
                  cx={pt.x}
                  cy={pt.y}
                  r={i <= stepIdx ? 5.5 : 4}
                  fill={i < stepIdx ? '#10B981' : i === stepIdx ? '#F59E0B' : '#FFFFFF'}
                  stroke="#B45309"
                  strokeWidth="1.5"
                />
              ))}
              {/* Active climber glow */}
              <circle cx={pos.x} cy={pos.y} r="10" fill="#FFC857" opacity="0.45" />
            </svg>
          </div>

          {currentStep && (
            <div className="mt-5 space-y-5">
              <div className="rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-5 text-center">
                <p className="font-cairo text-xs font-bold text-[#0F766E]">
                  {currentStep.altitudeLabel}
                </p>
                <h2 className="mt-2 font-cairo text-xl sm:text-2xl font-extrabold text-[#15294B]">
                  {currentStep.obstacleThought}
                </h2>
              </div>

              <div className="grid gap-3">
                {shuffledOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={feedback.visible}
                    onClick={() => handleChoose(opt)}
                    className="btn-game btn-secondary min-h-[58px] px-5 py-3 text-base sm:text-lg"
                  >
                    {opt}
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
            احرصي على ما ينفعك واستعيني بالله ولا تعجزي؛ القمة تنتظر صاحبة العزيمة!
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
