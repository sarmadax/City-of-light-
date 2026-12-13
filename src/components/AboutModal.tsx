import React from 'react';
import { X } from 'lucide-react';
import { CREDITS } from '../data/texts';
import { Logo } from './Logo';

interface AboutModalProps {
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1030]/85 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-title"
    >
      <div className="animate-screen card-surface relative w-full max-w-lg p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#2E3670] text-[#FFF8EC] hover:border-[#FFC857]"
          aria-label="إغلاق"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          <Logo size="md" showText={false} />
          <h2 id="about-title" className="mt-3 font-cairo text-2xl font-extrabold text-[#FFC857]">
            عن لعبة «{CREDITS.title}»
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#FFF8EC]/90">
            لعبة مغامرات تعليمية تفاعلية لطالبات المرحلتين المتوسطة والثانوية، تهدف إلى ترسيخ القيم
            الإسلامية والأخلاق الحسنة عبر ستة أحياء لكل حيّ أسلوب لعب مختلف وأثر يُرى في إضاءة المدينة.
          </p>

          <div className="mt-6 w-full space-y-3 rounded-2xl border border-[#2E3670] bg-[#0B1030]/60 p-4 text-right text-base">
            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-[#FFC857] font-cairo font-bold">إعداد:</span>
              <span>{CREDITS.authors}</span>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-[#FFC857] font-cairo font-bold">مديرة المدرسة:</span>
              <span>{CREDITS.principal}</span>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-[#FFC857] font-cairo font-bold">المدرسة:</span>
              <span>{CREDITS.school}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="btn-game btn-primary mt-6 w-full px-8 text-base"
          >
            العودة
          </button>
        </div>
      </div>
    </div>
  );
};
