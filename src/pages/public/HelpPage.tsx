import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Button } from '../../components/shared/Button';
import { PublicLayout } from '../../components/shared/PublicLayout';

export function HelpPage() {
  const { t } = useLanguage();

  return (
    <PublicLayout>
      <section className="bg-[#080F1D] text-white py-14 lg:py-18 border-b border-[#1E3354]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            {t.helpPage.pageTitle}
          </h1>
          <p className="text-base text-[#8292A8] max-w-2xl leading-relaxed">
            {t.helpPage.pageSubtitle}
          </p>
        </div>
      </section>

      <section className="bg-[#F5F8FC] text-[#080F1D] py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.helpPage.categories.map((cat) => (
              <article
                key={cat.title}
                className="rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <h2 className="font-display text-lg font-semibold text-[#080F1D] mb-2">
                    {cat.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{cat.description}</p>
                </div>
                <div>
                  <Link
                    to={cat.to}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1677FF] hover:underline"
                  >
                    <span>{cat.linkLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-xl bg-[#080F1D] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl font-semibold mb-1">
                {t.helpPage.contactPromptTitle}
              </h2>
              <p className="text-sm text-[#8292A8]">{t.helpPage.contactPromptBody}</p>
            </div>
            <Link to="/contact" className="shrink-0">
              <Button variant="primary">{t.helpPage.contactPromptButton}</Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
