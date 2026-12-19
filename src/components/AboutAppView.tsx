import { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  Download,
  Lock,
  Mail,
  ShieldCheck,
  Smartphone,
  UserCheck,
  WifiOff,
} from 'lucide-react';
import { AppLabels, DEVELOPER_INFO } from '../lib/i18n';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface AboutAppViewProps {
  labels: AppLabels;
  onExport: () => void;
  onTriggerImport: () => void;
}

export function AboutAppView({ labels, onExport, onTriggerImport }: AboutAppViewProps) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(standalone);
    setIsIOS(/iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase()));

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
      return;
    }
    if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  return (
    <div className="space-y-6 animate-panel">
      {/* Page Title */}
      <div>
        <p className="text-xs font-semibold text-[#9E7C38] mb-1">{labels.appTitle}</p>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F1A3A]">
          {labels.aboutNavTitle}
        </h1>
        <p className="text-sm text-slate-500 mt-1 leading-relaxed">{labels.aboutPageSubtitle}</p>
      </div>

      {/* Developer Credit Card */}
      <section className="bg-white rounded-2xl border border-[#E9D8B0] p-6 sm:p-8 shadow-[0_14px_38px_-24px_rgba(15,26,58,0.18)]">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-slate-100">
          <div className="w-16 h-16 rounded-2xl bg-[#172554] text-[#E9D8B0] flex items-center justify-center shrink-0">
            <UserCheck className="w-8 h-8 stroke-[1.7]" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#9E7C38] mb-1">{labels.developerCardTitle}</p>
            <h2 className="font-display font-extrabold text-2xl text-[#0F1A3A]">
              {DEVELOPER_INFO.name}
            </h2>
            <a
              href={DEVELOPER_INFO.mailto}
              dir="ltr"
              className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-[#1E3A8A] hover:text-[#172554] underline underline-offset-4 decoration-[#C5A059]/70 transition-colors"
            >
              <Mail className="w-4 h-4" />
              {DEVELOPER_INFO.email}
            </a>
          </div>
        </div>

        <p className="mt-5 text-sm text-slate-600 leading-relaxed">{labels.developerNote}</p>
      </section>

      {/* Privacy, Offline & Transfer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <article className="bg-white rounded-2xl border border-slate-200/80 p-6">
          <div className="w-11 h-11 rounded-xl bg-[#F4F7FC] text-[#1E3A8A] flex items-center justify-center mb-4">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="font-display font-bold text-base text-[#0F1A3A] mb-2">
            {labels.privacyCardTitle}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">{labels.privacyCardBody}</p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6">
          <div className="w-11 h-11 rounded-xl bg-[#FBF8F0] text-[#9E7C38] flex items-center justify-center mb-4">
            <WifiOff className="w-5 h-5" />
          </div>
          <h3 className="font-display font-bold text-base text-[#0F1A3A] mb-2">
            {labels.offlineCardTitle}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">{labels.offlineCardBody}</p>

          {!isInstalled && (deferredPrompt || isIOS) && (
            <button
              type="button"
              onClick={handleInstall}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              {labels.installAppLabel}
            </button>
          )}
        </article>

        <article className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col">
          <div className="w-11 h-11 rounded-xl bg-[#F4F7FC] text-[#1E3A8A] flex items-center justify-center mb-4">
            <ArrowLeftRight className="w-5 h-5" />
          </div>
          <h3 className="font-display font-bold text-base text-[#0F1A3A] mb-2">
            {labels.backupCardTitle}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed flex-1">{labels.backupCardBody}</p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onExport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAFBFD] hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-[#0F1A3A] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#9E7C38]" />
              {labels.exportData}
            </button>
            <button
              type="button"
              onClick={onTriggerImport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAFBFD] hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-[#0F1A3A] transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#1E3A8A]" />
              {labels.importData}
            </button>
          </div>
        </article>
      </div>

      {/* iOS Install Guide Modal */}
      {showIOSGuide && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 no-print"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-[#0F1A3A]/50 backdrop-blur-[2px]"
            onClick={() => setShowIOSGuide(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-sm bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 animate-panel">
            <h3 className="font-display font-bold text-lg text-[#0F1A3A] mb-3">
              تثبيت التطبيق على iPhone / iPad
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              1. اضغط على زر <strong>المشاركة</strong> في شريط متصفح Safari.
              <br />
              2. اختر <strong>إضافة إلى الشاشة الرئيسية</strong> ليعمل التطبيق دون إنترنت مثل
              التطبيقات المثبّتة.
            </p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#172554] transition-colors cursor-pointer"
            >
              {labels.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
