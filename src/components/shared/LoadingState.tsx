import React from 'react';
import { Loader2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface LoadingStateProps {
  message?: string;
  surface?: 'dark' | 'light';
}

export function LoadingState({ message, surface = 'dark' }: LoadingStateProps) {
  const { t } = useLanguage();
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center py-12 px-6 rounded-xl border ${
        surface === 'light'
          ? 'bg-white border-slate-200 text-slate-600'
          : 'bg-[#111E32] border-[#1E3354] text-[#8292A8]'
      }`}
    >
      <Loader2 className="w-6 h-6 text-[#1677FF] animate-spin mb-3" aria-hidden="true" />
      <p className="text-sm font-medium">{message ?? t.common.loading}</p>
    </div>
  );
}
