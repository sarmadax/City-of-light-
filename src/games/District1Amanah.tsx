import React, { useEffect, useMemo, useState } from 'react';
import { Eye, HelpCircle, Search, ShieldAlert } from 'lucide-react';
import { NoorSvg } from '../components/Characters';
import { FeedbackDrawer } from '../components/FeedbackDrawer';
import { TopHud } from '../components/TopHud';
import { DISTRICT_1_QUESTIONS } from '../data/questions';
import { DISTRICTS } from '../data/texts';
import { sound } from '../utils/audio';
import { shuffleArray } from '../utils/storage';
import type { DistrictGameProps } from './common';

interface EvidenceItem {
  id: string;
  label: string;
  colorHint: string;
  nameClue: string;
  deceptiveClue: string;
  realOwner: string;
  svgIcon: 'medal' | 'pen' | 'book' | 'watch';
}

const EVIDENCE_ITEMS: EvidenceItem[] = [
  {
    id: 'ev_1',
    label: 'ميدالية خضراء',
    colorHint: 'اللون: أخضر بنقش نجمة',
    nameClue: 'بطاقة صغيرة عليها اسم: ليان',
    deceptiveClue: 'تنبيه: وُجدت قرب طاولة سارة، لكن لا تحكمي قبل قراءة البطاقة!',
    realOwner: 'ليان',
    svgIcon: 'medal',
  },
  {
    id: 'ev_2',
    label: 'قلم أزرق',
    colorHint: 'اللون: أزرق بغطاء فضي',
    nameClue: 'محفور على الغطاء اسم: نورة',
    deceptiveClue: 'دليل خادع: رأته طالبة في يد رهف لأنها التقطته من الأرض لتسلمه.',
    realOwner: 'نورة',
    svgIcon: 'pen',
  },
  {
    id: 'ev_3',
    label: 'كتاب العلوم',
    colorHint: 'غلاف أزرق للصف الثاني',
    nameClue: 'رسالة داخل الغلاف: استعارته هند من مريم وتعيده لها',
    deceptiveClue: 'ملاحظة: كان في درج هند، والرسالة تكشف صاحبته الأصلية.',
    realOwner: 'مريم',
    svgIcon: 'book',
  },
  {
    id: 'ev_4',
    label: 'ساعة يد ذهبية',
    colorHint: 'سوار جلدي بني وقرص ذهبي',
    nameClue: 'ملاحظة خلف الساعة: هدية أمي - ريم',
    deceptiveClue: 'تذكري: التسرع في الاتهام قبل فحص الدليل خطأ.',
    realOwner: 'ريم',
    svgIcon: 'watch',
  },
];

const OWNERS = ['ليان', 'نورة', 'مريم', 'ريم'];

export const District1Amanah: React.FC<DistrictGameProps> = ({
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
  const meta = DISTRICTS[1];
  const [phase, setPhase] = useState<'investigate' | 'questions' | 'final-case'>('investigate');
  const [inspectedIds, setInspectedIds] = useState<string[]>([]);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [hintText, setHintText] = useState<string>('اضغطي على أي غرض في ساحة المدرسة لتجمعي أدلته.');

  // Randomized 5 questions from the 15-question bank
  const questions = useMemo(() => shuffleArray(DISTRICT_1_QUESTIONS).slice(0, 5), []);
  const [qIndex, setQIndex] = useState(0);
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

  const [timerSeconds, setTimerSeconds] = useState(180);
  const [timerPaused, setTimerPaused] = useState(false);
  const [pausedModal, setPausedModal] = useState(false);

  // Shuffle choices when question changes
  useEffect(() => {
    const q = questions[qIndex];
    if (q) {
      setShuffledChoices(shuffleArray([q.correct, q.wrong]));
    }
  }, [qIndex, questions]);

  // Countdown timer
  useEffect(() => {
    if (timerPaused || pausedModal || feedback.visible) return;
    const id = window.setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerPaused, pausedModal, feedback.visible]);

  const registerCorrect = (gemsToAdd = 2) => {
    sound.playCorrect();
    const nextStreak = streak + 1;
    setStreak(nextStreak);
    setMaxStreak((m) => Math.max(m, nextStreak));
    setCorrectCount((c) => c + 1);
    setTotalAttempts((t) => t + 1);
    setEarnedGems((g) => g + gemsToAdd);
    setGemBurstKey((k) => k + 1);
    onEarnGems(gemsToAdd);
  };

  const registerWrong = (promptText: string, explanation: string) => {
    sound.playWrong();
    setStreak(0);
    setTotalAttempts((t) => t + 1);
    onRecordMistake(1, promptText);
    const remaining = onLoseHeart();
    setFeedback({ visible: true, isCorrect: false, message: explanation });
    if (remaining <= 0) {
      window.setTimeout(() => {
        onOutOfHearts();
      }, 450);
    }
  };

  const handleInspect = (item: EvidenceItem) => {
    sound.playClick();
    if (!inspectedIds.includes(item.id)) {
      setInspectedIds((prev) => [...prev, item.id]);
    }
    setSelectedItemId(item.id);
    setHintText(`${item.colorHint} · ${item.nameClue}`);
  };

  const handleAssignToOwner = (owner: string) => {
    if (!selectedItemId) {
      setHintText('اختاري أولًا أحد الأغراض المفحوصة ثم اضغطي على صاحبته أو اسحبيه إليها.');
      return;
    }
    const item = EVIDENCE_ITEMS.find((i) => i.id === selectedItemId);
    if (!item || matchedIds.includes(item.id)) return;

    if (!inspectedIds.includes(item.id)) {
      setHintText('افحصي الدليل أولًا قبل تسليمه لأي طالبة!');
      return;
    }

    if (item.realOwner === owner) {
      const nextMatched = [...matchedIds, item.id];
      setMatchedIds(nextMatched);
      setSelectedItemId(null);
      registerCorrect(2);
      setHintText(`ممتاز! عادت ${item.label} إلى ${owner} بناءً على الدليل الواضح.`);
      if (nextMatched.length === EVIDENCE_ITEMS.length) {
        setFeedback({
          visible: true,
          isCorrect: true,
          message: 'رائعة يا محققة الأمانة! أعدتِ كل المفقودات لأصحابها بالأدلة الصحيحة دون تسرع.',
        });
      }
    } else {
      registerWrong(
        `مطابقة ${item.label}`,
        `تمهّلي! ${item.deceptiveClue} راجعي الدليل الحقيقي قبل تسليم الغرض.`
      );
    }
  };

  const handleQuestionAnswer = (choice: string) => {
    if (feedback.visible) return;
    const q = questions[qIndex];
    if (!q) return;

    if (choice === q.correct) {
      registerCorrect(2);
      setFeedback({ visible: true, isCorrect: true, message: q.explanationCorrect });
    } else {
      registerWrong(q.situation, q.explanationWrong);
    }
  };

  const finalCaseChoices = useMemo(
    () =>
      shuffleArray([
        {
          id: 'wise',
          label: 'لا أتهم أحدًا دون دليل، وأسأل المشرفة لنتحقق بهدوء',
          correct: true,
        },
        {
          id: 'accuse',
          label: 'أتهم الطالبة التي وقفت قرب الصندوق أمام الجميع',
          correct: false,
        },
      ]),
    []
  );

  const handleFinalCaseChoice = (choice: { id: string; label: string; correct: boolean }) => {
    if (feedback.visible) return;
    if (choice.correct) {
      registerCorrect(3);
      setFeedback({
        visible: true,
        isCorrect: true,
        message:
          'أحسنتِ! بعد التحقق الهادئ اتضح أن المشرفة نقلت صندوق التبرعات إلى غرفة الأمانات لحفظه. عدم اتهام الناس دون دليل يحفظ الكرامة!',
      });
    } else {
      registerWrong(
        'قضية صندوق التبرعات',
        'الوقوف قرب المكان ليس دليلًا! لا يجوز اتهام أي زميلة دون بينة واضحة.'
      );
    }
  };

  const handleFeedbackNext = () => {
    setFeedback((f) => ({ ...f, visible: false }));
    if (hearts <= 0) return;

    if (phase === 'investigate' && matchedIds.length === EVIDENCE_ITEMS.length) {
      setPhase('questions');
      setHintText('اختاري التصرف الأمين في المواقف التالية.');
    } else if (phase === 'questions') {
      if (qIndex + 1 < questions.length) {
        setQIndex((i) => i + 1);
      } else {
        setPhase('final-case');
        setHintText('انتبهي في القضية الأخيرة: لا تتهمي أحدًا دون دليل!');
      }
    } else if (phase === 'final-case' && feedback.isCorrect) {
      onWin({
        gemsEarned: earnedGems,
        correctCount,
        totalCount: Math.max(1, totalAttempts),
        maxStreak,
      });
    }
  };

  const currentQuestion = questions[qIndex];
  const selectedItem = EVIDENCE_ITEMS.find((i) => i.id === selectedItemId);

  return (
    <div className="animate-screen flex min-h-screen flex-col pb-8">
      <TopHud
        title={meta.name}
        hearts={hearts}
        gems={gems}
        gemBurstKey={gemBurstKey}
        timerSeconds={timerSeconds}
        timerPaused={timerPaused}
        onToggleTimer={() => setTimerPaused((p) => !p)}
        onPause={() => setPausedModal(true)}
        onBack={onBackToMap}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto mt-4 w-full max-w-4xl flex-1 px-3 sm:px-6">
        <div className="card-surface p-4 sm:p-6">
          {/* Progress header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2E3670] pb-3">
            <div className="flex items-center gap-2">
              <Search className="h-5 w-5 text-[#E0A526]" />
              <h1 className="font-cairo text-xl font-bold text-[#FFC857]">
                {phase === 'investigate'
                  ? 'المرحلة 1: التحقيق في ساحة المفقودات'
                  : phase === 'questions'
                  ? `المرحلة 2: مواقف الأمانة (${qIndex + 1}/${questions.length})`
                  : 'القضية الأخيرة: صندوق التبرعات'}
              </h1>
            </div>
            <span className="font-cairo text-sm font-bold text-[#2EC4B6]">
              التتابع: {streak}
            </span>
          </div>

          {phase === 'investigate' && (
            <div className="mt-4 space-y-5">
              {/* Alert banner */}
              <div className="flex items-center gap-2.5 rounded-xl border border-[#E0A526]/40 bg-[#E0A526]/10 px-4 py-2.5 text-sm text-[#FFF8EC]">
                <ShieldAlert className="h-5 w-5 shrink-0 text-[#FFC857]" />
                <span>تذكير مهم: افحصي الدليل جيدًا، ولا تتهمي أحدًا دون دليل!</span>
              </div>

              {/* Schoolyard Scene with clickable lost items */}
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {EVIDENCE_ITEMS.map((item) => {
                  const inspected = inspectedIds.includes(item.id);
                  const matched = matchedIds.includes(item.id);
                  const active = selectedItemId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={matched}
                      draggable={!matched}
                      onDragStart={(e) => {
                        if (!inspected) handleInspect(item);
                        e.dataTransfer.setData('text/plain', item.id);
                        setSelectedItemId(item.id);
                      }}
                      onClick={() => handleInspect(item)}
                      className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-4 text-center transition ${
                        matched
                          ? 'border-[#5CD68D]/50 bg-[#5CD68D]/10 opacity-50'
                          : active
                          ? 'border-[#FFC857] bg-[#FFC857]/15 scale-[1.02]'
                          : 'border-[#2E3670] bg-[#0B1030]/60 hover:border-[#2EC4B6]'
                      }`}
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1B2150] text-[#FFC857]">
                        <Eye className="h-6 w-6" />
                      </span>
                      <span className="font-cairo text-base font-bold">{item.label}</span>
                      <span className="text-xs text-[#2EC4B6]">
                        {matched ? 'أُعيدت لصاحبتها' : inspected ? 'مفحوصة — اسحبي أو اختاري صاحبتها' : 'اضغطي للفحص'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Evidence magnifying card */}
              {selectedItem && !matchedIds.includes(selectedItem.id) && (
                <div className="animate-screen rounded-2xl border border-[#2EC4B6]/50 bg-[#0B1030]/80 p-4">
                  <p className="font-cairo text-sm font-bold text-[#FFC857]">
                    أدلة {selectedItem.label}:
                  </p>
                  <ul className="mt-2 space-y-1 text-base text-[#FFF8EC]/90">
                    <li>• {selectedItem.colorHint}</li>
                    <li>• {selectedItem.nameClue}</li>
                    <li className="text-sm text-[#FFC857]/90">• {selectedItem.deceptiveClue}</li>
                  </ul>
                </div>
              )}

              {/* Owners drop targets (also click targets!) */}
              <div>
                <p className="font-cairo text-sm font-bold text-[#FFF8EC]/85 mb-2">
                  اسحبي الغرض إلى صاحبته أو اضغطي على اسمها بعد تحديده:
                </p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {OWNERS.map((owner) => {
                    const returned = EVIDENCE_ITEMS.find(
                      (i) => i.realOwner === owner && matchedIds.includes(i.id)
                    );
                    return (
                      <button
                        key={owner}
                        type="button"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          handleAssignToOwner(owner);
                        }}
                        onClick={() => handleAssignToOwner(owner)}
                        className={`min-h-[72px] rounded-2xl border-2 border-dashed p-3 font-cairo text-lg font-bold transition ${
                          returned
                            ? 'border-[#5CD68D] bg-[#5CD68D]/15 text-[#5CD68D]'
                            : 'border-[#2E3670] bg-[#0B1030]/55 text-[#FFF8EC] hover:border-[#FFC857]'
                        }`}
                      >
                        <p>{owner}</p>
                        {returned && <p className="mt-1 text-xs">{returned.label}</p>}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {phase === 'questions' && currentQuestion && (
            <div className="mt-5 space-y-5">
              <div className="rounded-2xl border border-[#2E3670] bg-[#0B1030]/65 p-5 text-center">
                <p className="text-sm font-cairo text-[#2EC4B6]">موقف من السوق أو المدرسة:</p>
                <h2 className="mt-2 font-cairo text-2xl font-extrabold text-[#FFF8EC]">
                  {currentQuestion.situation}
                </h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {shuffledChoices.map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    disabled={feedback.visible}
                    onClick={() => handleQuestionAnswer(choice)}
                    className="btn-game btn-secondary min-h-[68px] px-5 py-3 text-lg"
                  >
                    {choice}
                  </button>
                ))}
              </div>
            </div>
          )}

          {phase === 'final-case' && (
            <div className="mt-5 space-y-5">
              <div className="rounded-2xl border-2 border-[#E0A526] bg-[#0B1030]/75 p-5 text-center">
                <p className="font-cairo text-sm font-bold text-[#FFC857]">القضية الأخيرة</p>
                <h2 className="mt-2 font-cairo text-xl sm:text-2xl font-bold text-[#FFF8EC]">
                  اختفى صندوق التبرعات من ركن المصلى، وسمعتِ همسًا يشير إلى طالبة كانت تقف بجواره. ماذا تفعلين؟
                </h2>
              </div>

              <div className="grid gap-3">
                {finalCaseChoices.map((choice) => (
                  <button
                    key={choice.id}
                    type="button"
                    disabled={feedback.visible}
                    onClick={() => handleFinalCaseChoice(choice)}
                    className="btn-game btn-secondary px-5 py-3 text-base sm:text-lg"
                  >
                    {choice.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <FeedbackDrawer
            visible={feedback.visible}
            isCorrect={feedback.isCorrect}
            message={feedback.message}
            onNext={handleFeedbackNext}
          />
        </div>

        {/* Noor corner helper */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#2E3670] bg-[#1B2150]/85 p-3">
          <NoorSvg mood={feedback.visible && !feedback.isCorrect ? 'hint' : 'encourage'} className="h-16 w-14 shrink-0" />
          <div className="flex-1 text-sm sm:text-base text-[#FFF8EC]/90">
            <span className="font-cairo font-bold text-[#FFC857]">نور: </span>
            {phase === 'questions' && currentQuestion ? hintText : hintText}
          </div>
          {phase === 'questions' && currentQuestion && (
            <button
              type="button"
              onClick={() => setHintText(currentQuestion.hint)}
              className="flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#FFC857]/50 px-3 font-cairo text-xs font-bold text-[#FFC857] hover:bg-[#FFC857]/10"
            >
              <HelpCircle className="h-4 w-4" />
              <span>تلميح</span>
            </button>
          )}
        </div>
      </main>

      {pausedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1030]/85 p-4">
          <div className="card-surface w-full max-w-sm p-6 text-center">
            <h2 className="font-cairo text-2xl font-bold text-[#FFC857]">استراحة مؤقتة</h2>
            <p className="mt-2 text-base text-[#FFF8EC]/80">يمكنك المتابعة متى شئتِ.</p>
            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setPausedModal(false)}
                className="btn-game btn-primary w-full"
              >
                متابعة اللعب
              </button>
              <button
                type="button"
                onClick={onBackToMap}
                className="btn-game btn-secondary w-full"
              >
                العودة للخريطة
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
