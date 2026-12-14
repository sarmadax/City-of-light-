import React, { useEffect, useMemo, useState } from 'react';
import { Clock, HelpCircle } from 'lucide-react';
import { NoorSvg } from '../components/Characters';
import { FeedbackDrawer } from '../components/FeedbackDrawer';
import { TopHud } from '../components/TopHud';
import { CITY_9_QUESTIONS, CITY_9_SCHEDULE_ITEMS } from '../data/newCitiesData';
import { DISTRICTS } from '../data/texts';
import { sound } from '../utils/audio';
import { shuffleArray } from '../utils/storage';
import type { DistrictGameProps } from './common';

const SCHEDULE_SLOTS: Array<'العصر' | 'المغرب' | 'العشاء' | 'مضيع للوقت'> = [
  'العصر',
  'المغرب',
  'العشاء',
  'مضيع للوقت',
];

export const District9Waqt: React.FC<DistrictGameProps> = ({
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
  const meta = DISTRICTS[9];
  const [phase, setPhase] = useState<'schedule' | 'questions'>('schedule');

  const schedulePool = useMemo(() => shuffleArray(CITY_9_SCHEDULE_ITEMS), []);
  const [sIdx, setSIdx] = useState(0);
  const [litLamps, setLitLamps] = useState(0);

  const questions = useMemo(() => shuffleArray(CITY_9_QUESTIONS), []);
  const [qIdx, setQIdx] = useState(0);
  const [shuffledChoices, setShuffledChoices] = useState<string[]>([]);

  const [feedback, setFeedback] = useState<{
    visible: boolean;
    isCorrect: boolean;
    message: string;
  }>({ visible: false, isCorrect: true, message: '' });

  const [hintText, setHintText] = useState('ضعي كل نشاط في وقته الصحيح من اليوم، واستبعدي مضيّعات الوقت!');
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [earnedGems, setEarnedGems] = useState(0);
  const [gemBurstKey, setGemBurstKey] = useState(0);
  const [pausedModal, setPausedModal] = useState(false);

  const currentSchedule = schedulePool[sIdx];
  const currentQ = questions[qIdx];

  useEffect(() => {
    if (phase === 'questions' && currentQ) {
      setShuffledChoices(shuffleArray([currentQ.correct, currentQ.wrong]));
    }
  }, [phase, qIdx, currentQ]);

  const registerRight = (msg: string) => {
    sound.playCorrect();
    const nextStreak = streak + 1;
    setStreak(nextStreak);
    setMaxStreak((m) => Math.max(m, nextStreak));
    setCorrectCount((c) => c + 1);
    setTotalAttempts((t) => t + 1);
    setEarnedGems((g) => g + 2);
    setGemBurstKey((k) => k + 1);
    onEarnGems(2);
    setLitLamps((l) => l + 1);
    setFeedback({ visible: true, isCorrect: true, message: msg });
  };

  const registerWrong = (prompt: string, msg: string) => {
    sound.playWrong();
    setStreak(0);
    setTotalAttempts((t) => t + 1);
    onRecordMistake(9, prompt);
    const rem = onLoseHeart();
    setFeedback({ visible: true, isCorrect: false, message: msg });
    if (rem <= 0) {
      window.setTimeout(() => onOutOfHearts(), 450);
    }
  };

  const handlePlaceSlot = (slot: typeof SCHEDULE_SLOTS[number]) => {
    if (feedback.visible || !currentSchedule) return;
    if (slot === currentSchedule.period) {
      registerRight(currentSchedule.reason);
    } else {
      registerWrong(
        `جدولة النشاط: ${currentSchedule.label}`,
        `راجعي التوقيت المناسب: ${currentSchedule.reason}`
      );
    }
  };

  const handleQuestionAnswer = (choice: string) => {
    if (feedback.visible || !currentQ) return;
    if (choice === currentQ.correct) {
      registerRight(currentQ.explanationCorrect);
    } else {
      registerWrong(currentQ.situation, currentQ.explanationWrong);
    }
  };

  const handleNext = () => {
    setFeedback((f) => ({ ...f, visible: false }));
    if (hearts <= 0) return;

    if (phase === 'schedule') {
      if (sIdx + 1 < schedulePool.length) {
        setSIdx((i) => i + 1);
      } else {
        setPhase('questions');
        setHintText('والآن: تصرّفي بانضباط أمام مغريات التسويف.');
      }
    } else {
      if (qIdx + 1 < questions.length) {
        setQIdx((i) => i + 1);
      } else {
        onWin({
          gemsEarned: earnedGems,
          correctCount,
          totalCount: Math.max(1, totalAttempts),
          maxStreak,
        });
      }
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
          {/* Lighthouse progress header */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#FDE68A] bg-[#FFF9ED] px-4 py-3">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-[#C87D00]" />
              <span className="font-cairo text-base font-bold text-[#C87D00]">
                {phase === 'schedule'
                  ? `المرحلة 1: ترتيب جدول اليوم (${sIdx + 1}/${schedulePool.length})`
                  : `المرحلة 2: مواقف الانضباط (${qIdx + 1}/${questions.length})`}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: 9 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-3 w-3 rounded-full transition ${
                    idx < litLamps ? 'bg-[#F59E0B] shadow-[0_0_6px_rgba(245,158,11,0.6)]' : 'bg-[#E2E8F0]'
                  }`}
                />
              ))}
            </div>
          </div>

          {phase === 'schedule' && currentSchedule ? (
            <div className="mt-5 space-y-5">
              <div className="rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-6 text-center">
                <p className="font-cairo text-xs font-bold text-[#0F766E]">بطاقة النشاط اليومي:</p>
                <h2 className="mt-2 font-cairo text-xl sm:text-2xl font-extrabold text-[#15294B]">
                  {currentSchedule.label}
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {SCHEDULE_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    disabled={feedback.visible}
                    onClick={() => handlePlaceSlot(slot)}
                    className={`btn-game min-h-[64px] px-3 py-3 text-base ${
                      slot === 'مضيع للوقت'
                        ? 'border-2 border-[#FDA4AF] bg-[#FFF1F2] text-[#9F1239] hover:bg-[#FFE4E6]'
                        : 'btn-secondary'
                    }`}
                  >
                    {slot === 'مضيع للوقت' ? 'استبعاد (مضيّع للوقت)' : `فترة ${slot}`}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            currentQ && (
              <div className="mt-5 space-y-5">
                <div className="rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-5 text-center">
                  <h2 className="font-cairo text-xl sm:text-2xl font-bold text-[#15294B]">
                    {currentQ.situation}
                  </h2>
                </div>
                <div className="grid gap-3">
                  {shuffledChoices.map((choice) => (
                    <button
                      key={choice}
                      type="button"
                      disabled={feedback.visible}
                      onClick={() => handleQuestionAnswer(choice)}
                      className="btn-game btn-secondary min-h-[58px] px-5 py-3 text-base sm:text-lg"
                    >
                      {choice}
                    </button>
                  ))}
                </div>
              </div>
            )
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
          <p className="flex-1 text-sm sm:text-base text-[#15294B]">
            <span className="font-cairo font-bold text-[#C87D00]">نور: </span>
            {hintText}
          </p>
          {phase === 'questions' && currentQ && (
            <button
              type="button"
              onClick={() => setHintText(currentQ.hint)}
              className="flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#F59E0B] bg-[#FFF9ED] px-3 font-cairo text-xs font-bold text-[#B45309] hover:bg-[#FEF3C7]"
            >
              <HelpCircle className="h-4 w-4" />
              <span>تلميح</span>
            </button>
          )}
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
