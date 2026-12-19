import { AppLabels, DEVELOPER_INFO } from '../lib/i18n';
import { formatArabicDate } from '../lib/storage';
import {
  ListSectionId,
  PortfolioEntry,
  PortfolioState,
  PrintConfig,
  SectionDefinition,
} from '../types/portfolio';

interface PrintPortfolioProps {
  state: PortfolioState;
  labels: AppLabels;
  sections: SectionDefinition[];
  config: PrintConfig;
}

const DEFAULT_EMBLEM = '/src/assets/images/portfolio_academic_emblem_1797705705396.jpg';

export function PrintPortfolio({ state, labels, sections, config }: PrintPortfolioProps) {
  const isFull = config.mode === 'full';
  const printCover = isFull || config.sectionId === 'cover';
  const printableSections = sections.filter((s) => s.id !== 'about');
  const targetSections = isFull
    ? printableSections.filter((s) => s.id !== 'cover')
    : printableSections.filter((s) => s.id === config.sectionId && s.id !== 'cover');

  const emblemSrc = state.cover.customEmblem || DEFAULT_EMBLEM;
  const todayLabel = new Date().toLocaleDateString('ar-SA-u-nu-latn', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="hidden print-only bg-white text-[#0F172A] font-sans" dir="rtl">
      {/* SINGLE-PAGE COVER */}
      {printCover && (
        <div
          className={`print-cover-sheet ${!isFull && config.sectionId === 'cover' ? 'last-cover-only' : ''}`}
        >
          <div className="w-full h-full border-[3px] border-[#1E3A8A] p-3 box-border flex flex-col">
            <div className="flex-1 border-[1.5px] border-[#C5A059] px-10 py-12 flex flex-col items-center justify-between text-center">
              {/* Top Institutional Header */}
              <div className="w-full space-y-2">
                <p className="text-sm font-semibold text-[#9E7C38]">
                  {state.cover.educationOffice || labels.officeFallback}
                </p>
                <p className="font-display font-bold text-xl text-[#172554]">
                  {state.cover.school || labels.schoolFallback}
                </p>
                <div className="mx-auto mt-5 w-32 h-[1.5px] bg-[#C5A059]" />
              </div>

              {/* Center Emblem, Title, Teacher Details */}
              <div className="my-auto flex flex-col items-center">
                <div className="w-40 h-40 mb-8 flex items-center justify-center">
                  <img
                    src={emblemSrc}
                    alt="شعار الغلاف"
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                </div>

                <p className="text-sm font-semibold text-[#9E7C38] mb-2">
                  {labels.coverGreetingLine}
                </p>
                <h1 className="font-display font-extrabold text-[40px] text-[#172554] leading-tight mb-4">
                  {labels.appTitle}
                </h1>
                <div className="w-40 h-[2px] bg-[#C5A059] mb-8" />

                <div className="space-y-2 mb-8">
                  <p className="text-xs font-medium text-slate-500">{labels.nameLabel}</p>
                  <p className="font-display font-bold text-3xl text-[#0F1A3A]">
                    {state.cover.name || state.profile.fullName || labels.fullNameFallback}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-6 text-base font-medium text-slate-700">
                  <span>
                    <span className="text-[#9E7C38] font-semibold">{labels.subjectLabel}: </span>
                    {state.cover.subject || state.profile.specialization || labels.subjectFallback}
                  </span>
                  <span className="text-[#C5A059]">·</span>
                  <span className="tabular-nums">
                    <span className="text-[#9E7C38] font-semibold">{labels.yearLabel}: </span>
                    {state.cover.schoolYear || labels.yearFallback}
                  </span>
                </div>

                {state.cover.email && (
                  <p dir="ltr" className="text-sm text-slate-500 mt-2">
                    {state.cover.email}
                  </p>
                )}

                {state.cover.vision && (
                  <div className="mt-8 max-w-lg border-t border-b border-[#E9D8B0] py-5 px-4">
                    <p className="text-xs font-semibold text-[#9E7C38] mb-2">{labels.visionLabel}</p>
                    <p className="text-sm text-slate-700 leading-relaxed">{state.cover.vision}</p>
                  </div>
                )}
              </div>

              {/* Bottom Signatures & Cover Developer Credit */}
              <div className="w-full space-y-5">
                <div className="w-full pt-8 border-t border-slate-200 grid grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <p className="font-display font-bold text-base text-[#172554]">
                      {labels.teacherSignature}
                    </p>
                    <div className="border-t border-dashed border-slate-400 pt-2 text-sm text-slate-600">
                      {state.cover.name || state.profile.fullName || ' '}
                    </div>
                  </div>
                  <div className="space-y-8">
                    <p className="font-display font-bold text-base text-[#172554]">
                      {labels.principalApproval}
                    </p>
                    <div className="border-t border-dashed border-slate-400 pt-2 text-sm text-slate-600">
                      {state.cover.principalName || ' '}
                    </div>
                  </div>
                </div>
                <p className="text-xs font-medium text-[#9E7C38] pt-2">
                  {DEVELOPER_INFO.coverCreditText} ·{' '}
                  <span dir="ltr">{DEVELOPER_INFO.email}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TABLE OF CONTENTS (Full Portfolio only) */}
      {isFull && (
        <div className="print-section-block first-printed-section py-4">
          <div className="border-b-2 border-[#1E3A8A] pb-3 mb-6">
            <p className="text-xs font-semibold text-[#9E7C38] mb-1">{labels.appTitle}</p>
            <h2 className="font-display font-extrabold text-2xl text-[#172554]">
              {labels.tocTitle}
            </h2>
          </div>

          <div className="divide-y divide-slate-200">
            {sections.map((section) => {
              const count =
                section.id === 'cover'
                  ? '—'
                  : String(state.sections[section.id as ListSectionId]?.length ?? 0);
              return (
                <div key={section.id} className="py-3 flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3">
                    <span className="font-display font-bold text-[#9E7C38] tabular-nums w-8">
                      {section.number}
                    </span>
                    <span className="font-display font-semibold text-[#0F1A3A]">
                      {section.title}
                    </span>
                  </div>
                  <span className="text-slate-500 tabular-nums">
                    {section.id === 'cover' ? 'واجهة الملف' : `${count} سجل`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PRINTED SECTIONS */}
      {targetSections.map((section, idx) => {
        const list = state.sections[section.id as ListSectionId] || [];
        const isFirstNonCover = !isFull && idx === 0;

        return (
          <section
            key={section.id}
            className={`print-section-block ${isFirstNonCover ? 'first-printed-section' : ''} py-2`}
          >
            <div className="border-b-2 border-[#1E3A8A] pb-3 mb-5 flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold text-[#9E7C38] tabular-nums mb-1">
                  {labels.appTitle} · القسم {section.number}
                </p>
                <h2 className="font-display font-extrabold text-2xl text-[#172554]">
                  {section.title}
                </h2>
              </div>
              <p className="text-xs text-slate-500 tabular-nums">
                {state.cover.schoolYear || ''}
              </p>
            </div>

            {/* Section 02 Core Profile Block */}
            {section.id === 'profile' && (
              <div className="mb-6 border border-slate-200 rounded-xl p-5 print-avoid-break">
                <h3 className="font-display font-bold text-base text-[#172554] mb-3 pb-2 border-b border-slate-100">
                  {labels.profileCardTitle}
                </h3>
                <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                  <PrintField label={labels.nameLabel} value={state.profile.fullName || state.cover.name} />
                  <PrintField label={labels.employeeIdLabel} value={state.profile.employeeId} />
                  <PrintField
                    label={labels.subjectLabel}
                    value={state.profile.specialization || state.cover.subject}
                  />
                  <PrintField label={labels.degreeLabel} value={state.profile.degree} />
                  <PrintField label={labels.qualificationLabel} value={state.profile.qualification} />
                  <PrintField label={labels.experienceLabel} value={state.profile.yearsOfExperience} />
                  <PrintField label={labels.schoolLabel} value={state.profile.school || state.cover.school} />
                  <PrintField
                    label={labels.officeLabel}
                    value={state.profile.educationOffice || state.cover.educationOffice}
                  />
                  <PrintField label={labels.emailLabel} value={state.profile.email} />
                  <PrintField label={labels.phoneLabel} value={state.profile.phone} />
                </div>
                {state.profile.bio && (
                  <div className="mt-4 pt-3 border-t border-slate-100 text-sm">
                    <p className="text-xs font-semibold text-[#9E7C38] mb-1">{labels.bioLabel}</p>
                    <p className="text-slate-700 leading-relaxed">{state.profile.bio}</p>
                  </div>
                )}
              </div>
            )}

            {/* Section 03 Core Vision/Mission Block */}
            {section.id === 'vision' && (
              <div className="mb-6 space-y-3 print-avoid-break">
                <div className="border border-slate-200 rounded-xl p-4">
                  <p className="text-xs font-semibold text-[#9E7C38] mb-1">{labels.visionLabel}</p>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {state.visionCore.vision || '—'}
                  </p>
                </div>
                <div className="border border-slate-200 rounded-xl p-4">
                  <p className="text-xs font-semibold text-[#9E7C38] mb-1">{labels.missionLabel}</p>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {state.visionCore.mission || '—'}
                  </p>
                </div>
                <div className="border border-slate-200 rounded-xl p-4">
                  <p className="text-xs font-semibold text-[#9E7C38] mb-1">{labels.valuesLabel}</p>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {state.visionCore.values || '—'}
                  </p>
                </div>
              </div>
            )}

            {/* Section Entries */}
            {list.length === 0 ? (
              section.id !== 'profile' && section.id !== 'vision' && (
                <p className="text-sm text-slate-400 py-6 text-center border border-dashed border-slate-200 rounded-xl">
                  {labels.noFileDataWarning}
                </p>
              )
            ) : (
              <div className="space-y-4">
                {list.map((entry) => (
                  <PrintEntryItem key={entry.id} entry={entry} />
                ))}
              </div>
            )}
          </section>
        );
      })}

      {/* Closing Signature Block for Full Print */}
      {isFull && (
        <div className="mt-10 pt-6 border-t-2 border-[#C5A059] print-avoid-break">
          <p className="font-display font-bold text-base text-[#172554] mb-6 text-center">
            {labels.closingSignatureTitle}
          </p>
          <div className="grid grid-cols-2 gap-12 text-center text-sm">
            <div className="space-y-8">
              <p className="font-semibold text-[#0F1A3A]">{labels.teacherSignature}</p>
              <p className="border-t border-dashed border-slate-400 pt-2 text-slate-600">
                {state.cover.name || state.profile.fullName || ' '}
              </p>
            </div>
            <div className="space-y-8">
              <p className="font-semibold text-[#0F1A3A]">{labels.principalApproval}</p>
              <p className="border-t border-dashed border-slate-400 pt-2 text-slate-600">
                {state.cover.principalName || ' '}
              </p>
            </div>
          </div>
          <p className="text-center text-xs text-slate-400 mt-6 tabular-nums">
            {labels.closingDateLabel}: {todayLabel}
          </p>
        </div>
      )}

      {/* Persistent Developer Credit in Print Version */}
      {(isFull || config.sectionId !== 'cover') && (
        <div className="mt-8 pt-4 border-t border-slate-200 text-center text-xs text-slate-600 print-avoid-break">
          <span>تطوير: {DEVELOPER_INFO.name}</span>
          <span className="mx-2 text-[#C5A059]">|</span>
          <span dir="ltr">{DEVELOPER_INFO.email}</span>
        </div>
      )}
    </div>
  );
}

function PrintField({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <span className="text-xs font-semibold text-[#9E7C38] block">{label}</span>
      <span className="text-slate-800">{value || '—'}</span>
    </div>
  );
}

function PrintEntryItem({ entry }: { entry: PortfolioEntry }) {
  const meta = [
    entry.category,
    entry.subject,
    entry.grade,
    entry.semester,
    entry.provider,
    entry.issuingBody,
    entry.visitor ? `الزائر: ${entry.visitor}` : '',
    entry.hours !== undefined && entry.hours !== '' ? `${entry.hours} ساعة` : '',
    entry.studentCount !== undefined && entry.studentCount !== '' ? `عدد الطلبة: ${entry.studentCount}` : '',
    entry.successRate !== undefined && entry.successRate !== '' ? `نسبة النجاح: ${entry.successRate}%` : '',
    entry.status,
    entry.date ? formatArabicDate(entry.date) : '',
  ].filter(Boolean);

  const details = [
    { label: 'الأهداف التعليمية', value: entry.objectives },
    { label: 'الاستراتيجية المستخدمة', value: entry.strategy },
    { label: 'الوسائل والأدوات', value: entry.tools },
    { label: 'أساليب التقويم', value: entry.assessment },
    { label: 'الوصف', value: entry.description },
    { label: 'الأثر والمخرجات', value: entry.outcomes },
    { label: 'الخطة العلاجية والإثرائية', value: entry.remedialPlan },
    { label: 'نقاط القوة', value: entry.strengths },
    { label: 'التوصيات', value: entry.recommendations },
    { label: 'الإجراء المتخذ', value: entry.actionTaken },
    { label: 'التغذية الراجعة والنتيجة', value: entry.feedback },
    { label: 'ملاحظة التوثيق', value: entry.referenceNote },
    { label: 'ما الذي تم بنجاح', value: entry.wentWell },
    { label: 'التحديات وفرص التحسين', value: entry.challenges },
    { label: 'خطة التطوير القادمة', value: entry.nextPlan },
    { label: 'ملاحظات', value: entry.notes },
  ].filter((d) => d.value && d.value.trim() !== '');

  return (
    <div className="border border-slate-200 rounded-xl p-4 print-avoid-break">
      <h3 className="font-display font-bold text-base text-[#0F1A3A]">{entry.title}</h3>
      {meta.length > 0 && (
        <p className="text-xs text-slate-500 mt-1 tabular-nums">{meta.join(' · ')}</p>
      )}
      {details.length > 0 && (
        <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-2 gap-x-5 gap-y-2.5 text-sm">
          {details.map((d) => (
            <div key={d.label} className={String(d.value).length > 80 ? 'col-span-2' : ''}>
              <span className="text-[11px] font-semibold text-[#9E7C38] block">{d.label}</span>
              <span className="text-slate-700 leading-relaxed whitespace-pre-line">{d.value}</span>
            </div>
          ))}
        </div>
      )}
      {entry.image && (
        <div className="mt-3 pt-3 border-t border-slate-100">
          <img
            src={entry.image}
            alt={entry.title}
            className="max-h-72 w-auto rounded-lg border border-slate-200 object-contain"
          />
        </div>
      )}
    </div>
  );
}
