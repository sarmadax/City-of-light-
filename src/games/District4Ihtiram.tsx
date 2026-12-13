import React, { useEffect, useMemo, useState } from 'react';
import { MessageCircle, ShieldCheck, Smartphone } from 'lucide-react';
import { NoorSvg } from '../components/Characters';
import { FeedbackDrawer } from '../components/FeedbackDrawer';
import { TopHud } from '../components/TopHud';
import { DISTRICT_4_MESSAGES } from '../data/questions';
import { DISTRICTS } from '../data/texts';
import { sound } from '../utils/audio';
import { shuffleArray } from '../utils/storage';
import type { DistrictGameProps } from './common';

interface ChatBubble {
  id: string;
  sender: string;
  text: string;
  isMe?: boolean;
  isThanks?: boolean;
}

export const District4Ihtiram: React.FC<DistrictGameProps> = ({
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
  const meta = DISTRICTS[4];
  const messages = useMemo(() => shuffleArray(DISTRICT_4_MESSAGES).slice(0, 6), []);
  const [mIndex, setMIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [chatLog, setChatLog] = useState<ChatBubble[]>([]);
  const [groupMood, setGroupMood] = useState(60); // 0..100 "جو المجموعة"
  const [shuffledChoices, setShuffledChoices] = useState<string[]>([]);

  const [replySeconds, setReplySeconds] = useState(25);
  const [timerPaused, setTimerPaused] = useState(false);
  const [pausedModal, setPausedModal] = useState(false);
  const [completedChat, setCompletedChat] = useState(false);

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

  const currentMsg = messages[mIndex];

  // Typing indicator before showing incoming message
  useEffect(() => {
    if (!currentMsg || completedChat) return;
    setIsTyping(true);
    setReplySeconds(25);
    setShuffledChoices(shuffleArray([currentMsg.correct, currentMsg.wrong]));
    const t = window.setTimeout(() => {
      setIsTyping(false);
      setChatLog((prev) => [
        ...prev,
        {
          id: `${currentMsg.id}_in`,
          sender: 'إحدى الطالبات',
          text: currentMsg.situation,
        },
      ]);
    }, 900);
    return () => window.clearTimeout(t);
  }, [mIndex, currentMsg, completedChat]);

  // Countdown per reply
  useEffect(() => {
    if (isTyping || feedback.visible || timerPaused || pausedModal || completedChat) return;
    if (replySeconds <= 0) {
      // Time ran out for reply
      sound.playWrong();
      setStreak(0);
      setTotalAttempts((t) => t + 1);
      setGroupMood((g) => Math.max(15, g - 12));
      if (currentMsg) onRecordMistake(4, currentMsg.situation);
      const rem = onLoseHeart();
      setFeedback({
        visible: true,
        isCorrect: false,
        message: 'انتهى وقت الرد! في المحادثات نحتاج لموقف سريع يحمي زميلاتنا ويحفظ جو المجموعة.',
      });
      if (rem <= 0) {
        window.setTimeout(() => onOutOfHearts(), 400);
      }
      return;
    }

    const id = window.setInterval(() => {
      setReplySeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [
    isTyping,
    feedback.visible,
    timerPaused,
    pausedModal,
    completedChat,
    replySeconds,
    currentMsg,
    onLoseHeart,
    onOutOfHearts,
    onRecordMistake,
  ]);

  const handleReply = (choice: string) => {
    if (isTyping || feedback.visible || !currentMsg) return;
    setChatLog((prev) => [
      ...prev,
      { id: `${currentMsg.id}_me`, sender: 'أنتِ', text: choice, isMe: true },
    ]);

    if (choice === currentMsg.correct) {
      sound.playCorrect();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setMaxStreak((m) => Math.max(m, nextStreak));
      setCorrectCount((c) => c + 1);
      setTotalAttempts((t) => t + 1);
      setEarnedGems((g) => g + 2);
      setGemBurstKey((k) => k + 1);
      onEarnGems(2);
      setGroupMood((g) => Math.min(100, g + 10));
      setFeedback({ visible: true, isCorrect: true, message: currentMsg.explanationCorrect });
    } else {
      sound.playWrong();
      setStreak(0);
      setTotalAttempts((t) => t + 1);
      setGroupMood((g) => Math.max(15, g - 15));
      onRecordMistake(4, currentMsg.situation);
      const rem = onLoseHeart();
      setFeedback({ visible: true, isCorrect: false, message: currentMsg.explanationWrong });
      if (rem <= 0) {
        window.setTimeout(() => onOutOfHearts(), 450);
      }
    }
  };

  const handleNext = () => {
    setFeedback((f) => ({ ...f, visible: false }));
    if (hearts <= 0) return;

    if (mIndex + 1 < messages.length) {
      setMIndex((i) => i + 1);
    } else {
      setCompletedChat(true);
      setChatLog((prev) => [
        ...prev,
        {
          id: 'thanks_end',
          sender: 'الزميلة',
          text: 'ظننت أني وحدي، ثم وقفتِ معي. شكرًا لكِ!',
          isThanks: true,
        },
      ]);
    }
  };

  const moodLabel =
    groupMood >= 75 ? 'دافئ ومحترم' : groupMood >= 45 ? 'مستقر' : 'متوتر ويحتاج تدخلك';

  return (
    <div className="animate-screen flex min-h-screen flex-col pb-8">
      <TopHud
        title={meta.name}
        hearts={hearts}
        gems={gems}
        gemBurstKey={gemBurstKey}
        timerSeconds={replySeconds}
        timerPaused={timerPaused}
        onToggleTimer={() => setTimerPaused((p) => !p)}
        onPause={() => setPausedModal(true)}
        onBack={onBackToMap}
        muted={muted}
        onToggleMute={onToggleMute}
      />

      <main className="mx-auto mt-4 w-full max-w-3xl flex-1 px-3 sm:px-6">
        <div className="card-surface p-4 sm:p-6">
          {/* Group Atmosphere Meter */}
          <div className="mb-4 rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-3.5">
            <div className="flex items-center justify-between text-sm font-cairo font-bold">
              <span className="flex items-center gap-1.5 text-[#DB2777]">
                <ShieldCheck className="h-4 w-4" />
                <span>جو المجموعة: {moodLabel}</span>
              </span>
              <span className="tabular-nums text-[#C87D00]">{groupMood}%</span>
            </div>
            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-white border border-[#CBE6DF]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${groupMood}%`,
                  backgroundColor: groupMood >= 65 ? '#10B981' : groupMood >= 40 ? '#F59E0B' : '#E11D48',
                }}
              />
            </div>
          </div>

          {/* Smartphone Chat Frame */}
          <div className="mx-auto max-w-md overflow-hidden rounded-[26px] border-4 border-[#CBE6DF] bg-[#F5FBF9] shadow-[0_12px_28px_rgba(15,76,92,0.12)]">
            {/* Phone Top Header */}
            <div className="flex items-center justify-between border-b border-[#CBE6DF] bg-white px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FCE7F3] text-[#DB2777]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-cairo text-sm font-bold text-[#15294B]">مجموعة طالبات الفصل</p>
                  <p className="text-xs font-medium text-[#0F766E]">
                    {isTyping ? 'زميلة تكتب الآن...' : `رسالة ${Math.min(mIndex + 1, messages.length)} من ${messages.length}`}
                  </p>
                </div>
              </div>
              <Smartphone className="h-4 w-4 text-[#4A6282]" />
            </div>

            {/* Chat Messages Stream */}
            <div className="flex h-64 flex-col gap-2.5 overflow-y-auto p-3.5">
              {chatLog.slice(-5).map((msg) => (
                <div
                  key={msg.id}
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-xs ${
                    msg.isMe
                      ? 'self-end rounded-bl-sm bg-[#169C8D] text-white font-medium'
                      : msg.isThanks
                      ? 'self-start rounded-br-sm border border-[#10B981] bg-[#ECFDF5] text-[#065F46]'
                      : 'self-start rounded-br-sm border border-[#CBE6DF] bg-white text-[#15294B]'
                  }`}
                >
                  <p className="mb-0.5 font-cairo text-[11px] font-bold opacity-80">{msg.sender}</p>
                  <p>{msg.text}</p>
                </div>
              ))}

              {isTyping && (
                <div className="self-start rounded-2xl border border-[#CBE6DF] bg-white px-4 py-2 text-xs font-bold text-[#C87D00]">
                  يكتب الآن...
                </div>
              )}
            </div>

            {/* Reply options inside phone bottom */}
            <div className="border-t border-[#CBE6DF] bg-white p-3">
              {completedChat ? (
                <button
                  type="button"
                  onClick={() =>
                    onWin({
                      gemsEarned: earnedGems,
                      correctCount,
                      totalCount: Math.max(1, totalAttempts),
                      maxStreak,
                    })
                  }
                  className="btn-game btn-primary w-full text-base"
                >
                  إتمام ساحة الاحترام
                </button>
              ) : (
                <div className="grid gap-2">
                  {shuffledChoices.map((choice) => (
                    <button
                      key={choice}
                      type="button"
                      disabled={isTyping || feedback.visible}
                      onClick={() => handleReply(choice)}
                      className="btn-game btn-secondary min-h-[48px] px-4 py-2 text-sm sm:text-base"
                    >
                      {choice}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <FeedbackDrawer
            visible={feedback.visible}
            isCorrect={feedback.isCorrect}
            message={feedback.message}
            onNext={handleNext}
          />
        </div>

        {/* Noor corner */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#CBE6DF] bg-white p-3 shadow-sm">
          <NoorSvg mood="hint" className="h-16 w-14 shrink-0" />
          <p className="text-sm sm:text-base text-[#15294B]">
            <span className="font-cairo font-bold text-[#C87D00]">نور: </span>
            {currentMsg ? currentMsg.hint : 'موقفك الطيب صنع فرقًا حقيقيًا!'}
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
