import {
  Award,
  BookOpen,
  CalendarRange,
  Check,
  ClipboardCheck,
  Compass,
  Eye,
  FileBadge2,
  FolderArchive,
  Info,
  LayoutDashboard,
  Lightbulb,
  MessageSquareText,
  Sparkles,
  UserSquare2,
  X,
} from 'lucide-react';
import { AppLabels } from '../lib/i18n';
import { ListSectionId, PortfolioState, SectionDefinition, SectionId } from '../types/portfolio';

interface SidebarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  sections: SectionDefinition[];
  labels: AppLabels;
  state: PortfolioState;
  completionStatus: Record<string, boolean>;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const EMBLEM_SRC = '/src/assets/images/portfolio_academic_emblem_1797705705396.jpg';

const SECTION_ICONS: Record<Exclude<SectionId, 'dashboard' | 'about'>, typeof Award> = {
  cover: FileBadge2,
  profile: UserSquare2,
  vision: Compass,
  plans: CalendarRange,
  lessons: BookOpen,
  certificates: Award,
  activities: Sparkles,
  assessments: ClipboardCheck,
  visits: Eye,
  achievements: FolderArchive,
  communication: MessageSquareText,
  evidences: FileBadge2,
  reflection: Lightbulb,
};

export function Sidebar({
  activeSection,
  onSelectSection,
  sections,
  labels,
  state,
  completionStatus,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const handleSelect = (id: SectionId) => {
    onSelectSection(id);
    onCloseMobile();
  };

  const formattedSavedTime = state.lastSavedAt
    ? new Date(state.lastSavedAt).toLocaleTimeString('ar-SA-u-nu-latn', {
        hour: '2-digit',
        minute: '2-digit',
      })
    : '';

  const content = (
    <div className="flex flex-col h-full bg-white border-l border-slate-200/80">
      {/* Brand Header */}
      <div className="px-5 pt-5 pb-4 border-b border-slate-100 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="flex items-center gap-3 text-right min-w-0 cursor-pointer"
        >
          <div className="w-10 h-10 shrink-0 rounded-xl border border-[#E9D8B0] bg-white p-1 flex items-center justify-center">
            <img
              src={EMBLEM_SRC}
              alt={labels.appTitle}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </div>
          <div className="min-w-0">
            <p className="font-display font-bold text-[#0F1A3A] text-sm truncate">
              {labels.appTitle}
            </p>
            <p className="text-xs text-[#9E7C38] truncate">
              {state.cover.schoolYear || labels.yearFallback}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label={labels.close}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            activeSection === 'dashboard'
              ? 'bg-[#1E3A8A] text-white'
              : 'text-slate-700 hover:bg-slate-100/80 hover:text-[#0F1A3A]'
          }`}
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span className="truncate">{labels.dashboardTitle}</span>
          </span>
        </button>

        <div className="pt-3 pb-1.5 px-3 flex items-center justify-between text-[11px] font-medium text-slate-400">
          <span>أقسام ملف الإنجاز</span>
          <span className="tabular-nums">13 قسمًا</span>
        </div>

        {sections.map((section) => {
          if (section.id === 'about') return null;
          const Icon = SECTION_ICONS[section.id];
          const isActive = activeSection === section.id;
          const isComplete = Boolean(completionStatus[section.id]);
          const count =
            section.id === 'cover'
              ? null
              : state.sections[section.id as ListSectionId]?.length ?? 0;

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => handleSelect(section.id)}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-[13px] transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#1E3A8A] text-white font-semibold'
                  : 'text-slate-700 hover:bg-slate-100/80 hover:text-[#0F1A3A] font-medium'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`text-[11px] tabular-nums shrink-0 w-5 ${
                    isActive ? 'text-[#E9D8B0]' : 'text-slate-400'
                  }`}
                >
                  {section.number}
                </span>
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-white' : 'text-slate-400'
                  }`}
                />
                <span className="truncate">{section.shortTitle}</span>
              </span>

              <span className="flex items-center gap-1.5 shrink-0">
                {count !== null && count > 0 && (
                  <span
                    className={`text-[11px] tabular-nums ${
                      isActive ? 'text-[#E9D8B0]' : 'text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                )}
                {isComplete && (
                  <Check
                    className={`w-3.5 h-3.5 ${
                      isActive ? 'text-[#E9D8B0]' : 'text-[#9E7C38]'
                    }`}
                    aria-label={labels.sectionCompleted}
                  />
                )}
              </span>
            </button>
          );
        })}

        <div className="pt-3 mt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => handleSelect('about')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13px] transition-colors cursor-pointer whitespace-nowrap ${
              activeSection === 'about'
                ? 'bg-[#1E3A8A] text-white font-semibold'
                : 'text-slate-700 hover:bg-slate-100/80 hover:text-[#0F1A3A] font-medium'
            }`}
          >
            <Info
              className={`w-4 h-4 shrink-0 ${
                activeSection === 'about' ? 'text-white' : 'text-[#9E7C38]'
              }`}
            />
            <span className="truncate">{labels.aboutNavTitle}</span>
          </button>
        </div>
      </nav>

      {/* Auto-save Footer */}
      <div className="px-4 py-3.5 border-t border-slate-100 bg-[#FAFBFD] flex items-center justify-between text-xs text-slate-500">
        <span>{labels.autoSavedLabel}</span>
        {formattedSavedTime && <span className="tabular-nums">{formattedSavedTime}</span>}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-[276px] shrink-0 sticky top-0 h-screen no-print">
        {content}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden no-print flex">
          <div
            className="fixed inset-0 bg-[#0F1A3A]/40 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[85vw] max-w-[310px] h-full shadow-2xl">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
