import React, { useEffect, useMemo, useState } from 'react';
import { Scale } from 'lucide-react';
import { NoorSvg } from '../components/Characters';
import { FeedbackDrawer } from '../components/FeedbackDrawer';
import { TopHud } from '../components/TopHud';
import { CITY_12_CASES } from '../data/newCitiesData';
import { DISTRICTS } from '../data/texts';
import { sound } from '../utils/audio';
import { shuffleArray } from '../utils/storage';
import type { DistrictGameProps } from './common';

export const District12Adl: React.FC<DistrictGameProps> = ({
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
  const meta = DISTRICTS[12];
  const cases = useMemo(() => shuffleArray(CITY_12_CASES), []);
  const [cIdx, setCIdx] = useState(0);
  const [evidenceChecked, setEvidenceChecked] = useState(false);
  const [scaleTilt, setScaleTilt] = useState<-1 | 0 | 1>(1); // 1 tilted (biased), 0 balanced
  const [shuffledVerdicts, setShuffledVerdicts] = useState<string[]>([]);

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
    setEvidenceChecked(false);
    setScaleTilt(1);
    setShuffledVerdicts(shuffleArray([currentCase.fairVerdict, currentCase.biasedVerdict]));
  }, [cIdx, currentCase]);

  const handleVerdict = (verdict: string) => {
    if (feedback.visible || !currentCase) return;
    if (verdict === currentCase.fairVerdict) {
      sound.playCorrect();
      setScaleTilt(0);
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setMaxStreak((m) => Math.max(m, nextStreak));
      setCorrectCount((c) => c + 1);
      setTotalAttempts((t) => t + 1);
      setEarnedGems((g) => g + 2);
      setGemBurstKey((k) => k + 1);
      onEarnGems(2);
      setFeedback({ visible: true, isCorrect: true, message: currentCase.explanationFair });
    } else {
      sound.playWrong();
      setScaleTilt(-1);
      setStreak(0);
      setTotalAttempts((t) => t + 1);
      onRecordMistake(12, currentCase.title);
      const rem = onLoseHeart();
      setFeedback({ visible: true, isCorrect: false, message: currentCase.explanationBiased });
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

  const beamAngle = scaleTilt === 0 ? 0 : scaleTilt === 1 ? -10 : 12;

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
              <Scale className="h-5 w-5 text-[#0D9488]" />
              <h1 className="font-cairo text-xl font-bold text-[#0D9488]">
                قاضية المرفأ — القضية {cIdx + 1} من {cases.length}
              </h1>
            </div>
            <span className="font-cairo text-sm font-bold text-[#C87D00]">التتابع: {streak}</span>
          </div>

          {currentCase && (
            <div className="mt-4 space-y-4">
              {/* Live Balance Scale SVG */}
              <div className="flex flex-col items-center rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-4">
                <svg viewBox="0 0 220 96" className="h-24 w-56" aria-label="ميزان العدل">
                  <rect x="76" y="84" width="68" height="8" rx="4" fill="#0F766E" />
                  <rect x="106" y="20" width="8" height="66" rx="3" fill="#0F766E" />
                  <g transform={`rotate(${beamAngle} 110 26)`} style={{ transition: 'transform 400ms ease' }}>
                    <rect x="40" y="23" width="140" height="6" rx="3" fill="#14B8A6" />
                    <line x1="50" y1="29" x2="50" y2="54" stroke="#64748B" strokeWidth="2" />
                    <line x1="170" y1="29" x2="170" y2="54" stroke="#64748B" strokeWidth="2" />
                    <path d="M32 54 H68 L62 66 H38 Z" fill="#FFC857" stroke="#E09600" strokeWidth="1.5" />
                    <path d="M152 54 H188 L182 66 H158 Z" fill="#FFC857" stroke="#E09600" strokeWidth="1.5" />
                  </g>
                  <circle cx="110" cy="26" r="6" fill="#C87D00" />
                </svg>
                <p className="font-cairo text-xs font-bold text-[#0F766E]">
                  {scaleTilt === 0 ? 'الميزان متوازن بالعدل!' : 'أعيدي توازن الميزان بالحكم المنصف'}
                </p>
              </div>

              <div className="rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-4">
                <h2 className="font-cairo text-lg font-extrabold text-[#15294B]">
                  {currentCase.title}
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#CBE6DF] bg-white p-3 text-sm text-[#15294B]">
                    <p className="font-cairo text-xs font-bold text-[#0F766E]">الطرف الأول:</p>
                    <p className="mt-1">{currentCase.sideA}</p>
                  </div>
                  <div className="rounded-xl border border-[#CBE6DF] bg-white p-3 text-sm text-[#15294B]">
                    <p className="font-cairo text-xs font-bold text-[#0F766E]">الطرف الثاني:</p>
                    <p className="mt-1">{currentCase.sideB}</p>
                  </div>
                </div>

                <div className="mt-3">
                  {!evidenceChecked ? (
                    <button
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setEvidenceChecked(true);
                      }}
                      className="btn-game btn-secondary w-full border-[#14B8A6] text-sm text-[#0F766E]"
                    >
                      افحصي البينة والدليل قبل الحكم
                    </button>
                  ) : (
                    <div className="rounded-xl border border-[#FDE68A] bg-[#FFF9ED] p-3 text-sm font-medium text-[#92400E]">
                      <span className="font-cairo font-bold">البينة: </span>
                      {currentCase.evidence}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid gap-3">
                {shuffledVerdicts.map((v) => (
                  <button
                    key={v}
                    type="button"
                    disabled={feedback.visible}
                    onClick={() => handleVerdict(v)}
                    className="btn-game btn-secondary min-h-[56px] px-5 py-3 text-base"
                  >
                    {v}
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
            اسمعي للطرفين وافحصي البينة، ولا تميلي بالمجاملة حتى مع أقرب صديقة.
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
