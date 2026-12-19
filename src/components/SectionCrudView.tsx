import { useMemo, useState } from 'react';
import {
  FileText,
  Maximize2,
  Pencil,
  Plus,
  Printer,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import { AppLabels } from '../lib/i18n';
import { formatArabicDate } from '../lib/storage';
import {
  PortfolioEntry,
  ProfileData,
  SectionDefinition,
  VisionCoreData,
} from '../types/portfolio';

interface SectionCrudViewProps {
  section: SectionDefinition;
  entries: PortfolioEntry[];
  labels: AppLabels;
  profile: ProfileData;
  visionCore: VisionCoreData;
  onUpdateProfile: (updates: Partial<ProfileData>, markBioCustomized?: boolean) => void;
  onUpdateVisionCore: (updates: Partial<VisionCoreData>) => void;
  onAddNew: () => void;
  onEdit: (entry: PortfolioEntry) => void;
  onDeleteRequest: (entry: PortfolioEntry) => void;
  onPrintSection: () => void;
  onPreviewImage: (src: string, title: string) => void;
}

export function SectionCrudView({
  section,
  entries,
  labels,
  profile,
  visionCore,
  onUpdateProfile,
  onUpdateVisionCore,
  onAddNew,
  onEdit,
  onDeleteRequest,
  onPrintSection,
  onPreviewImage,
}: SectionCrudViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedDate, setSelectedDate] = useState('');

  // Reset filters when switching sections (handled naturally by React key on section.id in App.tsx)
  const availableSubjects = useMemo(() => {
    const set = new Set<string>();
    for (const item of entries) {
      if (item.subject && item.subject.trim()) {
        set.add(item.subject.trim());
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'ar'));
  }, [entries]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries
      .filter((entry) => {
        if (selectedSubject !== 'all' && (entry.subject || '').trim() !== selectedSubject) {
          return false;
        }
        if (selectedDate && entry.date !== selectedDate) {
          return false;
        }
        if (!q) return true;
        const searchable = [
          entry.title,
          entry.subject,
          entry.category,
          entry.provider,
          entry.description,
          entry.objectives,
          entry.strategy,
          entry.tools,
          entry.assessment,
          entry.outcomes,
          entry.remedialPlan,
          entry.visitor,
          entry.strengths,
          entry.recommendations,
          entry.actionTaken,
          entry.issuingBody,
          entry.feedback,
          entry.referenceNote,
          entry.wentWell,
          entry.challenges,
          entry.nextPlan,
          entry.notes,
          entry.grade,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return searchable.includes(q);
      })
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [entries, searchQuery, selectedSubject, selectedDate]);

  const hasActiveFilters = Boolean(searchQuery.trim() || selectedSubject !== 'all' || selectedDate);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedSubject('all');
    setSelectedDate('');
  };

  // Summary metrics for Certificates (total hours) and Assessments (avg success rate)
  const certHoursTotal = useMemo(() => {
    if (section.id !== 'certificates') return 0;
    return filteredEntries.reduce((sum, item) => {
      const val = Number(item.hours);
      return sum + (Number.isFinite(val) && val > 0 ? val : 0);
    }, 0);
  }, [section.id, filteredEntries]);

  const assessmentStats = useMemo(() => {
    if (section.id !== 'assessments') return null;
    const validRates = filteredEntries
      .map((item) => Number(item.successRate))
      .filter((v) => !Number.isNaN(v) && v >= 0 && v <= 100 && String(v) !== '');
    const avg =
      validRates.length > 0
        ? Math.round((validRates.reduce((a, b) => a + b, 0) / validRates.length) * 10) / 10
        : 0;
    const totalStudents = filteredEntries.reduce((sum, item) => {
      const val = Number(item.studentCount);
      return sum + (Number.isFinite(val) && val > 0 ? val : 0);
    }, 0);
    return { avg, totalStudents, ratedCount: validRates.length };
  }, [section.id, filteredEntries]);

  return (
    <div className="space-y-6 animate-panel">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#9E7C38] tabular-nums mb-1">
            {section.number} · {labels.appTitle}
          </p>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F1A3A] leading-snug">
            {section.title}
          </h1>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
            {section.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onPrintSection}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-[#0F1A3A] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4 text-[#1E3A8A]" />
            {labels.printSection}
          </button>
          <button
            type="button"
            onClick={onAddNew}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            {labels.addNew}
          </button>
        </div>
      </div>

      {/* Special Core Form for Section 02: Personal Data & CV */}
      {section.id === 'profile' && (
        <section className="bg-white rounded-2xl border border-slate-200/80 p-6">
          <div className="pb-4 mb-5 border-b border-slate-100">
            <h2 className="font-display font-bold text-lg text-[#0F1A3A]">
              {labels.profileCardTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-1">{labels.profileCardDesc}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <ProfileInput
              id="prof-fullname"
              label={labels.nameLabel}
              value={profile.fullName}
              placeholder="الاسم الكامل"
              onChange={(v) => onUpdateProfile({ fullName: v })}
            />
            <ProfileInput
              id="prof-empid"
              label={labels.employeeIdLabel}
              value={profile.employeeId}
              placeholder="اختياري"
              tabular
              onChange={(v) => onUpdateProfile({ employeeId: v })}
            />
            <ProfileInput
              id="prof-spec"
              label={labels.subjectLabel}
              value={profile.specialization}
              placeholder="التخصص الدقيق"
              onChange={(v) => onUpdateProfile({ specialization: v })}
            />
            <ProfileInput
              id="prof-degree"
              label={labels.degreeLabel}
              value={profile.degree}
              placeholder="مثال: ممارس / متقدم / خبير"
              onChange={(v) => onUpdateProfile({ degree: v })}
            />
            <ProfileInput
              id="prof-qual"
              label={labels.qualificationLabel}
              value={profile.qualification}
              placeholder="مثال: بكالوريوس / ماجستير"
              onChange={(v) => onUpdateProfile({ qualification: v })}
            />
            <ProfileInput
              id="prof-exp"
              label={labels.experienceLabel}
              value={profile.yearsOfExperience}
              placeholder="مثال: 8 سنوات"
              tabular
              onChange={(v) => onUpdateProfile({ yearsOfExperience: v })}
            />
            <ProfileInput
              id="prof-school"
              label={labels.schoolLabel}
              value={profile.school}
              placeholder="اسم المدرسة"
              onChange={(v) => onUpdateProfile({ school: v })}
            />
            <ProfileInput
              id="prof-office"
              label={labels.officeLabel}
              value={profile.educationOffice}
              placeholder="مكتب التعليم أو الإدارة"
              onChange={(v) => onUpdateProfile({ educationOffice: v })}
            />
            <ProfileInput
              id="prof-phone"
              label={labels.phoneLabel}
              value={profile.phone}
              placeholder="05XXXXXXXX"
              tabular
              onChange={(v) => onUpdateProfile({ phone: v })}
            />
            <div className="sm:col-span-2 lg:col-span-3">
              <ProfileInput
                id="prof-email"
                label={labels.emailLabel}
                value={profile.email}
                placeholder="name@school.edu"
                onChange={(v) => onUpdateProfile({ email: v })}
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <label htmlFor="prof-bio" className="block text-sm font-semibold text-[#0F1A3A] mb-1.5">
                {labels.bioLabel}
              </label>
              <textarea
                id="prof-bio"
                rows={3}
                value={profile.bio}
                onChange={(e) => onUpdateProfile({ bio: e.target.value }, true)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1A3A] focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15 leading-relaxed"
              />
            </div>
          </div>
        </section>
      )}

      {/* Special Core Form for Section 03: Vision, Mission & Values */}
      {section.id === 'vision' && (
        <section className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-5">
          <div className="pb-4 border-b border-slate-100">
            <h2 className="font-display font-bold text-lg text-[#0F1A3A]">
              {labels.visionCoreCardTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-1">{labels.visionCoreCardDesc}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label htmlFor="core-vision" className="block text-sm font-semibold text-[#0F1A3A] mb-1.5">
                {labels.visionLabel}
              </label>
              <textarea
                id="core-vision"
                rows={3}
                value={visionCore.vision}
                onChange={(e) => onUpdateVisionCore({ vision: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1A3A] focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15 leading-relaxed"
              />
            </div>
            <div>
              <label htmlFor="core-mission" className="block text-sm font-semibold text-[#0F1A3A] mb-1.5">
                {labels.missionLabel}
              </label>
              <textarea
                id="core-mission"
                rows={3}
                value={visionCore.mission}
                onChange={(e) => onUpdateVisionCore({ mission: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1A3A] focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15 leading-relaxed"
              />
            </div>
            <div className="lg:col-span-2">
              <label htmlFor="core-values" className="block text-sm font-semibold text-[#0F1A3A] mb-1.5">
                {labels.valuesLabel}
              </label>
              <input
                id="core-values"
                type="text"
                value={visionCore.values}
                onChange={(e) => onUpdateVisionCore({ values: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1A3A] focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>
          </div>
        </section>
      )}

      {/* Contextual Metric Strip for Certificates / Assessments */}
      {section.id === 'certificates' && entries.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 px-6 py-4 flex flex-wrap items-center gap-x-8 gap-y-3">
          <div>
            <p className="text-xs text-slate-500">{labels.statsCertificates}</p>
            <p className="font-display font-bold text-xl text-[#0F1A3A] tabular-nums">
              {filteredEntries.length}
            </p>
          </div>
          <div className="h-8 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />
          <div>
            <p className="text-xs text-slate-500">{labels.trainingHoursLabel}</p>
            <p className="font-display font-bold text-xl text-[#1E3A8A] tabular-nums">
              {certHoursTotal} ساعة
            </p>
          </div>
        </div>
      )}

      {assessmentStats && entries.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 px-6 py-4 flex flex-wrap items-center gap-x-8 gap-y-3">
          <div>
            <p className="text-xs text-slate-500">{labels.avgSuccessLabel}</p>
            <p className="font-display font-bold text-xl text-[#1E3A8A] tabular-nums">
              {assessmentStats.ratedCount > 0 ? `${assessmentStats.avg}%` : '—'}
            </p>
          </div>
          <div className="h-8 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />
          <div>
            <p className="text-xs text-slate-500">{labels.totalStudentsLabel}</p>
            <p className="font-display font-bold text-xl text-[#0F1A3A] tabular-nums">
              {assessmentStats.totalStudents}
            </p>
          </div>
        </div>
      )}

      {/* Search & Filter Toolbar */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col lg:flex-row lg:items-center gap-3">
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] pr-10 pl-3.5 py-2.5 text-sm text-[#0F1A3A] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {section.supportsSubjectFilter && (
            <select
              aria-label={labels.subjectLabel}
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#0F1A3A] focus:outline-none focus:bg-white focus:border-[#1E3A8A] min-w-[160px]"
            >
              <option value="all">{labels.allSubjects}</option>
              {availableSubjects.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          )}

          {section.supportsDateFilter && (
            <input
              type="date"
              aria-label={labels.allDates}
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#0F1A3A] focus:outline-none focus:bg-white focus:border-[#1E3A8A] tabular-nums"
            />
          )}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-[#1E3A8A] hover:bg-[#F4F7FC] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {labels.resetFilters}
            </button>
          )}
        </div>
      </section>

      {/* Count line */}
      {entries.length > 0 && (
        <p className="text-xs font-medium text-slate-500 tabular-nums px-1">
          {labels.itemsShown(filteredEntries.length, entries.length)}
        </p>
      )}

      {/* Entries List or Empty State */}
      {entries.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 px-6 py-14 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#F4F7FC] text-[#1E3A8A] flex items-center justify-center">
            <FileText className="w-7 h-7 stroke-[1.6]" />
          </div>
          <h3 className="font-display font-bold text-lg text-[#0F1A3A] mb-2">
            {section.emptyTitle}
          </h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto mb-6 leading-relaxed">
            {section.emptyDescription}
          </p>
          <button
            type="button"
            onClick={onAddNew}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {section.addButtonLabel}
          </button>
        </div>
      ) : filteredEntries.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 px-6 py-12 text-center">
          <h3 className="font-display font-bold text-lg text-[#0F1A3A] mb-1.5">
            {labels.noSearchResults}
          </h3>
          <p className="text-sm text-slate-500 mb-5">{labels.noSearchResultsDesc}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm font-semibold text-[#0F1A3A] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            {labels.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredEntries.map((entry) => (
            <EntryCard
              key={entry.id}
              entry={entry}
              labels={labels}
              onEdit={() => onEdit(entry)}
              onDelete={() => onDeleteRequest(entry)}
              onPreviewImage={onPreviewImage}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface ProfileInputProps {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  tabular?: boolean;
  onChange: (value: string) => void;
}

function ProfileInput({ id, label, value, placeholder, tabular, onChange }: ProfileInputProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-[#0F1A3A] mb-1.5">
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F1A3A] placeholder:text-slate-400 focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15 ${
          tabular ? 'tabular-nums' : ''
        }`}
      />
    </div>
  );
}

interface EntryCardProps {
  entry: PortfolioEntry;
  labels: AppLabels;
  onEdit: () => void;
  onDelete: () => void;
  onPreviewImage: (src: string, title: string) => void;
}

function EntryCard({ entry, labels, onEdit, onDelete, onPreviewImage }: EntryCardProps) {
  const metadataParts: string[] = [];
  if (entry.category) metadataParts.push(entry.category);
  if (entry.subject) metadataParts.push(entry.subject);
  if (entry.grade) metadataParts.push(entry.grade);
  if (entry.semester) metadataParts.push(entry.semester);
  if (entry.provider) metadataParts.push(entry.provider);
  if (entry.issuingBody) metadataParts.push(entry.issuingBody);
  if (entry.visitor) metadataParts.push(`الزائر: ${entry.visitor}`);
  if (entry.hours !== undefined && entry.hours !== '') metadataParts.push(`${entry.hours} ساعة`);
  if (entry.studentCount !== undefined && entry.studentCount !== '')
    metadataParts.push(`عدد الطلبة: ${entry.studentCount}`);
  if (entry.successRate !== undefined && entry.successRate !== '')
    metadataParts.push(`نسبة النجاح: ${entry.successRate}%`);
  if (entry.excellentCount !== undefined && entry.excellentCount !== '')
    metadataParts.push(`المتقنون: ${entry.excellentCount}`);
  if (entry.status) metadataParts.push(entry.status);
  if (entry.date) metadataParts.push(formatArabicDate(entry.date));

  const detailRows: { label: string; value: string }[] = [
    { label: 'الأهداف التعليمية', value: entry.objectives || '' },
    { label: 'الاستراتيجية المستخدمة', value: entry.strategy || '' },
    { label: 'الوسائل والأدوات', value: entry.tools || '' },
    { label: 'أساليب التقويم', value: entry.assessment || '' },
    { label: 'الوصف والتفاصيل', value: entry.description || '' },
    { label: 'الأثر والمخرجات', value: entry.outcomes || '' },
    { label: 'الخطة العلاجية والإثرائية', value: entry.remedialPlan || '' },
    { label: 'نقاط القوة', value: entry.strengths || '' },
    { label: 'التوصيات', value: entry.recommendations || '' },
    { label: 'الإجراء المتخذ', value: entry.actionTaken || '' },
    { label: 'التغذية الراجعة والنتيجة', value: entry.feedback || '' },
    { label: 'ملاحظة التوثيق', value: entry.referenceNote || '' },
    { label: 'ما الذي تم بنجاح', value: entry.wentWell || '' },
    { label: 'التحديات وفرص التحسين', value: entry.challenges || '' },
    { label: 'خطة التطوير القادمة', value: entry.nextPlan || '' },
    { label: 'ملاحظات إضافية', value: entry.notes || '' },
  ].filter((row) => row.value.trim() !== '');

  return (
    <article className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 transition-colors hover:border-slate-300">
      <div className="flex flex-col md:flex-row gap-5">
        {entry.image && (
          <button
            type="button"
            onClick={() => onPreviewImage(entry.image!, entry.title)}
            title={labels.viewFullImage}
            className="group relative w-full md:w-44 h-44 md:h-36 shrink-0 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 cursor-pointer"
          >
            <img
              src={entry.image}
              alt={entry.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-[#0F1A3A]/0 group-hover:bg-[#0F1A3A]/35 transition-colors flex items-center justify-center">
              <Maximize2 className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </span>
          </button>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-2">
            <div className="min-w-0">
              <h3 className="font-display font-bold text-lg text-[#0F1A3A] leading-snug">
                {entry.title}
              </h3>
              {metadataParts.length > 0 && (
                <p className="mt-1.5 text-xs sm:text-[13px] text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
                  {metadataParts.map((part, idx) => (
                    <span key={`${part}-${idx}`} className="inline-flex items-center gap-2">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[#C5A059]">
                          ·
                        </span>
                      )}
                      <span>{part}</span>
                    </span>
                  ))}
                </p>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onEdit}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#1E3A8A] bg-[#F4F7FC] hover:bg-[#E8EEF9] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Pencil className="w-3.5 h-3.5" />
                {labels.edit}
              </button>
              <button
                type="button"
                onClick={onDelete}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {labels.delete}
              </button>
            </div>
          </div>

          {detailRows.length > 0 && (
            <dl className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
              {detailRows.map((row) => (
                <div
                  key={row.label}
                  className={detailRows.length === 1 || row.value.length > 90 ? 'md:col-span-2' : ''}
                >
                  <dt className="text-[11px] font-semibold text-[#9E7C38] mb-0.5">{row.label}</dt>
                  <dd className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </article>
  );
}
