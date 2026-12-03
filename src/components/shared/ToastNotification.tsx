import React from 'react';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useToast, type ToastTone } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';

export function ToastNotification() {
  const { toasts, dismissToast } = useToast();
  const { t } = useLanguage();

  if (toasts.length === 0) return null;

  const toneStyles: Record<ToastTone, { border: string; icon: React.ComponentType<{ className?: string }> }> = {
    info: { border: 'border-[#1677FF]/50 text-[#60A5FA]', icon: Info },
    success: { border: 'border-[#22C55E]/50 text-[#4ADE80]', icon: CheckCircle2 },
    warning: { border: 'border-[#F59E0B]/50 text-[#FBBF24]', icon: AlertTriangle },
    error: { border: 'border-[#EF4444]/50 text-[#F87171]', icon: XCircle },
  };

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      {toasts.map((toast) => {
        const cfg = toneStyles[toast.tone];
        const Icon = cfg.icon;
        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl bg-[#111E32] border shadow-xl text-white ${cfg.border}`}
          >
            <Icon className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-slate-100 leading-snug flex-1">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label={t.common.close}
              className="text-[#8292A8] hover:text-white p-0.5 rounded cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
