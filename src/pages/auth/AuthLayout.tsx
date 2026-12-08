import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { isSupabaseConfigured } from '../../lib/supabase';
import { LanguageSwitcher } from '../../components/shared/LanguageSwitcher';
import { Logo } from '../../components/shared/Logo';

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#080F1D] text-white flex flex-col">
      <header className="h-16 px-4 sm:px-8 border-b border-[#1E3354] flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0">
          <Logo variant="full" theme="dark" size="sm" />
        </Link>
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#8292A8] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.common.backToHome}</span>
          </Link>
          <LanguageSwitcher surface="dark" />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md space-y-5">
          {!isSupabaseConfigured && (
            <div className="p-3.5 rounded-xl bg-[#111E32] border border-[#F59E0B]/40 flex items-start gap-2.5 text-xs text-[#FCD34D] leading-relaxed">
              <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t.auth.prototypeBanner}</span>
            </div>
          )}
          <div className="rounded-xl bg-[#111E32] border border-[#1E3354] p-6 sm:p-8 shadow-xl">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
