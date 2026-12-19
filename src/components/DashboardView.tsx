import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  Download,
  Plus,
  Printer,
  Sparkles,
  Upload,
} from 'lucide-react';
import { AppLabels } from '../lib/i18n';
import {
  ListSectionId,
  PortfolioState,
  SectionDefinition,
  SectionId,
} from '../types/portfolio';

interface DashboardViewProps {
  state: PortfolioState;
  labels: AppLabels;
  sections: SectionDefinition[];
  completion: {
    completedCount: number;
    totalCount: number;
    percentage: number;
    sectionStatus: Record<string, boolean>;
  };
  onNavigate: (section: SectionId) => void;
  onQuickAdd: () => void;
  onPrintFull: () => void;
  onExport: () => void;
  onTriggerImport: () => void;
}

const BANNER_SRC = '/src/assets/images/cover_geometric_banner_1797705705296.jpg';

export function DashboardView({
  state,
  labels,
  sections,
  completion,
  onNavigate,
  onQuickAdd,
  onPrintFull,
  onExport,
  onTriggerImport,
}: DashboardViewProps) {
  const certificatesCount = state.sections.certificates.length;
  const totalTrainingHours = state.sections.certificates.reduce((sum, item) => {
    const num = Number(item.hours);
    return sum + (Number.isFinite(num) && num > 0 ? num : 0);
  }, 0);
  const lessonsCount = state.sections.lessons.length;
  const activitiesCount = state.sections.activities.length;

  const displayName = state.cover.name.trim() || state.profile.fullName.trim() || labels.fullNameFallback;
  const displaySubject =
    state.cover.subject.trim() || state.profile.specialization.trim() || labels.subjectFallback;
  const displaySchool =
    state.cover.school.trim() || state.profile.school.trim() || labels.schoolFallback;
  const displayYear = state.cover.schoolYear.trim() || labels.yearFallback;

  const hasCustomName = Boolean(state.cover.name.trim() || state.profile.fullName.trim());

  return (
    <div className="space-y-8 animate-panel">
      {/* Executive Royal Blue & Gold Hero Banner */}
      <section className="relative rounded-3xl overflow-hidden bg-[#172554] text-white shadow-[0_20px_50px_-24px_rgba(15,26,58,0.45)]">
        <img
          src={BANNER_SRC}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#0F1A3A]/90 via-[#172554]/82 to-[#172554]/72"
        />

        <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-11 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#E9D8B0] mb-2">
              {labels.dashboardGreeting}
            </p>
            <h1
              className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl leading-snug mb-3"
              style={{ textWrap: 'balance' }}
            >
              {hasCustomName ? displayName : labels.appTitle}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-5">
              {completion.completedCount === 0
                ? labels.emptyDashboardPrompt
                : labels.dashboardHeroPhrase}
            </p>

            {/* Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#F5EFE0]">
              <span>{displaySubject}</span>
              <span aria-hidden="true" className="text-[#C5A059]">
                ·
              </span>
              <span>{displaySchool}</span>
              <span aria-hidden="true" className="text-[#C5A059]">
                ·
              </span>
              <span className="tabular-nums">{displayYear}</span>
            </div>
            <p className="mt-4 text-xs text-[#E9D8B0]/90">{labels.privacyNoticeShort}</p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('cover')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/18 border border-[#E9D8B0]/40 text-sm font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              {labels.coverFormTitle}
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Primary Action Toolbar */}
      <section className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onQuickAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          {labels.quickAdd}
        </button>

        <button
          type="button"
          onClick={onPrintFull}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-[#0F1A3A] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Printer className="w-4 h-4 text-[#1E3A8A]" />
          {labels.printFull}
        </button>

        <button
          type="button"
          onClick={onExport}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-[#0F1A3A] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4 text-[#9E7C38]" />
          {labels.exportData}
        </button>

        <button
          type="button"
          onClick={onTriggerImport}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-[#0F1A3A] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Upload className="w-4 h-4 text-[#9E7C38]" />
          {labels.importData}
        </button>
      </section>

      {/* 4 Auto-Updating KPI Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('certificates')}
          className="text-right bg-white rounded-2xl border border-slate-200/80 hover:border-[#C5A059] p-5 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-500">{labels.statsCertificates}</span>
            <Award className="w-5 h-5 text-[#9E7C38]" />
          </div>
          <p className="font-display font-extrabold text-3xl text-[#0F1A3A] tabular-nums mb-1">
            {certificatesCount}
          </p>
          <p className="text-xs text-slate-500 tabular-nums">
            {labels.trainingHoursLabel}: {totalTrainingHours} ساعة
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('lessons')}
          className="text-right bg-white rounded-2xl border border-slate-200/80 hover:border-[#C5A059] p-5 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-500">{labels.statsLessons}</span>
            <BookOpen className="w-5 h-5 text-[#1E3A8A]" />
          </div>
          <p className="font-display font-extrabold text-3xl text-[#0F1A3A] tabular-nums mb-1">
            {lessonsCount}
          </p>
          <p className="text-xs text-slate-500">نموذج تحضير موثّق</p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('activities')}
          className="text-right bg-white rounded-2xl border border-slate-200/80 hover:border-[#C5A059] p-5 transition-colors cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-500">{labels.statsActivities}</span>
            <Sparkles className="w-5 h-5 text-[#9E7C38]" />
          </div>
          <p className="font-display font-extrabold text-3xl text-[#0F1A3A] tabular-nums mb-1">
            {activitiesCount}
          </p>
          <p className="text-xs text-slate-500">أعمال الطلبة والمبادرات</p>
        </button>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-500">{labels.statsCompletion}</span>
            <CheckCircle2 className="w-5 h-5 text-[#1E3A8A]" />
          </div>
          <p className="font-display font-extrabold text-3xl text-[#1E3A8A] tabular-nums mb-1">
            {completion.percentage}%
          </p>
          <p className="text-xs text-slate-500 tabular-nums">
            {completion.completedCount} من {completion.totalCount} قسمًا
          </p>
        </div>
      </section>

      {/* Completion Progress Bar */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div>
            <h2 className="font-display font-bold text-lg text-[#0F1A3A]">
              {labels.progressTitle}
            </h2>
            <p className="text-sm text-slate-500">
              {labels.progressSubtitle(completion.completedCount, completion.totalCount)}
            </p>
          </div>
          <span className="font-display font-extrabold text-2xl text-[#1E3A8A] tabular-nums">
            {completion.percentage}%
          </span>
        </div>

        <div
          className="w-full h-3 rounded-full bg-slate-100 overflow-hidden"
          role="progressbar"
          aria-valuenow={completion.percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={labels.progressTitle}
        >
          <div
            className="h-full rounded-full bg-gradient-to-l from-[#C5A059] via-[#1E3A8A] to-[#172554] transition-all duration-500"
            style={{ width: `${completion.percentage}%` }}
          />
        </div>
      </section>

      {/* Complete Index of the 13 Sections */}
      <section className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100">
          <h2 className="font-display font-bold text-lg text-[#0F1A3A]">
            {labels.sectionsIndexTitle}
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">{labels.sectionsIndexDesc}</p>
        </div>

        <div className="divide-y divide-slate-100">
          {sections.map((section) => {
            const isComplete = Boolean(completion.sectionStatus[section.id]);
            const count =
              section.id === 'cover'
                ? null
                : state.sections[section.id as ListSectionId]?.length ?? 0;

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onNavigate(section.id)}
                className="w-full px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors text-right cursor-pointer group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-display font-bold text-sm text-[#9E7C38] tabular-nums w-7 shrink-0">
                    {section.number}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-sm sm:text-base text-[#0F1A3A] group-hover:text-[#1E3A8A] transition-colors truncate">
                      {section.title}
                    </p>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {section.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0 text-xs">
                  {count !== null && (
                    <span className="hidden sm:inline text-slate-500 tabular-nums">
                      {labels.recordsCount(count)}
                    </span>
                  )}
                  <span
                    className={`inline-flex items-center gap-1.5 font-semibold whitespace-nowrap ${
                      isComplete ? 'text-[#1E3A8A]' : 'text-slate-400'
                    }`}
                  >
                    {isComplete ? (
                      <CheckCircle2 className="w-4 h-4 text-[#9E7C38]" />
                    ) : (
                      <Circle className="w-4 h-4" />
                    )}
                    <span className="hidden md:inline">
                      {isComplete ? labels.sectionCompleted : labels.sectionNeedsData}
                    </span>
                  </span>
                  <ArrowLeft className="w-4 h-4 text-slate-300 group-hover:text-[#1E3A8A] transition-colors" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
