import { ArrowLeft, Award, BookOpenCheck } from 'lucide-react';
import { Gender } from '../types/portfolio';
import { DeveloperFooter } from './DeveloperFooter';

interface WelcomeScreenProps {
  onSelect: (gender: Gender) => void;
}

const EMBLEM_SRC = '/src/assets/images/portfolio_academic_emblem_1797705705396.jpg';

export function WelcomeScreen({ onSelect }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen w-full bg-[#F6F8FB] flex flex-col justify-between relative overflow-hidden">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-10">
      {/* Subtle architectural geometric top band */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-1.5 bg-gradient-to-l from-[#172554] via-[#C5A059] to-[#172554]"
      />
      {/* Delicate ambient royal blue & gold corner geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 -right-32 w-96 h-96 rounded-full bg-[#1E3A8A]/[0.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-36 -left-36 w-[28rem] h-[28rem] rounded-full bg-[#C5A059]/[0.07]"
      />

      <main className="w-full max-w-3xl relative z-10 animate-panel">
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_24px_60px_-24px_rgba(15,26,58,0.12)] px-6 py-10 sm:px-12 sm:py-14 text-center">
          {/* Emblem */}
          <div className="mx-auto mb-6 w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center rounded-2xl bg-white border border-[#E9D8B0]/80 p-2">
            <img
              src={EMBLEM_SRC}
              alt="شعار ملف الإنجاز المهني"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </div>

          <p className="text-xs sm:text-sm font-medium text-[#9E7C38] mb-2">
            منصة التوثيق التربوي والمهني
          </p>

          <h1
            className="font-display font-extrabold text-[#0F1A3A] text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            هل أنت معلم أم معلمة؟
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed mb-10">
            اختر صفتك المهنية ليتم تخصيص كافة العناوين والنماذج والتوقيعات تلقائيًا في كامل
            الملف، مع حفظ اختيارك وبياناتك على جهازك فقط دون أي مشاركة خارجية.
          </p>

          {/* Two large unisex choice buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto">
            <button
              type="button"
              onClick={() => onSelect('male')}
              className="group relative flex flex-col items-center text-center rounded-2xl border border-slate-200 bg-[#FAFBFD] hover:bg-white hover:border-[#1E3A8A] px-6 py-8 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2 cursor-pointer"
            >
              <div className="mb-4 w-14 h-14 rounded-2xl bg-[#1E3A8A] text-white flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <BookOpenCheck className="w-7 h-7 stroke-[1.7]" />
              </div>
              <span className="font-display text-2xl font-bold text-[#0F1A3A] mb-2">معلم</span>
              <span className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-5">
                ملف إنجاز المعلم · بيانات المعلم · توقيع المعلم
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] group-hover:gap-2.5 transition-all whitespace-nowrap shrink-0">
                الدخول بصيغة المعلم
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelect('female')}
              className="group relative flex flex-col items-center text-center rounded-2xl border border-slate-200 bg-[#FAFBFD] hover:bg-white hover:border-[#1E3A8A] px-6 py-8 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2 cursor-pointer"
            >
              <div className="mb-4 w-14 h-14 rounded-2xl bg-[#172554] text-[#E9D8B0] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <Award className="w-7 h-7 stroke-[1.7]" />
              </div>
              <span className="font-display text-2xl font-bold text-[#0F1A3A] mb-2">معلمة</span>
              <span className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-5">
                ملف إنجاز المعلمة · بيانات المعلمة · توقيع المعلمة
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] group-hover:gap-2.5 transition-all whitespace-nowrap shrink-0">
                الدخول بصيغة المعلمة
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>

          <div className="mt-9 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-500">
            <span>ملف خاص بكل جهاز</span>
            <span aria-hidden="true">·</span>
            <span>يعمل دون إنترنت بعد الفتح الأول</span>
            <span aria-hidden="true">·</span>
            <span>جاهز للطباعة والتصدير</span>
          </div>
        </div>
      </main>
      </div>
      <div className="relative z-10">
        <DeveloperFooter />
      </div>
    </div>
  );
}
