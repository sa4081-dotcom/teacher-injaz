import { Plus, X } from 'lucide-react';
import { AppLabels } from '../lib/i18n';
import { ListSectionId, SectionDefinition } from '../types/portfolio';

interface QuickAddModalProps {
  open: boolean;
  sections: SectionDefinition[];
  labels: AppLabels;
  onSelectSection: (sectionId: ListSectionId) => void;
  onClose: () => void;
}

export function QuickAddModal({
  open,
  sections,
  labels,
  onSelectSection,
  onClose,
}: QuickAddModalProps) {
  if (!open) return null;

  const listSections = sections.filter((s) => s.id !== 'cover');

  return (
    <div
      className="fixed inset-0 z-[65] flex items-center justify-center p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-add-title"
    >
      <div
        className="fixed inset-0 bg-[#0F1A3A]/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden animate-panel max-h-[88vh] flex flex-col">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between gap-4">
          <div>
            <h2 id="quick-add-title" className="font-display font-bold text-lg text-[#0F1A3A]">
              {labels.quickAddTitle}
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">{labels.quickAddSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={labels.close}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
          {listSections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => onSelectSection(section.id as ListSectionId)}
              className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border border-slate-200 hover:border-[#1E3A8A] hover:bg-[#F4F7FC] text-right transition-colors cursor-pointer group"
            >
              <div className="min-w-0">
                <span className="text-[11px] font-semibold text-[#9E7C38] tabular-nums block">
                  {section.number}
                </span>
                <span className="font-display font-semibold text-sm text-[#0F1A3A] group-hover:text-[#1E3A8A] block truncate">
                  {section.shortTitle}
                </span>
              </div>
              <Plus className="w-4 h-4 text-slate-400 group-hover:text-[#1E3A8A] shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
