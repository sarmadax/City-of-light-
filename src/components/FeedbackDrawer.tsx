import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface FeedbackDrawerProps {
  visible: boolean;
  isCorrect: boolean;
  message: string;
  onNext: () => void;
  nextLabel?: string;
}

export const FeedbackDrawer: React.FC<FeedbackDrawerProps> = ({
  visible,
  isCorrect,
  message,
  onNext,
  nextLabel = 'تابعي',
}) => {
  if (!visible) return null;

  return (
    <div
      className={`animate-screen mt-4 rounded-[20px] border-2 p-4 sm:p-5 shadow-[0_8px_24px_rgba(0,0,0,0.35)] ${
        isCorrect
          ? 'border-[#5CD68D] bg-[#5CD68D]/15 text-[#FFF8EC]'
          : 'animate-shake border-[#FF6B6B] bg-[#FF6B6B]/15 text-[#FFF8EC]'
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          {isCorrect ? (
            <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-[#5CD68D]" strokeWidth={2} />
          ) : (
            <AlertCircle className="mt-0.5 h-7 w-7 shrink-0 text-[#FF6B6B]" strokeWidth={2} />
          )}
          <div>
            <p className="font-cairo text-lg font-bold">
              {isCorrect ? 'أحسنتِ الاختيار!' : 'لنتأمل معًا'}
            </p>
            <p className="mt-1 text-base leading-relaxed text-[#FFF8EC]/95">{message}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onNext}
          className="btn-game btn-primary shrink-0 px-7 text-base"
        >
          {nextLabel}
        </button>
      </div>
    </div>
  );
};
