import React, { useRef } from 'react';
import { ImagePlus, Printer, Trash2 } from 'lucide-react';
import { AppLabels, DEVELOPER_INFO } from '../lib/i18n';
import { compressImageFile } from '../lib/storage';
import { CoverData } from '../types/portfolio';

interface CoverSectionProps {
  cover: CoverData;
  labels: AppLabels;
  onUpdate: (updates: Partial<CoverData>, marksVisionCustomized?: boolean) => void;
  onPrintCover: () => void;
  onImageError: () => void;
}

const DEFAULT_EMBLEM = '/src/assets/images/portfolio_academic_emblem_1797705705396.jpg';

export function CoverSection({
  cover,
  labels,
  onUpdate,
  onPrintCover,
  onImageError,
}: CoverSectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleEmblemUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, 700, 0.85);
      onUpdate({ customEmblem: compressed });
    } catch {
      onImageError();
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const emblemSrc = cover.customEmblem || DEFAULT_EMBLEM;

  return (
    <div className="space-y-6 animate-panel">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#9E7C38] tabular-nums mb-1">01 · {labels.appTitle}</p>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F1A3A]">
            غلاف ملف الإنجاز
          </h1>
          <p className="text-sm text-slate-500 mt-1">{labels.coverFormDesc}</p>
        </div>

        <button
          type="button"
          onClick={onPrintCover}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Printer className="w-4 h-4" />
          {labels.printCover}
        </button>
      </div>

      {/* Split Layout: Form + Live A4 Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Editable Cover Form */}
        <div className="xl:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-6 space-y-5">
          <div className="pb-4 border-b border-slate-100">
            <h2 className="font-display font-bold text-lg text-[#0F1A3A]">
              {labels.coverFormTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              تُحفظ كافة التعديلات تلقائيًا وتظهر مباشرة في معاينة الغلاف وفي طباعة الملف كاملًا.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="cover-name" className="block text-sm font-semibold text-[#0F1A3A] mb-1.5">
                {labels.nameLabel}
              </label>
              <input
                id="cover-name"
                type="text"
                value={cover.name}
                placeholder={`أدخل ${labels.nameLabel} الثلاثي أو الرباعي`}
                onChange={(e) => onUpdate({ name: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1A3A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="cover-email" className="block text-sm font-semibold text-[#0F1A3A] mb-1.5">
                {labels.teacherEmailLabel}
              </label>
              <input
                id="cover-email"
                type="email"
                dir="ltr"
                value={cover.email}
                placeholder="name@school.edu"
                onChange={(e) => onUpdate({ email: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-right text-[#0F1A3A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>

            <div>
              <label htmlFor="cover-subject" className="block text-sm font-semibold text-[#0F1A3A] mb-1.5">
                {labels.subjectLabel}
              </label>
              <input
                id="cover-subject"
                type="text"
                value={cover.subject}
                placeholder="مثال: الرياضيات / اللغة العربية"
                onChange={(e) => onUpdate({ subject: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1A3A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>

            <div>
              <label htmlFor="cover-year" className="block text-sm font-semibold text-[#0F1A3A] mb-1.5">
                {labels.yearLabel}
              </label>
              <input
                id="cover-year"
                type="text"
                value={cover.schoolYear}
                placeholder="مثال: 1447 / 1448 هـ"
                onChange={(e) => onUpdate({ schoolYear: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1A3A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15 tabular-nums"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="cover-school" className="block text-sm font-semibold text-[#0F1A3A] mb-1.5">
                {labels.schoolLabel}
              </label>
              <input
                id="cover-school"
                type="text"
                value={cover.school}
                placeholder="أدخل اسم المدرسة"
                onChange={(e) => onUpdate({ school: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1A3A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>

            <div>
              <label htmlFor="cover-office" className="block text-sm font-semibold text-[#0F1A3A] mb-1.5">
                {labels.officeLabel}
              </label>
              <input
                id="cover-office"
                type="text"
                value={cover.educationOffice}
                placeholder="أدخل مكتب التعليم أو الإدارة"
                onChange={(e) => onUpdate({ educationOffice: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1A3A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>

            <div>
              <label htmlFor="cover-principal" className="block text-sm font-semibold text-[#0F1A3A] mb-1.5">
                {labels.principalLabel}
              </label>
              <input
                id="cover-principal"
                type="text"
                value={cover.principalName}
                placeholder="اختياري للاعتماد في أسفل الغلاف"
                onChange={(e) => onUpdate({ principalName: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1A3A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="cover-vision" className="block text-sm font-semibold text-[#0F1A3A] mb-1.5">
                {labels.visionLabel}
              </label>
              <textarea
                id="cover-vision"
                rows={4}
                value={cover.vision}
                placeholder="اكتب عبارة الرؤية التي ستظهر في واجهة الغلاف..."
                onChange={(e) => onUpdate({ vision: e.target.value }, true)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1A3A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15 leading-relaxed"
              />
            </div>

            <div className="sm:col-span-2 pt-2">
              <span className="block text-sm font-semibold text-[#0F1A3A] mb-2">
                شعار الغلاف أو شعار المدرسة (اختياري)
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleEmblemUpload}
                className="hidden"
              />
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-[#FAFBFD] hover:bg-slate-100 text-xs font-semibold text-[#0F1A3A] transition-colors cursor-pointer"
                >
                  <ImagePlus className="w-4 h-4 text-[#9E7C38]" />
                  {cover.customEmblem ? 'تغيير الشعار المخصص' : 'رفع شعار المدرسة'}
                </button>
                {cover.customEmblem && (
                  <button
                    type="button"
                    onClick={() => onUpdate({ customEmblem: undefined })}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    العودة للشعار الافتراضي
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Live Single-Page A4 Cover Preview */}
        <div className="xl:col-span-6 space-y-2.5">
          <p className="text-xs font-medium text-slate-500">{labels.coverPreviewBadge}</p>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_20px_50px_-24px_rgba(15,26,58,0.2)] p-4 sm:p-6">
            <div className="aspect-[210/297] w-full bg-white border-2 border-[#1E3A8A] p-2.5 relative flex flex-col">
              <div className="flex-1 border border-[#C5A059] px-5 py-6 sm:px-8 sm:py-8 flex flex-col items-center justify-between text-center">
                {/* Top School & Office */}
                <div className="w-full space-y-1">
                  <p className="text-[11px] sm:text-xs font-semibold text-[#9E7C38]">
                    {cover.educationOffice || labels.officeFallback}
                  </p>
                  <p className="font-display font-bold text-xs sm:text-sm text-[#172554]">
                    {cover.school || labels.schoolFallback}
                  </p>
                  <div className="mx-auto mt-3 w-20 h-px bg-gradient-to-l from-transparent via-[#C5A059] to-transparent" />
                </div>

                {/* Center Emblem & Title */}
                <div className="my-auto py-4 flex flex-col items-center">
                  <div className="w-20 h-20 sm:w-28 sm:h-28 mb-4 flex items-center justify-center">
                    <img
                      src={emblemSrc}
                      alt="شعار الغلاف"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#9E7C38] font-medium mb-1">
                    {labels.coverGreetingLine}
                  </p>
                  <h3 className="font-display font-extrabold text-xl sm:text-3xl text-[#172554] leading-tight mb-3">
                    {labels.appTitle}
                  </h3>
                  <div className="w-28 h-0.5 bg-[#C5A059] mb-4" />
                  <p className="font-display font-bold text-base sm:text-xl text-[#0F1A3A] mb-1">
                    {cover.name || labels.fullNameFallback}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    {cover.subject || labels.subjectFallback} ·{' '}
                    <span className="tabular-nums">{cover.schoolYear || labels.yearFallback}</span>
                  </p>
                  {cover.email && (
                    <p dir="ltr" className="text-[11px] sm:text-xs text-slate-500 mt-1">
                      {cover.email}
                    </p>
                  )}

                  {cover.vision && (
                    <p className="mt-5 max-w-sm text-[11px] sm:text-xs text-slate-600 leading-relaxed border-t border-b border-[#E9D8B0] py-3">
                      {cover.vision}
                    </p>
                  )}
                </div>

                {/* Bottom Signatures */}
                <div className="w-full space-y-3">
                  <div className="w-full pt-4 border-t border-slate-200 grid grid-cols-2 gap-4 text-[10px] sm:text-xs">
                    <div className="space-y-4">
                      <p className="font-display font-bold text-[#172554]">
                        {labels.teacherSignature}
                      </p>
                      <p className="text-slate-400 border-t border-dashed border-slate-300 pt-1.5">
                        {cover.name || '................................'}
                      </p>
                    </div>
                    <div className="space-y-4">
                      <p className="font-display font-bold text-[#172554]">
                        {labels.principalApproval}
                      </p>
                      <p className="text-slate-400 border-t border-dashed border-slate-300 pt-1.5">
                        {cover.principalName || '................................'}
                      </p>
                    </div>
                  </div>
                  <p className="text-[10px] text-[#9E7C38] font-medium pt-1">
                    {DEVELOPER_INFO.coverCreditText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
