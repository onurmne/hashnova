import React from 'react';
import { Menu } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
  onMenuOpen: () => void;
  rightActions?: React.ReactNode;
}

export function DashboardHeader({
  title,
  subtitle,
  onMenuOpen,
  rightActions,
}: DashboardHeaderProps) {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#080F1D]/95 backdrop-blur-md border-b border-[#1E3354] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuOpen}
          aria-label={t.nav.menuOpen}
          className="lg:hidden p-2 rounded-lg bg-[#111E32] border border-[#1E3354] text-white hover:bg-[#192A45] cursor-pointer shrink-0"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
        <div className="min-w-0">
          <h1 className="font-display text-base sm:text-lg font-semibold text-white truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="hidden sm:block text-xs text-[#8292A8] truncate">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {rightActions}
        <LanguageSwitcher surface="dark" />
      </div>
    </header>
  );
}
