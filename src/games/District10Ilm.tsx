import React, { useEffect, useMemo, useState } from 'react';
import { BookOpenCheck, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { NoorSvg } from '../components/Characters';
import { FeedbackDrawer } from '../components/FeedbackDrawer';
import { TopHud } from '../components/TopHud';
import { CITY_10_QUESTIONS, CITY_10_SOURCE_CHECKS } from '../data/newCitiesData';
import { DISTRICTS } from '../data/texts';
import { sound } from '../utils/audio';
import { shuffleArray } from '../utils/storage';
import type { DistrictGameProps } from './common';

export const District10Ilm: React.FC<DistrictGameProps> = ({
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
  const meta = DISTRICTS[10];
  const [phase, setPhase] = useState<'sources' | 'questions'>('sources');

  const sources = useMemo(() => shuffleArray(CITY_10_SOURCE_CHECKS), []);
  const [sIdx, setSIdx] = useState(0);

  const questions = useMemo(() => shuffleArray(CITY_10_QUESTIONS), []);
  const [qIdx, setQIdx] = useState(0);
  const [shuffledChoices, setShuffledChoices] = useState<string[]>([]);

  const [feedback, setFeedback] = useState<{
    visible: boolean;
    isCorrect: boolean;
    message: string;
  }>({ visible: false, isCorrect: true, message: '' });

  const [hintText, setHintText] = useState('تحققي من مصدر كل معلومة قبل وضعها في بحثك المدرسي!');
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [earnedGems, setEarnedGems] = useState(0);
  const [gemBurstKey, setGemBurstKey] = useState(0);
  const [pausedModal, setPausedModal] = useState(false);

  const currentSource = sources[sIdx];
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
    setFeedback({ visible: true, isCorrect: true, message: msg });
  };

  const registerWrong = (prompt: string, msg: string) => {
    sound.playWrong();
    setStreak(0);
    setTotalAttempts((t) => t + 1);
    onRecordMistake(10, prompt);
    const rem = onLoseHeart();
    setFeedback({ visible: true, isCorrect: false, message: msg });
    if (rem <= 0) {
      window.setTimeout(() => onOutOfHearts(), 450);
    }
  };

  const handleSourceDecision = (trustIt: boolean) => {
    if (feedback.visible || !currentSource) return;
    if (trustIt === currentSource.isReliable) {
      registerRight(currentSource.explanation);
    } else {
      registerWrong(`توثيق المعلومة: ${currentSource.claim}`, currentSource.explanation);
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

    if (phase === 'sources') {
      if (sIdx + 1 < sources.length) {
        setSIdx((i) => i + 1);
      } else {
        setPhase('questions');
        setHintText('والآن: كيف نتعامل بتواضع وأدب في طلب العلم؟');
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
          <div className="flex items-center justify-between border-b border-[#CBE6DF] pb-3">
            <div className="flex items-center gap-2">
              <BookOpenCheck className="h-5 w-5 text-[#4F46E5]" />
              <h1 className="font-cairo text-xl font-bold text-[#4F46E5]">
                {phase === 'sources'
                  ? `المرحلة 1: فرز المراجع العلمية (${sIdx + 1}/${sources.length})`
                  : `المرحلة 2: آداب طالبات العلم (${qIdx + 1}/${questions.length})`}
              </h1>
            </div>
            <span className="font-cairo text-sm font-bold text-[#C87D00]">التتابع: {streak}</span>
          </div>

          {phase === 'sources' && currentSource ? (
            <div className="mt-5 space-y-5">
              <div className="rounded-2xl border border-[#C7D2FE] bg-[#EEF2FF] p-5 text-center">
                <p className="font-cairo text-xs font-bold text-[#4338CA]">
                  المصدر: {currentSource.sourceLabel}
                </p>
                <h2 className="mt-2 font-cairo text-xl font-extrabold text-[#15294B]">
                  {currentSource.claim}
                </h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={feedback.visible}
                  onClick={() => handleSourceDecision(true)}
                  className="btn-game flex items-center justify-center gap-2 border-2 border-[#10B981] bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5]"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#059669]" />
                  <span>مرجع موثوق — أعتمد المعلومة</span>
                </button>
                <button
                  type="button"
                  disabled={feedback.visible}
                  onClick={() => handleSourceDecision(false)}
                  className="btn-game flex items-center justify-center gap-2 border-2 border-[#FDA4AF] bg-[#FFF1F2] text-[#9F1239] hover:bg-[#FFE4E6]"
                >
                  <XCircle className="h-5 w-5 text-[#E11D48]" />
                  <span>غير موثوق — أستبعده</span>
                </button>
              </div>
            </div>
          ) : (
            currentQ && (
              <div className="mt-5 space-y-5">
                <div className="rounded-2xl border border-[#C7D2FE] bg-[#EEF2FF] p-5 text-center">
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
