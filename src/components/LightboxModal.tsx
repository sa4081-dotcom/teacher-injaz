import { X } from 'lucide-react';

interface LightboxModalProps {
  src: string | null;
  title: string;
  onClose: () => void;
}

export function LightboxModal({ src, title, onClose }: LightboxModalProps) {
  if (!src) return null;

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-8 no-print"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="fixed inset-0 bg-[#0F1A3A]/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-4xl w-full flex flex-col items-center animate-panel">
        <div className="w-full flex items-center justify-between gap-4 mb-3 text-white">
          <p className="font-display font-semibold text-base truncate">{title}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="bg-white rounded-2xl p-2 shadow-2xl max-h-[82vh] w-full flex items-center justify-center overflow-hidden">
          <img
            src={src}
            alt={title}
            className="max-h-[78vh] w-auto max-w-full object-contain rounded-xl"
          />
        </div>
      </div>
    </div>
  );
}
