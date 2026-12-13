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
      className={`animate-screen mt-4 rounded-[20px] border-2 p-4 sm:p-5 shadow-md ${
        isCorrect
          ? 'border-[#10B981] bg-[#ECFDF5] text-[#065F46]'
          : 'animate-shake border-[#F43F5E] bg-[#FFF1F2] text-[#881337]'
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          {isCorrect ? (
            <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-[#059669]" strokeWidth={2} />
          ) : (
            <AlertCircle className="mt-0.5 h-7 w-7 shrink-0 text-[#E11D48]" strokeWidth={2} />
          )}
          <div>
            <p className="font-cairo text-lg font-bold">
              {isCorrect ? 'أحسنتِ الاختيار!' : 'لنتأمل معًا'}
            </p>
            <p className="mt-1 text-base leading-relaxed opacity-95">{message}</p>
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
