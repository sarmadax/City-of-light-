import React, { useEffect, useMemo, useState } from 'react';
import { Droplets, HelpCircle, Sprout } from 'lucide-react';
import { NoorSvg } from '../components/Characters';
import { FeedbackDrawer } from '../components/FeedbackDrawer';
import { TopHud } from '../components/TopHud';
import { CITY_7_QUESTIONS, CITY_7_SPEECH_SORT } from '../data/newCitiesData';
import { DISTRICTS } from '../data/texts';
import { sound } from '../utils/audio';
import { shuffleArray } from '../utils/storage';
import type { DistrictGameProps } from './common';

export const District7Birr: React.FC<DistrictGameProps> = ({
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
  const meta = DISTRICTS[7];
  const [phase, setPhase] = useState<'tree' | 'questions'>('tree');

  const phrases = useMemo(() => shuffleArray(CITY_7_SPEECH_SORT), []);
  const [pIdx, setPIdx] = useState(0);
  const [bloomLevel, setBloomLevel] = useState(1); // 1..7

  const questions = useMemo(() => shuffleArray(CITY_7_QUESTIONS).slice(0, 4), []);
  const [qIdx, setQIdx] = useState(0);
  const [shuffledChoices, setShuffledChoices] = useState<string[]>([]);

  const [feedback, setFeedback] = useState<{
    visible: boolean;
    isCorrect: boolean;
    message: string;
  }>({ visible: false, isCorrect: true, message: '' });

  const [hintText, setHintText] = useState('كل عبارة لطيفة تروي شجرة البر وتزيد أزهارها!');
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [earnedGems, setEarnedGems] = useState(0);
  const [gemBurstKey, setGemBurstKey] = useState(0);
  const [pausedModal, setPausedModal] = useState(false);

  const currentPhrase = phrases[pIdx];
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
    setBloomLevel((b) => Math.min(7, b + 1));
    setFeedback({ visible: true, isCorrect: true, message: msg });
  };

  const registerWrong = (prompt: string, msg: string) => {
    sound.playWrong();
    setStreak(0);
    setTotalAttempts((t) => t + 1);
    onRecordMistake(7, prompt);
    const rem = onLoseHeart();
    setFeedback({ visible: true, isCorrect: false, message: msg });
    if (rem <= 0) {
      window.setTimeout(() => onOutOfHearts(), 450);
    }
  };

  const handleSortPhrase = (chooseWater: boolean) => {
    if (feedback.visible || !currentPhrase) return;
    if (chooseWater === currentPhrase.isKind) {
      registerRight(currentPhrase.feedback);
    } else {
      registerWrong(`فرز عبارة بر الوالدين: ${currentPhrase.phrase}`, currentPhrase.feedback);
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

    if (phase === 'tree') {
      if (pIdx + 1 < phrases.length) {
        setPIdx((i) => i + 1);
      } else {
        setPhase('questions');
        setHintText('اقرئي الموقف المنزلي واختاري التصرف الأبرّ بوالديكِ.');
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
          <div className="grid gap-6 md:grid-cols-[200px_1fr] md:items-start">
            {/* Live Blooming Tree of Filial Piety */}
            <div className="flex flex-col items-center rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-4">
              <p className="font-cairo text-sm font-bold text-[#059669]">شجرة البر</p>
              <svg viewBox="0 0 150 210" className="mt-2 h-48 w-36" aria-label="شجرة البر">
                <rect x="20" y="182" width="110" height="14" rx="6" fill="#A7F3D0" />
                <path d="M68 184 L68 112 L82 112 L82 184 Z" fill="#8D6E63" />
                <path d="M75 130 Q52 112 42 100" fill="none" stroke="#8D6E63" strokeWidth="6" strokeLinecap="round" />
                <path d="M75 124 Q98 106 110 96" fill="none" stroke="#8D6E63" strokeWidth="6" strokeLinecap="round" />
                <circle cx="75" cy="82" r={22 + bloomLevel * 3} fill="#34D399" opacity="0.9" />
                <circle cx="48" cy="96" r={14 + bloomLevel * 2} fill="#10B981" opacity="0.88" />
                <circle cx="104" cy="96" r={14 + bloomLevel * 2} fill="#10B981" opacity="0.88" />
                {/* Flowers appear as bloomLevel grows */}
                {[
                  { cx: 60, cy: 76, req: 2 },
                  { cx: 90, cy: 74, req: 3 },
                  { cx: 44, cy: 96, req: 4 },
                  { cx: 106, cy: 92, req: 5 },
                  { cx: 75, cy: 56, req: 6 },
                  { cx: 75, cy: 96, req: 7 },
                ].map((fl, i) =>
                  bloomLevel >= fl.req ? (
                    <circle key={i} cx={fl.cx} cy={fl.cy} r="6" fill="#FFC857" stroke="#E09600" strokeWidth="1.5" />
                  ) : null
                )}
              </svg>
              <p className="mt-1 font-cairo text-xs font-bold text-[#065F46]">
                الأزهار المتفتحة: {Math.max(0, bloomLevel - 1)}/6
              </p>
            </div>

            {/* Interactive Stages */}
            <div className="space-y-4">
              {phase === 'tree' && currentPhrase ? (
                <>
                  <div className="flex items-center justify-between">
                    <p className="flex items-center gap-2 font-cairo text-sm font-bold text-[#059669]">
                      <Sprout className="h-4 w-4" />
                      <span>المرحلة 1: سقي شجرة البر بالكلمة الطيبة ({pIdx + 1}/{phrases.length})</span>
                    </p>
                    <span className="font-cairo text-xs font-bold text-[#C87D00]">التتابع: {streak}</span>
                  </div>

                  <div className="rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-6 text-center">
                    <p className="text-xs font-bold text-[#4A6282]">عبارة قيلت في البيت:</p>
                    <h2 className="mt-2 font-cairo text-xl sm:text-2xl font-extrabold text-[#15294B]">
                      «{currentPhrase.phrase}»
                    </h2>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      disabled={feedback.visible}
                      onClick={() => handleSortPhrase(true)}
                      className="btn-game btn-secondary flex items-center justify-center gap-2 border-[#10B981]/50 bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5]"
                    >
                      <Droplets className="h-5 w-5 text-[#059669]" />
                      <span>تروي الشجرة (كلمة بر ولطف)</span>
                    </button>
                    <button
                      type="button"
                      disabled={feedback.visible}
                      onClick={() => handleSortPhrase(false)}
                      className="btn-game btn-secondary flex items-center justify-center gap-2 border-[#FDE68A] bg-[#FFF9ED] text-[#92400E] hover:bg-[#FEF3C7]"
                    >
                      <span>تُذبل الشجرة (نبتعد عنها)</span>
                    </button>
                  </div>
                </>
              ) : (
                currentQ && (
                  <>
                    <div className="flex items-center justify-between">
                      <p className="font-cairo text-sm font-bold text-[#059669]">
                        المرحلة 2: مواقف البر ({qIdx + 1}/{questions.length})
                      </p>
                      <span className="font-cairo text-xs font-bold text-[#C87D00]">التتابع: {streak}</span>
                    </div>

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
                  </>
                )
              )}

              <FeedbackDrawer
                visible={feedback.visible}
                isCorrect={feedback.isCorrect}
                message={feedback.message}
                onNext={handleNext}
              />
            </div>
          </div>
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
