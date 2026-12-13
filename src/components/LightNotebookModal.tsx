import React, { useState } from 'react';
import { BookMarked, CheckCircle2, Plus, Trash2, X } from 'lucide-react';
import { NOTEBOOK_PRESET_CHALLENGES } from '../data/questions';
import type { NotebookEntry } from '../types/game';

interface LightNotebookModalProps {
  entries: NotebookEntry[];
  onAddEntry: (title: string, category: string) => void;
  onToggleEntry: (id: string) => void;
  onRemoveEntry: (id: string) => void;
  onClose: () => void;
}

export const LightNotebookModal: React.FC<LightNotebookModalProps> = ({
  entries,
  onAddEntry,
  onToggleEntry,
  onRemoveEntry,
  onClose,
}) => {
  const [customText, setCustomText] = useState('');
  const [customCategory, setCustomCategory] = useState('الأمانة');

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customText.trim();
    if (!trimmed) return;
    onAddEntry(trimmed, customCategory);
    setCustomText('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1030]/85 p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notebook-title"
    >
      <div className="animate-screen card-surface relative my-auto w-full max-w-2xl p-5 sm:p-7">
        <button
          type="button"
          onClick={onClose}
          className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#2E3670] text-[#FFF8EC] hover:border-[#FFC857]"
          aria-label="إغلاق"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <BookMarked className="h-6 w-6 text-[#FFC857]" strokeWidth={2} />
          <h2 id="notebook-title" className="font-cairo text-2xl font-extrabold text-[#FFC857]">
            دفتر النور — تحدي الأسبوع
          </h2>
        </div>
        <p className="mt-2 text-base text-[#FFF8EC]/85">
          اختاري عملًا واقعيًا تطبقينه هذا الأسبوع في بيتك أو مدرستك، ثم سجّلي إنجازه ليضيء أثركِ الحقيقي.
        </p>

        {/* Preset challenges */}
        <div className="mt-5">
          <p className="font-cairo text-sm font-bold text-[#2EC4B6]">تحديات مقترحة:</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {NOTEBOOK_PRESET_CHALLENGES.map((preset) => {
              const alreadyAdded = entries.some((e) => e.title === preset.title);
              return (
                <button
                  key={preset.id}
                  type="button"
                  disabled={alreadyAdded}
                  onClick={() => onAddEntry(preset.title, preset.category)}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#2E3670] bg-[#0B1030]/55 px-3.5 py-2.5 text-right text-sm transition hover:border-[#FFC857] disabled:opacity-45"
                >
                  <span className="leading-snug">{preset.title}</span>
                  <span className="shrink-0 font-cairo text-xs font-bold text-[#FFC857]">
                    {alreadyAdded ? 'مضاف' : '+ أضيفي'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom challenge */}
        <form onSubmit={handleAddCustom} className="mt-5 flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            placeholder="أو اكتبي تحديًا واقعيًا من اختيارك..."
            className="min-h-[48px] flex-1 rounded-xl border border-[#2E3670] bg-[#0B1030]/75 px-4 text-base text-[#FFF8EC] placeholder:text-[#FFF8EC]/45 focus:border-[#FFC857] focus:outline-none"
          />
          <select
            value={customCategory}
            onChange={(e) => setCustomCategory(e.target.value)}
            aria-label="الخلق"
            className="min-h-[48px] rounded-xl border border-[#2E3670] bg-[#0B1030]/75 px-3 font-cairo text-sm text-[#FFF8EC] focus:border-[#FFC857] focus:outline-none"
          >
            <option value="الأمانة">الأمانة</option>
            <option value="الصدق">الصدق</option>
            <option value="الكلام الطيب">الكلام الطيب</option>
            <option value="الاحترام">الاحترام</option>
            <option value="التسامح">التسامح</option>
            <option value="حسن الخلق">حسن الخلق</option>
          </select>
          <button type="submit" className="btn-game btn-primary px-5 text-sm flex items-center justify-center gap-1.5">
            <Plus className="h-4 w-4" />
            <span>إضافة</span>
          </button>
        </form>

        {/* Saved entries */}
        <div className="mt-6 space-y-2.5 max-h-60 overflow-y-auto pl-1">
          {entries.length === 0 ? (
            <p className="rounded-xl border border-dashed border-[#2E3670] p-4 text-center text-sm text-[#FFF8EC]/70">
              دفتركِ ينتظر أول خطوة نور هذا الأسبوع.
            </p>
          ) : (
            entries.map((entry) => (
              <div
                key={entry.id}
                className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 ${
                  entry.completed
                    ? 'border-[#5CD68D]/60 bg-[#5CD68D]/10'
                    : 'border-[#2E3670] bg-[#0B1030]/50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onToggleEntry(entry.id)}
                  className="flex flex-1 items-center gap-3 text-right"
                >
                  <CheckCircle2
                    className={`h-6 w-6 shrink-0 ${
                      entry.completed ? 'text-[#5CD68D] fill-[#5CD68D]/20' : 'text-[#FFF8EC]/35'
                    }`}
                  />
                  <div>
                    <p className={`text-base font-medium ${entry.completed ? 'line-through opacity-80' : ''}`}>
                      {entry.title}
                    </p>
                    <p className="text-xs text-[#FFC857]">
                      {entry.category} · {new Date(entry.dateISO).toLocaleDateString('ar-SA')}
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveEntry(entry.id)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#FFF8EC]/60 hover:bg-[#FF6B6B]/20 hover:text-[#FF6B6B]"
                  aria-label="حذف"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
