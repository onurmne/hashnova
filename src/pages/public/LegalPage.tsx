import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { PublicLayout } from '../../components/shared/PublicLayout';

export type LegalDocKey = 'terms' | 'privacy' | 'riskDisclosure' | 'cookies' | 'refundPolicy';

export function LegalPage({ docKey }: { docKey: LegalDocKey }) {
  const { t } = useLanguage();
  const doc = t.legal.pages[docKey];

  return (
    <PublicLayout>
      <section className="bg-[#080F1D] text-white py-14 lg:py-16 border-b border-[#1E3354]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-[#20D6C5] mb-2">{t.legal.lastUpdated}</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            {doc.title}
          </h1>
          <p className="text-base text-[#8292A8] leading-relaxed">{doc.subtitle}</p>
        </div>
      </section>

      <section className="bg-[#F5F8FC] text-[#080F1D] py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-10 space-y-8">
            {doc.sections.map((section) => (
              <article key={section.heading} className="space-y-2">
                <h2 className="font-display text-lg font-semibold text-[#080F1D]">
                  {section.heading}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {section.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
