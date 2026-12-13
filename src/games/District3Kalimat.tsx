import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Heart, PauseCircle } from 'lucide-react';
import { NoorSvg } from '../components/Characters';
import { TopHud } from '../components/TopHud';
import { DISTRICT_3_KIND_WORDS, DISTRICT_3_PHRASES } from '../data/questions';
import { DISTRICTS } from '../data/texts';
import type { PhraseTransformItem } from '../types/game';
import { sound } from '../utils/audio';
import { shuffleArray } from '../utils/storage';
import type { DistrictGameProps } from './common';

interface FallingBubble {
  uid: string;
  kind: 'good' | 'hurtful';
  text: string;
  phraseItem?: PhraseTransformItem;
  lane: number; // 0, 1, 2
  y: number; // 0..100%
}

const TARGET_PURIFIED = 8;

export const District3Kalimat: React.FC<DistrictGameProps> = ({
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
  const meta = DISTRICTS[3];
  const phrasePool = useMemo(() => shuffleArray(DISTRICT_3_PHRASES), []);
  const kindPool = useMemo(() => shuffleArray(DISTRICT_3_KIND_WORDS), []);

  const [bubbles, setBubbles] = useState<FallingBubble[]>([]);
  const [activeTransform, setActiveTransform] = useState<{
    bubble: FallingBubble;
    options: string[];
  } | null>(null);

  const [purifiedCount, setPurifiedCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [earnedGems, setEarnedGems] = useState(0);
  const [gemBurstKey, setGemBurstKey] = useState(0);

  // "الصمت الحكيم" power-up freezes time & falling speed for 5 seconds
  const [silentPowerLeft, setSilentPowerLeft] = useState(2);
  const [freezeSeconds, setFreezeSeconds] = useState(0);

  const [statusBanner, setStatusBanner] = useState<{
    text: string;
    tone: 'good' | 'warn' | 'neutral';
  }>({
    text: 'التقطي الفقاعات الخضراء الطيبة، واضغطي على البنفسجية لتحويلها لبديل مهذب!',
    tone: 'neutral',
  });

  const [pausedModal, setPausedModal] = useState(false);
  const spawnIndexRef = useRef(0);
  const bubblesRef = useRef<FallingBubble[]>([]);

  useEffect(() => {
    bubblesRef.current = bubbles;
  }, [bubbles]);

  // Spawn bubbles periodically
  useEffect(() => {
    if (pausedModal || activeTransform || freezeSeconds > 0 || purifiedCount >= TARGET_PURIFIED) return;

    const spawn = () => {
      const idx = spawnIndexRef.current++;
      const isHurtful = idx % 2 === 0;
      const lane = idx % 3;
      const newBubble: FallingBubble = isHurtful
        ? {
            uid: `b_${idx}_${Date.now()}`,
            kind: 'hurtful',
            text: phrasePool[idx % phrasePool.length].hurtful,
            phraseItem: phrasePool[idx % phrasePool.length],
            lane,
            y: 4,
          }
        : {
            uid: `b_${idx}_${Date.now()}`,
            kind: 'good',
            text: kindPool[idx % kindPool.length],
            lane,
            y: 4,
          };

      const updated = [...bubblesRef.current.slice(-4), newBubble];
      bubblesRef.current = updated;
      setBubbles(updated);
    };

    if (bubblesRef.current.length === 0) {
      spawn();
    }
    const intervalMs = Math.max(1500, 2600 - purifiedCount * 110);
    const id = window.setInterval(spawn, intervalMs);
    return () => window.clearInterval(id);
  }, [pausedModal, activeTransform, freezeSeconds, purifiedCount, phrasePool, kindPool]);

  // Animate bubbles falling cleanly using bubblesRef
  useEffect(() => {
    if (pausedModal || activeTransform || freezeSeconds > 0 || purifiedCount >= TARGET_PURIFIED) return;

    const speedStep = 1.35 + purifiedCount * 0.14;
    const id = window.setInterval(() => {
      const next: FallingBubble[] = [];
      const landedGood: FallingBubble[] = [];
      const landedHurtful: FallingBubble[] = [];

      for (const b of bubblesRef.current) {
        const ny = b.y + speedStep;
        if (ny >= 86) {
          if (b.kind === 'good') landedGood.push(b);
          else landedHurtful.push(b);
        } else {
          next.push({ ...b, y: ny });
        }
      }

      bubblesRef.current = next;
      setBubbles(next);

      for (const g of landedGood) {
        sound.playCorrect();
        setCorrectCount((c) => c + 1);
        setTotalAttempts((t) => t + 1);
        setPurifiedCount((p) => p + 1);
        setEarnedGems((gm) => gm + 1);
        onEarnGems(1);
        setStatusBanner({ text: `دخلت السلة كلمة طيبة: «${g.text}»`, tone: 'good' });
      }

      for (const h of landedHurtful) {
        sound.playWrong();
        setStreak(0);
        setTotalAttempts((t) => t + 1);
        onRecordMistake(3, `تسرب عبارة: ${h.text}`);
        const rem = onLoseHeart();
        setStatusBanner({
          text: `مرّت عبارة «${h.text}» دون تنقية! اضغطي على الجارحة لتحوليها.`,
          tone: 'warn',
        });
        if (rem <= 0) {
          window.setTimeout(() => onOutOfHearts(), 350);
        }
      }
    }, 90);

    return () => window.clearInterval(id);
  }, [
    pausedModal,
    activeTransform,
    freezeSeconds,
    purifiedCount,
    onEarnGems,
    onLoseHeart,
    onOutOfHearts,
    onRecordMistake,
  ]);

  // Freeze countdown for "الصمت الحكيم"
  useEffect(() => {
    if (freezeSeconds <= 0 || pausedModal) return;
    const id = window.setInterval(() => {
      setFreezeSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [freezeSeconds, pausedModal]);

  // Check win
  useEffect(() => {
    if (purifiedCount >= TARGET_PURIFIED) {
      const id = window.setTimeout(() => {
        onWin({
          gemsEarned: earnedGems,
          correctCount,
          totalCount: Math.max(1, totalAttempts),
          maxStreak,
        });
      }, 600);
      return () => window.clearTimeout(id);
    }
  }, [purifiedCount, earnedGems, correctCount, totalAttempts, maxStreak, onWin]);

  const handleTapBubble = (bubble: FallingBubble) => {
    if (pausedModal || activeTransform) return;
    if (bubble.kind === 'good') {
      sound.playCorrect();
      const nextStreak = streak + 1;
      const mult = nextStreak >= 3 ? 2 : 1;
      setStreak(nextStreak);
      setMaxStreak((m) => Math.max(m, nextStreak));
      setCorrectCount((c) => c + 1);
      setTotalAttempts((t) => t + 1);
      setPurifiedCount((p) => p + 1);
      setEarnedGems((g) => g + mult);
      setGemBurstKey((k) => k + 1);
      onEarnGems(mult);
      setBubbles((prev) => prev.filter((b) => b.uid !== bubble.uid));
      setStatusBanner({
        text: `التقطتِ «${bubble.text}»! ${mult === 2 ? 'مضاعفة التتابع ×2!' : ''}`,
        tone: 'good',
      });
    } else if (bubble.phraseItem) {
      sound.playClick();
      const item = bubble.phraseItem;
      const options = shuffleArray([item.polite, item.distractor1, item.distractor2]);
      setActiveTransform({ bubble, options });
    }
  };

  const handleChoosePolite = (chosen: string) => {
    if (!activeTransform || !activeTransform.bubble.phraseItem) return;
    const item = activeTransform.bubble.phraseItem;
    setBubbles((prev) => prev.filter((b) => b.uid !== activeTransform.bubble.uid));
    setActiveTransform(null);

    if (chosen === item.polite) {
      sound.playCorrect();
      const nextStreak = streak + 1;
      const mult = nextStreak >= 3 ? 2 : 1;
      setStreak(nextStreak);
      setMaxStreak((m) => Math.max(m, nextStreak));
      setCorrectCount((c) => c + 1);
      setTotalAttempts((t) => t + 1);
      setPurifiedCount((p) => p + 1);
      setEarnedGems((g) => g + 2 * mult);
      setGemBurstKey((k) => k + 1);
      onEarnGems(2 * mult);
      setStatusBanner({
        text: `نُقّيت إلى: «${item.polite}»! ${item.explanation}`,
        tone: 'good',
      });
    } else {
      sound.playWrong();
      setStreak(0);
      setTotalAttempts((t) => t + 1);
      onRecordMistake(3, `تحويل عبارة: ${item.hurtful}`);
      const rem = onLoseHeart();
      setStatusBanner({
        text: `الألطف استبدالها بـ «${item.polite}». ${item.explanation}`,
        tone: 'warn',
      });
      if (rem <= 0) {
        window.setTimeout(() => onOutOfHearts(), 400);
      }
    }
  };

  const activateSilentPower = () => {
    if (silentPowerLeft <= 0 || freezeSeconds > 0) return;
    sound.playClick();
    setSilentPowerLeft((n) => n - 1);
    setFreezeSeconds(5);
    setStatusBanner({
      text: 'فُعّل «الصمت الحكيم»! توقف الزمن 5 ثوانٍ لتنقية الكلمات بهدوء.',
      tone: 'good',
    });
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
          {/* Factory Header & Power-up */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CBE6DF] pb-3">
            <div>
              <h1 className="font-cairo text-xl font-bold text-[#C87D00]">
                تنقية الكلمات ({purifiedCount}/{TARGET_PURIFIED})
              </h1>
              <p className="text-xs font-bold text-[#0F766E]">
                التتابع: {streak} {streak >= 3 ? '· مضاعفة النقاط ×2 مفعّلة!' : ''}
              </p>
            </div>

            <button
              type="button"
              disabled={silentPowerLeft <= 0 || freezeSeconds > 0}
              onClick={activateSilentPower}
              className="btn-game btn-secondary flex items-center gap-2 px-4 text-sm"
            >
              <PauseCircle className="h-4 w-4 text-[#C87D00]" />
              <span>
                {freezeSeconds > 0
                  ? `الصمت الحكيم (${freezeSeconds}ث)`
                  : `الصمت الحكيم (${silentPowerLeft})`}
              </span>
            </button>
          </div>

          {/* Status Feedback Bar */}
          <div
            className={`mt-3 rounded-xl border px-4 py-2.5 text-sm sm:text-base font-medium ${
              statusBanner.tone === 'good'
                ? 'border-[#10B981] bg-[#ECFDF5] text-[#065F46]'
                : statusBanner.tone === 'warn'
                ? 'border-[#F43F5E] bg-[#FFF1F2] text-[#881337]'
                : 'border-[#CBE6DF] bg-[#F1FAF7] text-[#15294B]'
            }`}
          >
            {statusBanner.text}
          </div>

          {/* Playfield with Pipes & Falling Bubbles & Basket */}
          <div className="relative mt-4 h-[350px] overflow-hidden rounded-2xl border border-[#CBE6DF] bg-gradient-to-b from-[#EAF8F5] via-[#F7FCFA] to-[#FFF9ED] sm:h-[380px]">
            {/* Top Pipes */}
            <div className="grid grid-cols-3 gap-2 px-4 pt-0">
              {[0, 1, 2].map((lane) => (
                <div key={lane} className="mx-auto h-5 w-14 rounded-b-xl bg-[#DDD6FE] border-x border-b border-[#8B5CF6]" />
              ))}
            </div>

            {/* Falling Bubbles */}
            {bubbles.map((b) => {
              const lanePercent = b.lane === 0 ? 19 : b.lane === 1 ? 50 : 81;
              return (
                <button
                  key={b.uid}
                  type="button"
                  onClick={() => handleTapBubble(b)}
                  style={{
                    top: `${b.y}%`,
                    left: `${lanePercent}%`,
                    transform: 'translate(-50%, 0)',
                  }}
                  className={`absolute z-10 min-h-[44px] max-w-[31%] sm:max-w-[165px] rounded-full border-2 px-2.5 sm:px-4 py-2 font-cairo text-xs sm:text-sm font-bold leading-snug shadow-md transition-transform active:scale-95 ${
                    b.kind === 'good'
                      ? 'border-[#10B981] bg-[#ECFDF5] text-[#065F46]'
                      : 'border-[#8B5CF6] bg-[#F5F3FF] text-[#4C1D95]'
                  }`}
                >
                  {b.text}
                </button>
              );
            })}

            {/* Bottom Conveyor & Kind Basket */}
            <div className="absolute inset-x-0 bottom-0 flex h-14 items-center justify-center border-t border-[#CBE6DF] bg-white/95">
              <div className="flex items-center gap-2 font-cairo text-sm font-bold text-[#059669]">
                <Heart className="h-4 w-4 text-[#E09600]" />
                <span>سلة الكلمات الطيبة</span>
              </div>
            </div>
          </div>
        </div>

        {/* Noor corner */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#CBE6DF] bg-white p-3 shadow-sm">
          <NoorSvg mood="encourage" className="h-16 w-14 shrink-0" />
          <p className="text-sm sm:text-base text-[#15294B]">
            <span className="font-cairo font-bold text-[#C87D00]">نور: </span>
            الكلمة الطيبة صدقة! حوّلي كل عبارة جارحة قبل أن تصل إلى السير.
          </p>
        </div>
      </main>

      {/* Transform modal when tapping a hurtful bubble */}
      {activeTransform && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#15294B]/50 backdrop-blur-xs p-4">
          <div className="animate-screen card-surface w-full max-w-md p-6">
            <p className="font-cairo text-sm font-bold text-[#7C3AED]">تنقية العبارة</p>
            <h2 className="mt-1 font-cairo text-xl font-bold text-[#E11D48]">
              «{activeTransform.bubble.text}»
            </h2>
            <p className="mt-2 text-sm text-[#4A6282]">اختاري البديل المهذب الأجمل:</p>
            <div className="mt-4 grid gap-2.5">
              {activeTransform.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleChoosePolite(opt)}
                  className="btn-game btn-secondary px-4 py-3 text-base"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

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
