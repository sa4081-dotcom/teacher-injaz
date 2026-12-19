import React, { useEffect, useRef, useState } from 'react';
import { ImagePlus, Trash2, X } from 'lucide-react';
import { AppLabels } from '../lib/i18n';
import { compressImageFile, generateId } from '../lib/storage';
import { PortfolioEntry, SectionDefinition } from '../types/portfolio';

interface ItemModalProps {
  open: boolean;
  section: SectionDefinition;
  initialEntry: PortfolioEntry | null;
  labels: AppLabels;
  onSave: (entry: PortfolioEntry, isEdit: boolean) => void;
  onClose: () => void;
  onImageError: () => void;
}

export function ItemModal({
  open,
  section,
  initialEntry,
  labels,
  onSave,
  onClose,
  onImageError,
}: ItemModalProps) {
  const [formValues, setFormValues] = useState<Partial<PortfolioEntry>>({});
  const [errorMsg, setErrorMsg] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      if (initialEntry) {
        setFormValues({ ...initialEntry });
      } else {
        const defaults: Partial<PortfolioEntry> = {
          date: new Date().toISOString().slice(0, 10),
        };
        for (const f of section.fields) {
          if (f.type === 'select' && f.options && f.options.length > 0 && !defaults[f.key]) {
            (defaults as Record<string, unknown>)[f.key] = f.options[0];
          }
        }
        setFormValues(defaults);
      }
      setErrorMsg('');
    }
  }, [open, initialEntry, section]);

  if (!open) return null;

  const isEdit = Boolean(initialEntry);

  const handleChange = (key: keyof PortfolioEntry, value: string | number | undefined) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleImagePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const compressed = await compressImageFile(file);
      handleChange('image', compressed);
    } catch {
      onImageError();
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    for (const field of section.fields) {
      if (field.required) {
        const val = formValues[field.key];
        if (val === undefined || val === null || String(val).trim() === '') {
          setErrorMsg(`يرجى تعبئة حقل "${field.label}" قبل الحفظ.`);
          return;
        }
      }
    }

    const now = Date.now();
    const entry: PortfolioEntry = {
      ...(formValues as PortfolioEntry),
      id: initialEntry?.id || generateId(),
      title: String(formValues.title || '').trim(),
      createdAt: initialEntry?.createdAt || now,
      updatedAt: now,
    };
    onSave(entry, isEdit);
  };

  return (
    <div
      className="fixed inset-0 z-[65] flex items-center justify-center p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#0F1A3A]/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden animate-panel max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#9E7C38] tabular-nums mb-0.5">
              {section.number} · {section.shortTitle}
            </p>
            <h2 id="item-modal-title" className="font-display font-bold text-lg text-[#0F1A3A]">
              {isEdit ? `تعديل سجل في ${section.shortTitle}` : section.addButtonLabel}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={labels.close}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
          <div className="px-6 py-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
            {errorMsg && (
              <div className="sm:col-span-2 px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800 font-medium">
                {errorMsg}
              </div>
            )}

            {section.fields.map((field) => {
              const value = formValues[field.key];
              const colSpan = field.fullWidth ? 'sm:col-span-2' : 'sm:col-span-1';

              if (field.type === 'image') {
                const imgSrc = typeof value === 'string' ? value : '';
                return (
                  <div key={field.key} className={colSpan}>
                    <label className="block text-sm font-semibold text-[#0F1A3A] mb-2">
                      {field.label}
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImagePick}
                      className="hidden"
                    />
                    {imgSrc ? (
                      <div className="rounded-xl border border-slate-200 bg-[#FAFBFD] p-3 flex flex-col sm:flex-row items-center gap-4">
                        <img
                          src={imgSrc}
                          alt={field.label}
                          className="w-full sm:w-36 h-28 object-cover rounded-lg border border-slate-200 bg-white shrink-0"
                        />
                        <div className="flex flex-wrap items-center gap-2.5 flex-1 justify-center sm:justify-start">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1E3A8A] text-white text-xs font-semibold hover:bg-[#172554] transition-colors cursor-pointer"
                          >
                            <ImagePlus className="w-4 h-4" />
                            {labels.changeImage}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleChange('image', undefined)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold hover:bg-rose-100 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                            {labels.removeImage}
                          </button>
                          <p className="w-full text-[11px] text-slate-500 text-center sm:text-right">
                            {labels.imageHint}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploading}
                        className="w-full rounded-xl border border-dashed border-slate-300 hover:border-[#1E3A8A] bg-[#FAFBFD] hover:bg-[#F4F7FC] px-4 py-6 flex flex-col items-center justify-center gap-2 text-center transition-colors cursor-pointer"
                      >
                        <ImagePlus className="w-7 h-7 text-[#9E7C38]" />
                        <span className="text-sm font-semibold text-[#0F1A3A]">
                          {uploading ? 'جارٍ معالجة الصورة...' : labels.uploadImage}
                        </span>
                        <span className="text-xs text-slate-500">{labels.imageHint}</span>
                      </button>
                    )}
                  </div>
                );
              }

              if (field.type === 'textarea') {
                return (
                  <div key={field.key} className={colSpan}>
                    <label
                      htmlFor={`field-${field.key}`}
                      className="block text-sm font-semibold text-[#0F1A3A] mb-1.5"
                    >
                      {field.label}
                      {field.required && <span className="text-rose-600 mr-1">*</span>}
                    </label>
                    <textarea
                      id={`field-${field.key}`}
                      rows={3}
                      value={typeof value === 'string' || typeof value === 'number' ? String(value) : ''}
                      placeholder={field.placeholder}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1A3A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15 resize-y leading-relaxed"
                    />
                  </div>
                );
              }

              if (field.type === 'select') {
                return (
                  <div key={field.key} className={colSpan}>
                    <label
                      htmlFor={`field-${field.key}`}
                      className="block text-sm font-semibold text-[#0F1A3A] mb-1.5"
                    >
                      {field.label}
                      {field.required && <span className="text-rose-600 mr-1">*</span>}
                    </label>
                    <select
                      id={`field-${field.key}`}
                      value={typeof value === 'string' ? value : ''}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1A3A] focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
                    >
                      {field.options?.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              }

              return (
                <div key={field.key} className={colSpan}>
                  <label
                    htmlFor={`field-${field.key}`}
                    className="block text-sm font-semibold text-[#0F1A3A] mb-1.5"
                  >
                    {field.label}
                    {field.required && <span className="text-rose-600 mr-1">*</span>}
                  </label>
                  <input
                    id={`field-${field.key}`}
                    type={field.type}
                    min={field.min}
                    max={field.max}
                    value={typeof value === 'string' || typeof value === 'number' ? String(value) : ''}
                    placeholder={field.placeholder}
                    onChange={(e) =>
                      handleChange(
                        field.key,
                        field.type === 'number' ? e.target.value : e.target.value
                      )
                    }
                    className={`w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1A3A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15 ${
                      field.type === 'number' || field.type === 'date' ? 'tabular-nums' : ''
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* Footer Buttons */}
          <div className="px-6 py-4 border-t border-slate-100 bg-[#FAFBFD] flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              {labels.cancel}
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172554] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isEdit ? labels.saveChanges : labels.save}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
