import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'error';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  const isSuccess = toast.tone === 'success';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-14 left-5 right-5 sm:right-auto sm:max-w-md z-[80] no-print animate-panel"
    >
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-[0_14px_34px_-10px_rgba(15,26,58,0.28)] border text-sm font-medium ${
          isSuccess
            ? 'bg-[#0F1A3A] border-[#1E3A8A] text-white'
            : 'bg-[#7F1D1D] border-[#991B1B] text-white'
        }`}
      >
        {isSuccess ? (
          <CheckCircle2 className="w-4 h-4 text-[#D7B978] shrink-0" />
        ) : (
          <AlertCircle className="w-4 h-4 text-rose-200 shrink-0" />
        )}
        <span className="flex-1 leading-snug">{toast.text}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="إغلاق التنبيه"
          className="p-1 rounded-md text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
