import React from 'react';
import { SYSTEM_COMPONENTS } from '../../data/platformData';
import { useLanguage } from '../../i18n/LanguageContext';
import { PublicLayout } from '../../components/shared/PublicLayout';
import { StatusBadge } from '../../components/shared/StatusBadge';

export function StatusPage() {
  const { t } = useLanguage();

  return (
    <PublicLayout>
      <section className="bg-[#080F1D] text-white py-14 lg:py-18 border-b border-[#1E3354]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            {t.statusPage.pageTitle}
          </h1>
          <p className="text-base text-[#8292A8] max-w-2xl leading-relaxed">
            {t.statusPage.pageSubtitle}
          </p>
        </div>
      </section>

      <section className="bg-[#F5F8FC] text-[#080F1D] py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="p-4 rounded-xl bg-white border border-slate-200 text-sm text-slate-700">
            {t.statusPage.summaryNotice}
          </div>

          <div className="rounded-xl bg-white border border-slate-200 divide-y divide-slate-200 overflow-hidden">
            {SYSTEM_COMPONENTS.map((comp) => {
              const info = t.statusPage.components[comp.id];
              return (
                <div
                  key={comp.id}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <h2 className="font-display text-base font-semibold text-[#080F1D]">
                      {info.name}
                    </h2>
                    <p className="text-sm text-slate-600">{info.description}</p>
                    <p className="font-mono text-xs text-slate-500">{comp.integrationTarget}</p>
                  </div>
                  <StatusBadge status={comp.state} surface="light" />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
