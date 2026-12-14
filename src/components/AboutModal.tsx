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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#15294B]/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-title"
    >
      <div className="animate-screen card-surface relative w-full max-w-lg p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#CBE6DF] bg-white text-[#15294B] hover:border-[#169C8D]"
          aria-label="إغلاق"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-4">
            <Logo size="md" showText={false} />
            <img
              src="/assets/aistudio/______________________________________SVG_-_PNG__1__8519d1f8.png"
              alt="شعار وزارة التعليم"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </div>
          <h2 id="about-title" className="mt-3 font-cairo text-2xl font-extrabold text-[#C87D00]">
            عن لعبة «{CREDITS.title}»
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#2D4568]">
            لعبة مغامرات تعليمية تفاعلية لطالبات المرحلتين المتوسطة والثانوية، تهدف إلى ترسيخ القيم
            الإسلامية والأخلاق الحسنة عبر ستة عشر حيًّا ومدينةً، لكل محطة أسلوب لعب مختلف وأثر يُرى في إضاءة المدينة.
          </p>

          <div className="mt-6 w-full space-y-3 rounded-2xl border border-[#CBE6DF] bg-[#F1FAF7] p-4 text-right text-base text-[#15294B]">
            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-[#0F766E] font-cairo font-bold">إعداد:</span>
              <span className="font-medium">{CREDITS.authors}</span>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-[#0F766E] font-cairo font-bold">مديرة المدرسة:</span>
              <span className="font-medium">{CREDITS.principal}</span>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-[#0F766E] font-cairo font-bold">المدرسة:</span>
              <span className="font-medium">{CREDITS.school}</span>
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
