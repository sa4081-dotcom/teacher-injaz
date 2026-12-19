import { DEVELOPER_INFO } from '../lib/i18n';

interface DeveloperFooterProps {
  compact?: boolean;
}

export function DeveloperFooter({ compact = false }: DeveloperFooterProps) {
  return (
    <footer
      className={`w-full border-t border-slate-200/80 bg-white/95 backdrop-blur-sm text-center no-print ${
        compact ? 'py-2.5 px-4' : 'py-3 px-4'
      }`}
    >
      <p className="text-xs text-slate-600 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <span>تطوير: {DEVELOPER_INFO.name}</span>
        <span aria-hidden="true" className="text-[#C5A059]">
          |
        </span>
        <a
          href={DEVELOPER_INFO.mailto}
          dir="ltr"
          className="font-medium text-[#1E3A8A] hover:text-[#172554] underline underline-offset-4 decoration-[#C5A059]/60 hover:decoration-[#1E3A8A] transition-colors"
        >
          {DEVELOPER_INFO.email}
        </a>
      </p>
    </footer>
  );
}
