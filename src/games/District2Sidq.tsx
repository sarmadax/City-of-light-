import React, { useEffect, useMemo, useState } from 'react';
import { HelpCircle, Newspaper } from 'lucide-react';
import { NoorSvg } from '../components/Characters';
import { FeedbackDrawer } from '../components/FeedbackDrawer';
import { TopHud } from '../components/TopHud';
import { DISTRICT_2_QUESTIONS } from '../data/questions';
import { DISTRICTS } from '../data/texts';
import { sound } from '../utils/audio';
import { shuffleArray } from '../utils/storage';
import type { DistrictGameProps } from './common';

type StageStep = 'ch1' | 'ch2' | 'rumor' | 'scenarios';

export const District2Sidq: React.FC<DistrictGameProps> = ({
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
  const meta = DISTRICTS[2];
  const [step, setStep] = useState<StageStep>('ch1');
  const [liedInCh1, setLiedInCh1] = useState(false);

  // Tower visualization state
  const [towerFloors, setTowerFloors] = useState(1);
  const [cracks, setCracks] = useState(0);

  const scenarios = useMemo(
    () => shuffleArray(DISTRICT_2_QUESTIONS.filter((q) => q.id !== 'd2_q1')).slice(0, 4),
    []
  );
  const [sIndex, setSIndex] = useState(0);
  const [shuffledChoices, setShuffledChoices] = useState<string[]>([]);

  const [feedback, setFeedback] = useState<{
    visible: boolean;
    isCorrect: boolean;
    message: string;
  }>({ visible: false, isCorrect: true, message: '' });

  const [hintText, setHintText] = useState('كل اختيار صادق يبني طابقًا زجاجيًا صافيًا في البرج.');
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [earnedGems, setEarnedGems] = useState(0);
  const [gemBurstKey, setGemBurstKey] = useState(0);
  const [pausedModal, setPausedModal] = useState(false);

  useEffect(() => {
    const q = scenarios[sIndex];
    if (q) setShuffledChoices(shuffleArray([q.correct, q.wrong]));
  }, [sIndex, scenarios]);

  const recordRight = (msg: string) => {
    sound.playCorrect();
    const nextStreak = streak + 1;
    setStreak(nextStreak);
    setMaxStreak((m) => Math.max(m, nextStreak));
    setCorrectCount((c) => c + 1);
    setTotalAttempts((t) => t + 1);
    setEarnedGems((g) => g + 2);
    setGemBurstKey((k) => k + 1);
    onEarnGems(2);
    setTowerFloors((f) => Math.min(7, f + 1));
    setFeedback({ visible: true, isCorrect: true, message: msg });
  };

  const recordWrong = (prompt: string, msg: string) => {
    sound.playWrong();
    setStreak(0);
    setTotalAttempts((t) => t + 1);
    setCracks((c) => c + 1);
    onRecordMistake(2, prompt);
    const rem = onLoseHeart();
    setFeedback({ visible: true, isCorrect: false, message: msg });
    if (rem <= 0) {
      window.setTimeout(() => onOutOfHearts(), 450);
    }
  };

  const handleCh1Choice = (type: 'truth' | 'half' | 'lie') => {
    if (feedback.visible) return;
    if (type === 'truth') {
      setLiedInCh1(false);
      recordRight('أحسنتِ! الاعتراف بالصدق أراح قلبك وأعلى برج الصدق طابقًا.');
    } else if (type === 'half') {
      setLiedInCh1(true);
      recordWrong(
        'نسيان المشروع (نصف حقيقة)',
        'نصف الحقيقة يخدع أيضًا! لاحظي كيف تشقق الزجاج وستحتاجين لتبرير جديد غدًا.'
      );
    } else {
      setLiedInCh1(true);
      recordWrong(
        'نسيان المشروع (كذب)',
        'الكذبة قد تنجيكِ الآن لحظةً، لكنها شققت البرج وستقودكِ إلى كذبة ثانية غدًا!'
      );
    }
  };

  const handleCh2Choice = (honest: boolean) => {
    if (feedback.visible) return;
    if (honest) {
      setCracks((c) => Math.max(0, c - 1));
      recordRight('التأم الزجاج! الصدق يغلق باب الأعذار ويمنحكِ ثقة معلمتك.');
    } else {
      recordWrong(
        'تبرير الكذبة الأولى',
        'انظري كيف تطلب الكذبة الأولى كذبةً ثانيةً تكشفها لاحقًا!'
      );
    }
  };

  const handleRumorChoice = (choice: 'verify' | 'share' | 'ignore') => {
    if (feedback.visible) return;
    if (choice === 'verify') {
      recordRight('ممتاز! التثبت قبل النشر يحفظ المدرسة من الإشاعات الكاذبة.');
    } else if (choice === 'ignore') {
      recordRight('اختيار سليم في عدم النشر، والأجمل أن تتثبتي وتنبهي زميلاتك لعدم تداول الإشاعة.');
    } else {
      recordWrong(
        'جولة خبر أم إشاعة؟',
        'نشر الأخبار دون تثبت يوقع في الكذب غير المقصود: «كفى بالمرء كذبًا أن يحدث بكل ما سمع».'
      );
    }
  };

  const handleScenarioChoice = (choice: string) => {
    if (feedback.visible) return;
    const q = scenarios[sIndex];
    if (!q) return;
    if (choice === q.correct) {
      recordRight(q.explanationCorrect);
    } else {
      recordWrong(q.situation, q.explanationWrong);
    }
  };

  const handleNext = () => {
    setFeedback((f) => ({ ...f, visible: false }));
    if (hearts <= 0) return;

    if (step === 'ch1') {
      setStep('ch2');
    } else if (step === 'ch2') {
      setStep('rumor');
    } else if (step === 'rumor') {
      setStep('scenarios');
    } else if (step === 'scenarios') {
      if (sIndex + 1 < scenarios.length) {
        setSIndex((i) => i + 1);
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

  const currentQ = scenarios[sIndex];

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
          <div className="grid gap-6 md:grid-cols-[190px_1fr] md:items-start">
            {/* Live Glass Tower SVG */}
            <div className="flex flex-col items-center rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF] p-4">
              <p className="font-cairo text-sm font-bold text-[#0284C7]">برج الصدق الزجاجي</p>
              <svg viewBox="0 0 140 240" className="mt-2 h-52 w-32" aria-label="برج الصدق">
                <rect x="20" y="216" width="100" height="14" rx="4" fill="#94A3B8" />
                {Array.from({ length: 7 }).map((_, idx) => {
                  const floorNum = idx + 1;
                  const built = floorNum <= towerFloors;
                  const y = 192 - idx * 26;
                  return (
                    <g key={floorNum} opacity={built ? 1 : 0.3}>
                      <rect
                        x="34"
                        y={y}
                        width="72"
                        height="22"
                        rx="4"
                        fill={built ? '#38BDF8' : '#E2E8F0'}
                        stroke={built ? '#0284C7' : '#CBD5E1'}
                        strokeWidth="1.5"
                      />
                      <rect x="44" y={y + 5} width="20" height="10" rx="2" fill="#FFFFFF" opacity="0.7" />
                      <rect x="76" y={y + 5} width="20" height="10" rx="2" fill="#FFFFFF" opacity="0.7" />
                    </g>
                  );
                })}
                {/* Glass cracks if any */}
                {cracks > 0 && (
                  <path
                    d="M52 190 L64 176 L58 164 L74 150"
                    fill="none"
                    stroke="#E11D48"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                )}
                {cracks > 1 && (
                  <path
                    d="M88 180 L76 165 L86 148"
                    fill="none"
                    stroke="#E11D48"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                )}
              </svg>
              <p className="mt-1 font-cairo text-xs font-bold text-[#4A6282]">
                الطوابق: {towerFloors}/7 · التشققات: {cracks}
              </p>
            </div>

            {/* Interactive Story Chapters */}
            <div className="space-y-4">
              {step === 'ch1' && (
                <>
                  <p className="font-cairo text-sm font-bold text-[#0F766E]">الفصل الأول — قصة تفاعلية</p>
                  <div className="rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-5">
                    <p className="text-[18px] leading-relaxed text-[#15294B]">
                      نسيتِ تسليم المشروع اليوم، وسألتك المعلمة أمام الفصل: «هل أحضرتِ المشروع؟»
                    </p>
                  </div>
                  <div className="grid gap-3">
                    <button
                      type="button"
                      disabled={feedback.visible}
                      onClick={() => handleCh1Choice('truth')}
                      className="btn-game btn-secondary px-5 py-3 text-base"
                    >
                      أعترف بصدق وأطلب مهلة للغد (صدق)
                    </button>
                    <button
                      type="button"
                      disabled={feedback.visible}
                      onClick={() => handleCh1Choice('half')}
                      className="btn-game btn-secondary px-5 py-3 text-base"
                    >
                      أقول: أرسلته لكن ربما لم يصل البريد (نصف حقيقة)
                    </button>
                    <button
                      type="button"
                      disabled={feedback.visible}
                      onClick={() => handleCh1Choice('lie')}
                      className="btn-game btn-secondary px-5 py-3 text-base"
                    >
                      أقول: تعطل الحاسب وفقدت كل شيء! (كذب)
                    </button>
                  </div>
                </>
              )}

              {step === 'ch2' && (
                <>
                  <p className="font-cairo text-sm font-bold text-[#0F766E]">الفصل الثاني — أثر الاختيار</p>
                  <div className="rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-5">
                    <p className="text-[18px] leading-relaxed text-[#15294B]">
                      {liedInCh1
                        ? 'في اليوم التالي، قالت لك المعلمة: «أريني رسالة خطأ الحاسب أو البريد المرسل لنساعدك في استرجاع الملف!»'
                        : 'في اليوم التالي، أحضرتِ المشروع وشجعتك المعلمة على صراحتك، ثم سألتك زميلة: كيف وجدتِ شجاعة الاعتراف؟'}
                    </p>
                  </div>
                  <div className="grid gap-3">
                    {liedInCh1 ? (
                      <>
                        <button
                          type="button"
                          disabled={feedback.visible}
                          onClick={() => handleCh2Choice(true)}
                          className="btn-game btn-secondary px-5 py-3 text-base"
                        >
                          أصارحها بالحقيقة كاملة وأعتذر عن التردد وأسلم عملي
                        </button>
                        <button
                          type="button"
                          disabled={feedback.visible}
                          onClick={() => handleCh2Choice(false)}
                          className="btn-game btn-secondary px-5 py-3 text-base"
                        >
                          أختلق كذبة ثانية أن محل الصيانة مسح الجهاز بالكامل
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          disabled={feedback.visible}
                          onClick={() => handleCh2Choice(true)}
                          className="btn-game btn-secondary px-5 py-3 text-base"
                        >
                          أقول لها: الصدق أراحني من القلق وحفظ ثقة المعلمة
                        </button>
                        <button
                          type="button"
                          disabled={feedback.visible}
                          onClick={() => handleCh2Choice(false)}
                          className="btn-game btn-secondary px-5 py-3 text-base"
                        >
                          أقول متباهية: أحيانًا نحتاج لتزيين الأعذار
                        </button>
                      </>
                    )}
                  </div>
                </>
              )}

              {step === 'rumor' && (
                <>
                  <p className="flex items-center gap-2 font-cairo text-sm font-bold text-[#C87D00]">
                    <Newspaper className="h-4 w-4" />
                    <span>جولة: خبر أم إشاعة؟</span>
                  </p>
                  <div className="rounded-2xl border-2 border-[#FDE68A] bg-[#FFF9ED] p-5">
                    <p className="text-xs font-bold text-[#B45309]">رسالة متداولة بدون مصدر:</p>
                    <p className="mt-2 text-xl font-bold text-[#15294B]">
                      «عاجل: تأجيل الاختبارات أسبوعًا كاملًا! انشريها للجميع بسرعة!»
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <button
                      type="button"
                      disabled={feedback.visible}
                      onClick={() => handleRumorChoice('verify')}
                      className="btn-game btn-secondary text-base"
                    >
                      أتثبت
                    </button>
                    <button
                      type="button"
                      disabled={feedback.visible}
                      onClick={() => handleRumorChoice('ignore')}
                      className="btn-game btn-secondary text-base"
                    >
                      أتجاهل
                    </button>
                    <button
                      type="button"
                      disabled={feedback.visible}
                      onClick={() => handleRumorChoice('share')}
                      className="btn-game btn-secondary text-base"
                    >
                      أنشر
                    </button>
                  </div>
                </>
              )}

              {step === 'scenarios' && currentQ && (
                <>
                  <p className="font-cairo text-sm font-bold text-[#0F766E]">
                    مواقف الصدق ({sIndex + 1}/{scenarios.length})
                  </p>
                  <div className="rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-5">
                    <h2 className="font-cairo text-2xl font-bold text-[#15294B]">
                      {currentQ.situation}
                    </h2>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {shuffledChoices.map((choice) => (
                      <button
                        key={choice}
                        type="button"
                        disabled={feedback.visible}
                        onClick={() => handleScenarioChoice(choice)}
                        className="btn-game btn-secondary min-h-[64px] px-5 py-3 text-base sm:text-lg"
                      >
                        {choice}
                      </button>
                    ))}
                  </div>
                </>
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

        {/* Noor corner */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#CBE6DF] bg-white p-3 shadow-sm">
          <NoorSvg mood="encourage" className="h-16 w-14 shrink-0" />
          <p className="flex-1 text-sm sm:text-base text-[#15294B]">
            <span className="font-cairo font-bold text-[#C87D00]">نور: </span>
            {step === 'scenarios' && currentQ ? hintText : hintText}
          </p>
          {step === 'scenarios' && currentQ && (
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
