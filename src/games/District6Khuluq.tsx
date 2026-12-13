import React, { useEffect, useMemo, useState } from 'react';
import { Clock, Crown, Gem, HelpCircle } from 'lucide-react';
import { NoorSvg, ShadowSvg } from '../components/Characters';
import { FeedbackDrawer } from '../components/FeedbackDrawer';
import { TopHud } from '../components/TopHud';
import {
  DISTRICT_6_HADITH_ORDER,
  DISTRICT_6_RAPID_QUESTIONS,
} from '../data/questions';
import { DISTRICTS } from '../data/texts';
import { sound } from '../utils/audio';
import { shuffleArray } from '../utils/storage';
import type { DistrictGameProps } from './common';

interface MemoryCard {
  uid: string;
  pairId: number;
  kind: 'virtue' | 'evidence';
  text: string;
}

export const District6Khuluq: React.FC<DistrictGameProps> = ({
  hearts,
  gems,
  muted,
  onToggleMute,
  onBackToMap,
  onLoseHeart,
  onEarnGems,
  onSpendGems,
  onRecordMistake,
  onOutOfHearts,
  onWin,
}) => {
  const meta = DISTRICTS[6];
  const [round, setRound] = useState<1 | 2 | 3>(1);

  // Shadow strength shrinks from 1.0 down to 0.25
  const [shadowStrength, setShadowStrength] = useState(1.0);
  const [beamFlash, setBeamFlash] = useState(false);

  // Round 1: Memory Match (6 virtues with their verses/hadiths)
  const memoryCards = useMemo<MemoryCard[]>(() => {
    const pairs = [
      { pairId: 1, virtue: 'الأمانة', evidence: DISTRICTS[1].verses[0].text },
      { pairId: 2, virtue: 'الصدق', evidence: DISTRICTS[2].verses[0].text },
      { pairId: 3, virtue: 'الكلام الطيب', evidence: DISTRICTS[3].verses[0].text },
      { pairId: 4, virtue: 'الاحترام', evidence: DISTRICTS[4].verses[0].text },
      { pairId: 5, virtue: 'التسامح', evidence: DISTRICTS[5].verses[0].text },
      { pairId: 6, virtue: 'حسن الخلق', evidence: DISTRICTS[6].verses[0].text },
    ];
    const flat: MemoryCard[] = pairs.flatMap((p) => [
      { uid: `v_${p.pairId}`, pairId: p.pairId, kind: 'virtue', text: p.virtue },
      { uid: `e_${p.pairId}`, pairId: p.pairId, kind: 'evidence', text: p.evidence },
    ]);
    return shuffleArray(flat);
  }, []);

  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
  const [memoryLocked, setMemoryLocked] = useState(false);

  // Round 2: Hadith word ordering (3 randomized puzzles from the 5)
  const orderPuzzles = useMemo(() => shuffleArray(DISTRICT_6_HADITH_ORDER).slice(0, 3), []);
  const [orderIdx, setOrderIdx] = useState(0);
  const [availableWords, setAvailableWords] = useState<{ id: number; word: string }[]>([]);
  const [chosenWords, setChosenWords] = useState<{ id: number; word: string }[]>([]);

  // Round 3: Rapid virtue questions (6 from the 10)
  const rapidQuestions = useMemo(() => shuffleArray(DISTRICT_6_RAPID_QUESTIONS).slice(0, 6), []);
  const [rIdx, setRIdx] = useState(0);
  const [rapidOptions, setRapidOptions] = useState<string[]>([]);
  const [timerSeconds, setTimerSeconds] = useState(90);
  const [timerPaused, setTimerPaused] = useState(false);

  const [feedback, setFeedback] = useState<{
    visible: boolean;
    isCorrect: boolean;
    message: string;
  }>({ visible: false, isCorrect: true, message: '' });

  const [hintMessage, setHintMessage] = useState('يمكنك استخدام جواهرك لشراء تلميح أو وقت إضافي!');
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [earnedGems, setEarnedGems] = useState(0);
  const [gemBurstKey, setGemBurstKey] = useState(0);
  const [pausedModal, setPausedModal] = useState(false);

  const fireBeam = (gemsAmount = 2) => {
    sound.playCorrect();
    const nextStreak = streak + 1;
    setStreak(nextStreak);
    setMaxStreak((m) => Math.max(m, nextStreak));
    setCorrectCount((c) => c + 1);
    setTotalAttempts((t) => t + 1);
    setEarnedGems((g) => g + gemsAmount);
    setGemBurstKey((k) => k + 1);
    onEarnGems(gemsAmount);
    setShadowStrength((s) => Math.max(0.25, s - 0.08));
    setBeamFlash(true);
    window.setTimeout(() => setBeamFlash(false), 350);
  };

  // Initialize Round 2 words
  useEffect(() => {
    if (round !== 2) return;
    const puzzle = orderPuzzles[orderIdx];
    if (!puzzle) return;
    const tagged = puzzle.words.map((word, idx) => ({ id: idx, word }));
    setAvailableWords(shuffleArray(tagged));
    setChosenWords([]);
  }, [round, orderIdx, orderPuzzles]);

  // Initialize Round 3 options
  useEffect(() => {
    if (round !== 3) return;
    const q = rapidQuestions[rIdx];
    if (!q) return;
    setRapidOptions(shuffleArray([q.answer, ...q.distractors]));
  }, [round, rIdx, rapidQuestions]);

  // Round 3 timer
  useEffect(() => {
    if (round !== 3 || timerPaused || pausedModal || feedback.visible) return;
    const id = window.setInterval(() => {
      setTimerSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [round, timerPaused, pausedModal, feedback.visible]);

  // Round 1 Card Click
  const handleCardFlip = (card: MemoryCard) => {
    if (memoryLocked || matchedPairs.includes(card.pairId) || flippedUids.includes(card.uid)) return;
    sound.playClick();
    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMemoryLocked(true);
      const first = memoryCards.find((c) => c.uid === nextFlipped[0]);
      const second = memoryCards.find((c) => c.uid === nextFlipped[1]);
      if (first && second && first.pairId === second.pairId) {
        const nextMatched = [...matchedPairs, first.pairId];
        setMatchedPairs(nextMatched);
        setFlippedUids([]);
        setMemoryLocked(false);
        fireBeam(2);
        if (nextMatched.length === 6) {
          setFeedback({
            visible: true,
            isCorrect: true,
            message: 'طابقتِ الأخلاق الستة بأدلتها! انطلقي للجولة الثانية: ترتيب كلمات الحديث.',
          });
        }
      } else {
        window.setTimeout(() => {
          setFlippedUids([]);
          setMemoryLocked(false);
        }, 700);
      }
    }
  };

  // Round 2 Word Click
  const handlePickWord = (w: { id: number; word: string }) => {
    if (feedback.visible) return;
    sound.playClick();
    setAvailableWords((prev) => prev.filter((x) => x.id !== w.id));
    setChosenWords((prev) => [...prev, w]);
  };

  const handleReturnWord = (w: { id: number; word: string }) => {
    if (feedback.visible) return;
    sound.playClick();
    setChosenWords((prev) => prev.filter((x) => x.id !== w.id));
    setAvailableWords((prev) => [...prev, w]);
  };

  const handleCheckHadithOrder = () => {
    const puzzle = orderPuzzles[orderIdx];
    if (!puzzle) return;
    const attempt = chosenWords.map((w) => w.word).join(' ');
    const target = puzzle.words.join(' ');
    if (attempt === target) {
      fireBeam(3);
      setFeedback({
        visible: true,
        isCorrect: true,
        message: `أحسنتِ! «${target}» (${puzzle.takhrij}).`,
      });
    } else {
      sound.playWrong();
      setStreak(0);
      setTotalAttempts((t) => t + 1);
      onRecordMistake(6, `ترتيب حديث: ${target}`);
      const rem = onLoseHeart();
      setFeedback({
        visible: true,
        isCorrect: false,
        message: 'الترتيب يحتاج مراجعة بسيطة. اضغطي على الكلمات لإعادة ترتيب الحديث الصحيح.',
      });
      if (rem <= 0) {
        window.setTimeout(() => onOutOfHearts(), 450);
      }
    }
  };

  // Round 3 Rapid Question Answer
  const handleRapidAnswer = (choice: string) => {
    if (feedback.visible) return;
    const q = rapidQuestions[rIdx];
    if (!q) return;
    if (choice === q.answer) {
      fireBeam(3);
      setFeedback({
        visible: true,
        isCorrect: true,
        message: `إجابة سريعة وصائبة! الخُلق هو: ${q.answer}.`,
      });
    } else {
      sound.playWrong();
      setStreak(0);
      setTotalAttempts((t) => t + 1);
      onRecordMistake(6, q.question);
      const rem = onLoseHeart();
      setFeedback({
        visible: true,
        isCorrect: false,
        message: `الإجابة الدقيقة هي: ${q.answer}. لا بأس، تابعي الشعاع!`,
      });
      if (rem <= 0) {
        window.setTimeout(() => onOutOfHearts(), 450);
      }
    }
  };

  const handleBuyHint = () => {
    if (!onSpendGems(2)) {
      setHintMessage('تحتاجين إلى جوهرتين لشراء تلميح.');
      return;
    }
    sound.playClick();
    if (round === 1) {
      const remainingPair = [1, 2, 3, 4, 5, 6].find((p) => !matchedPairs.includes(p));
      if (remainingPair) {
        setHintMessage(`تلميح: ابحثي عن دليل «${DISTRICTS[remainingPair as 1].virtueTitle}».`);
      }
    } else if (round === 2) {
      const puzzle = orderPuzzles[orderIdx];
      setHintMessage(`تلميح: يبدأ الحديث بكلمة «${puzzle.words[0]}» ثم «${puzzle.words[1]}».`);
    } else {
      const q = rapidQuestions[rIdx];
      setHintMessage(`تلميح: أول حرف من الخُلق هو «${q.answer[0]}».`);
    }
  };

  const handleBuyTime = () => {
    if (round !== 3) return;
    if (!onSpendGems(2)) {
      setHintMessage('تحتاجين إلى جوهرتين لإضافة +15 ثانية.');
      return;
    }
    sound.playClick();
    setTimerSeconds((s) => s + 15);
    setHintMessage('أُضيفت +15 ثانية إلى المؤقت!');
  };

  const handleNext = () => {
    setFeedback((f) => ({ ...f, visible: false }));
    if (hearts <= 0) return;

    if (round === 1 && matchedPairs.length === 6) {
      setRound(2);
    } else if (round === 2 && feedback.isCorrect) {
      if (orderIdx + 1 < orderPuzzles.length) {
        setOrderIdx((i) => i + 1);
      } else {
        setRound(3);
      }
    } else if (round === 3) {
      if (rIdx + 1 < rapidQuestions.length) {
        setRIdx((i) => i + 1);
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
        timerSeconds={round === 3 ? timerSeconds : null}
        timerPaused={timerPaused}
        onToggleTimer={() => setTimerPaused((p) => !p)}
        onPause={() => setPausedModal(true)}
        onBack={onBackToMap}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto mt-4 w-full max-w-4xl flex-1 px-3 sm:px-6">
        <div className="card-surface p-4 sm:p-6">
          {/* Top Battle Stage: Shadow shrinking + Gem Powerups */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#FDE68A] bg-[#FFF9ED] p-4">
            <div className="flex items-center gap-3">
              <div className="relative flex h-20 w-20 items-center justify-center">
                <ShadowSvg strength={shadowStrength} className="h-20 w-20" />
                {beamFlash && (
                  <span className="pointer-events-none absolute inset-0 rounded-full bg-[#FFC857]/50 animate-ping" />
                )}
              </div>
              <div>
                <p className="font-cairo text-sm font-bold text-[#C87D00]">
                  المواجهة الأخيرة — الجولة {round} من 3
                </p>
                <p className="text-sm font-medium text-[#15294B]">
                  {round === 1
                    ? 'ذاكرة مطابقة الأخلاق بأدلتها'
                    : round === 2
                    ? 'ترتيب كلمات الحديث النبوي'
                    : 'أسئلة سريعة من الأحياء الستة'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleBuyHint}
                className="flex h-10 items-center gap-1.5 rounded-full border border-[#F59E0B] bg-white px-3.5 font-cairo text-xs font-bold text-[#B45309] shadow-xs hover:bg-[#FEF3C7]"
              >
                <HelpCircle className="h-4 w-4" />
                <span>تلميح (2</span>
                <Gem className="h-3.5 w-3.5 text-[#169C8D]" />
                <span>)</span>
              </button>

              {round === 3 && (
                <button
                  type="button"
                  onClick={handleBuyTime}
                  className="flex h-10 items-center gap-1.5 rounded-full border border-[#169C8D] bg-white px-3.5 font-cairo text-xs font-bold text-[#0F766E] shadow-xs hover:bg-[#EAF8F5]"
                >
                  <Clock className="h-4 w-4" />
                  <span>+15ث (2</span>
                  <Gem className="h-3.5 w-3.5" />
                  <span>)</span>
                </button>
              )}
            </div>
          </div>

          {/* Round 1: Memory Match */}
          {round === 1 && (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
              {memoryCards.map((card) => {
                const isMatched = matchedPairs.includes(card.pairId);
                const isFlipped = isMatched || flippedUids.includes(card.uid);
                return (
                  <button
                    key={card.uid}
                    type="button"
                    disabled={isMatched || memoryLocked}
                    onClick={() => handleCardFlip(card)}
                    className={`min-h-[100px] rounded-2xl border-2 p-3 text-center transition ${
                      isMatched
                        ? 'border-[#10B981] bg-[#ECFDF5] text-[#065F46]'
                        : isFlipped
                        ? 'border-[#F59E0B] bg-[#FFF9ED] text-[#15294B]'
                        : 'border-[#CBE6DF] bg-[#F1FAF7] text-[#C87D00] hover:border-[#169C8D]'
                    }`}
                  >
                    {isFlipped ? (
                      <span
                        className={
                          card.kind === 'virtue'
                            ? 'font-cairo text-sm sm:text-base font-extrabold text-[#B45309]'
                            : 'font-quran-sm text-[#15294B]'
                        }
                      >
                        {card.text}
                      </span>
                    ) : (
                      <Crown className="mx-auto h-6 w-6 opacity-70" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Round 2: Hadith Word Ordering */}
          {round === 2 && orderPuzzles[orderIdx] && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-4 text-center">
                <p className="font-cairo text-sm font-bold text-[#0F766E]">
                  رتّبي كلمات الحديث ({orderIdx + 1}/{orderPuzzles.length})
                </p>
                <div className="mt-4 flex min-h-[68px] flex-wrap items-center justify-center gap-2 rounded-xl border border-dashed border-[#F59E0B] bg-white p-3">
                  {chosenWords.length === 0 ? (
                    <span className="text-sm text-[#4A6282]">اضغطي على الكلمات بالأسفل لترتيبها هنا</span>
                  ) : (
                    chosenWords.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => handleReturnWord(w)}
                        className="rounded-xl bg-[#FFC857] px-4 py-2 font-cairo text-base font-bold text-[#15294B] shadow-xs"
                      >
                        {w.word}
                      </button>
                    ))
                  )}
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-2.5">
                {availableWords.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => handlePickWord(w)}
                    className="btn-game btn-secondary px-5 text-base"
                  >
                    {w.word}
                  </button>
                ))}
              </div>

              <div className="flex justify-center">
                <button
                  type="button"
                  disabled={availableWords.length > 0 || feedback.visible}
                  onClick={handleCheckHadithOrder}
                  className="btn-game btn-primary px-10 text-lg"
                >
                  تحققي من الحديث
                </button>
              </div>
            </div>
          )}

          {/* Round 3: Rapid Questions */}
          {round === 3 && rapidQuestions[rIdx] && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-[#FDE68A] bg-[#FFF9ED] p-5 text-center">
                <p className="font-cairo text-sm font-bold text-[#0F766E]">
                  المواجهة السريعة ({rIdx + 1}/{rapidQuestions.length})
                </p>
                <h2 className="mt-2 font-cairo text-2xl font-extrabold text-[#15294B]">
                  {rapidQuestions[rIdx].question}
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {rapidOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={feedback.visible}
                    onClick={() => handleRapidAnswer(opt)}
                    className="btn-game btn-secondary min-h-[60px] px-4 py-2 text-base sm:text-lg"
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

        {/* Noor corner */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#CBE6DF] bg-white p-3 shadow-sm">
          <NoorSvg mood="encourage" className="h-16 w-14 shrink-0" />
          <p className="text-sm sm:text-base text-[#15294B]">
            <span className="font-cairo font-bold text-[#C87D00]">نور: </span>
            {hintMessage}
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
