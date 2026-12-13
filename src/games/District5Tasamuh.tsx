import React, { useEffect, useMemo, useState } from 'react';
import { HelpCircle, Wind } from 'lucide-react';
import { NoorSvg } from '../components/Characters';
import { FeedbackDrawer } from '../components/FeedbackDrawer';
import { TopHud } from '../components/TopHud';
import { DISTRICT_5_QUESTIONS } from '../data/questions';
import { DISTRICTS } from '../data/texts';
import { sound } from '../utils/audio';
import { shuffleArray } from '../utils/storage';
import type { DistrictGameProps } from './common';

const PROVOCATION_IDS = new Set(['d5_q4', 'd5_q12', 'd5_q1', 'd5_q3']);

export const District5Tasamuh: React.FC<DistrictGameProps> = ({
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
  const meta = DISTRICTS[5];
  const [phase, setPhase] = useState<'story' | 'bridge'>('story');
  const [perspective, setPerspective] = useState<'reem' | 'sara'>('reem');

  const questions = useMemo(() => shuffleArray(DISTRICT_5_QUESTIONS).slice(0, 6), []);
  const [qIndex, setQIndex] = useState(0);
  const [shuffledChoices, setShuffledChoices] = useState<string[]>([]);

  // Bridge planks built (0..6)
  const [planks, setPlanks] = useState(0);

  // "اهدئي" breathing mini-game on provocation
  const [calmStep, setCalmStep] = useState<0 | 1 | 2 | 3>(0); // 0 = inactive, 1 = isti'adha, 2 = breathe/posture, 3 = ready

  const [feedback, setFeedback] = useState<{
    visible: boolean;
    isCorrect: boolean;
    message: string;
  }>({ visible: false, isCorrect: true, message: '' });

  const [hintText, setHintText] = useState('اسمعي الطرفين أولًا لتكتشفي سوء الفهم بين ريم وسارة.');
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [earnedGems, setEarnedGems] = useState(0);
  const [gemBurstKey, setGemBurstKey] = useState(0);
  const [pausedModal, setPausedModal] = useState(false);

  const currentQ = questions[qIndex];

  useEffect(() => {
    if (!currentQ) return;
    setShuffledChoices(shuffleArray([currentQ.correct, currentQ.wrong]));
    if (phase === 'bridge' && PROVOCATION_IDS.has(currentQ.id)) {
      setCalmStep(1);
    } else {
      setCalmStep(0);
    }
  }, [qIndex, currentQ, phase]);

  const handleAnswer = (choice: string) => {
    if (feedback.visible || !currentQ || (calmStep === 1 || calmStep === 2)) return;

    if (choice === currentQ.correct) {
      sound.playCorrect();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setMaxStreak((m) => Math.max(m, nextStreak));
      setCorrectCount((c) => c + 1);
      setTotalAttempts((t) => t + 1);
      setEarnedGems((g) => g + 2);
      setGemBurstKey((k) => k + 1);
      onEarnGems(2);
      setPlanks((p) => Math.min(6, p + 1));
      setFeedback({ visible: true, isCorrect: true, message: currentQ.explanationCorrect });
    } else {
      sound.playWrong();
      setStreak(0);
      setTotalAttempts((t) => t + 1);
      setPlanks((p) => Math.max(0, p - 1));
      onRecordMistake(5, currentQ.situation);
      const rem = onLoseHeart();
      setFeedback({ visible: true, isCorrect: false, message: currentQ.explanationWrong });
      if (rem <= 0) {
        window.setTimeout(() => onOutOfHearts(), 450);
      }
    }
  };

  const handleNext = () => {
    setFeedback((f) => ({ ...f, visible: false }));
    if (hearts <= 0) return;
    if (qIndex + 1 < questions.length) {
      setQIndex((i) => i + 1);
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
          {/* Live SVG River & Bridge built plank by plank */}
          <div className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-3">
            <div className="flex items-center justify-between px-2 text-sm font-cairo font-bold">
              <span className="text-[#059669]">ضفة ريم</span>
              <span className="text-[#C87D00]">ألواح الجسر: {planks}/6</span>
              <span className="text-[#059669]">ضفة سارة</span>
            </div>
            <svg viewBox="0 0 420 96" className="mt-2 h-24 w-full" aria-label="جسر التسامح">
              {/* River */}
              <rect x="75" y="48" width="270" height="48" fill="#38BDF8" rx="4" />
              <path d="M95 72 Q145 64 195 72 T295 72" fill="none" stroke="#E0F2FE" strokeWidth="2.5" />
              {/* Two banks */}
              <path d="M0 36 L85 36 L98 96 L0 96 Z" fill="#34D399" />
              <path d="M420 36 L335 36 L322 96 L420 96 Z" fill="#34D399" />
              {/* Rope guide */}
              <line x1="82" y1="42" x2="338" y2="42" stroke="#D97706" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.65" />
              {/* 6 Planks */}
              {Array.from({ length: 6 }).map((_, idx) => {
                const built = idx < planks;
                const x = 90 + idx * 41;
                return (
                  <rect
                    key={idx}
                    x={x}
                    y="38"
                    width="36"
                    height="12"
                    rx="3"
                    fill={built ? '#F59E0B' : '#FFFFFF'}
                    stroke={built ? '#B45309' : '#94A3B8'}
                    strokeWidth="1.5"
                    opacity={built ? 1 : 0.65}
                  />
                );
              })}
            </svg>
          </div>

          {phase === 'story' ? (
            <div className="mt-5 space-y-4">
              <h1 className="font-cairo text-xl font-bold text-[#C87D00]">
                اكتشفي القصة من وجهتي نظر
              </h1>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPerspective('reem')}
                  className={`flex-1 rounded-xl py-2.5 font-cairo text-sm font-bold transition ${
                    perspective === 'reem'
                      ? 'bg-[#059669] text-white shadow-xs'
                      : 'border border-[#CBE6DF] bg-[#F1FAF7] text-[#15294B]'
                  }`}
                >
                  وجهة نظر ريم
                </button>
                <button
                  type="button"
                  onClick={() => setPerspective('sara')}
                  className={`flex-1 rounded-xl py-2.5 font-cairo text-sm font-bold transition ${
                    perspective === 'sara'
                      ? 'bg-[#059669] text-white shadow-xs'
                      : 'border border-[#CBE6DF] bg-[#F1FAF7] text-[#15294B]'
                  }`}
                >
                  وجهة نظر سارة
                </button>
              </div>

              <div className="rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-5 text-[18px] leading-relaxed text-[#15294B]">
                {perspective === 'reem'
                  ? 'ريم: «مرّت سارة بجانبي في الفسحة ولم تسلّم عليّ! ظننت أنها غاضبة أو تتجاهلني، فقررت ألا أكلمها.»'
                  : 'سارة: «كنت أحمل كتبًا ثقيلة للمعمل وأسرع قبل الحصة، ولم أنتبه لريم أصلًا! ثم تفاجأت أنها لم تعد تكلمني.»'}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setPhase('bridge');
                    setHintText('كل تصرف حكيم يضيف لوحًا للجسر!');
                  }}
                  className="btn-game btn-primary px-8 text-base"
                >
                  فهمت القصة — لنبنِ الجسر
                </button>
              </div>
            </div>
          ) : (
            currentQ && (
              <div className="mt-5 space-y-5">
                <div className="rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-5 text-center">
                  <p className="font-cairo text-sm font-bold text-[#059669]">
                    موقف ({qIndex + 1}/{questions.length})
                  </p>
                  <h2 className="mt-2 font-cairo text-2xl font-bold text-[#15294B]">
                    {currentQ.situation}
                  </h2>
                </div>

                {/* "اهدئي" breathing mini-game on provocation */}
                {(calmStep === 1 || calmStep === 2) ? (
                  <div className="animate-screen rounded-2xl border-2 border-[#10B981] bg-[#ECFDF5] p-5 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#059669] shadow-xs">
                      <Wind className="h-8 w-8" />
                    </div>
                    <h3 className="mt-3 font-cairo text-xl font-bold text-[#065F46]">
                      تمرين «اهدئي» قبل الرد
                    </h3>
                    {calmStep === 1 ? (
                      <>
                        <p className="mt-2 text-base text-[#15294B]">
                          الخطوة 1: استعيذي بالله من الشيطان الرجيم عند الغضب.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            sound.playClick();
                            setCalmStep(2);
                          }}
                          className="btn-game btn-primary mt-4 px-8 text-base"
                        >
                          أعوذ بالله من الشيطان الرجيم
                        </button>
                      </>
                    ) : (
                      <>
                        <p className="mt-2 text-base text-[#15294B]">
                          الخطوة 2: غيّري جلستكِ وخذِي نفسًا عميقًا بهدوء...
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            sound.playCorrect();
                            setCalmStep(3);
                          }}
                          className="btn-game btn-primary mt-4 px-8 text-base"
                        >
                          تنفستُ وهدأتُ — أختار ردي
                        </button>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {shuffledChoices.map((choice) => (
                      <button
                        key={choice}
                        type="button"
                        disabled={feedback.visible}
                        onClick={() => handleAnswer(choice)}
                        className="btn-game btn-secondary min-h-[64px] px-5 py-3 text-base sm:text-lg"
                      >
                        {choice}
                      </button>
                    ))}
                  </div>
                )}

                <FeedbackDrawer
                  visible={feedback.visible}
                  isCorrect={feedback.isCorrect}
                  message={feedback.message}
                  onNext={handleNext}
                />
              </div>
            )
          )}
        </div>

        {/* Noor corner */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#CBE6DF] bg-white p-3 shadow-sm">
          <NoorSvg mood="encourage" className="h-16 w-14 shrink-0" />
          <p className="flex-1 text-sm sm:text-base text-[#15294B]">
            <span className="font-cairo font-bold text-[#C87D00]">نور: </span>
            {phase === 'bridge' && currentQ ? hintText : hintText}
          </p>
          {phase === 'bridge' && currentQ && (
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
