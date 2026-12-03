import React from 'react';
import { AlertCircle } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Button } from './Button';

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  surface?: 'dark' | 'light';
}

export function ErrorState({
  title,
  description,
  onRetry,
  surface = 'dark',
}: ErrorStateProps) {
  const { t } = useLanguage();
  return (
    <div
      role="alert"
      className={`flex flex-col items-center justify-center text-center py-10 px-6 rounded-xl border ${
        surface === 'light'
          ? 'bg-red-50/50 border-red-200 text-slate-900'
          : 'bg-[#111E32] border-[#EF4444]/35 text-white'
      }`}
    >
      <AlertCircle className="w-7 h-7 text-[#EF4444] mb-3" aria-hidden="true" />
      <h3 className="font-display text-base font-semibold mb-1">
        {title ?? t.common.errorTitle}
      </h3>
      <p
        className={`text-sm max-w-md ${
          surface === 'light' ? 'text-slate-600' : 'text-[#8292A8]'
        }`}
      >
        {description ?? t.common.errorDesc}
      </p>
      {onRetry && (
        <div className="mt-4">
          <Button size="sm" variant="outline" onClick={onRetry}>
            {t.common.retry}
          </Button>
        </div>
      )}
    </div>
  );
}
