import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

interface LanguageSwitcherProps {
  surface?: 'dark' | 'light';
  className?: string;
}

export function LanguageSwitcher({ surface = 'dark', className = '' }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();

  const containerClass =
    surface === 'light'
      ? 'bg-slate-200/80 border border-slate-300 text-slate-600'
      : 'bg-[#111E32] border border-[#1E3354] text-[#8292A8]';

  const activeClass =
    surface === 'light'
      ? 'bg-white text-[#080F1D] shadow-xs'
      : 'bg-[#1677FF] text-white';

  const inactiveClass =
    surface === 'light'
      ? 'text-slate-600 hover:text-[#080F1D]'
      : 'text-[#8292A8] hover:text-white';

  return (
    <div
      role="group"
      aria-label={t.footer.languageLabel}
      className={`inline-flex items-center rounded-lg p-0.5 shrink-0 ${containerClass} ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1677FF] ${
          language === 'en' ? activeClass : inactiveClass
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('tr')}
        aria-pressed={language === 'tr'}
        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1677FF] ${
          language === 'tr' ? activeClass : inactiveClass
        }`}
      >
        TR
      </button>
    </div>
  );
}
