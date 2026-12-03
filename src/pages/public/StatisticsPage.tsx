import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { PublicLayout } from '../../components/shared/PublicLayout';
import { StatisticsCard } from '../../components/shared/StatisticsCard';
import { StatusBadge } from '../../components/shared/StatusBadge';

export function StatisticsPage() {
  const { t } = useLanguage();

  return (
    <PublicLayout>
      <section className="bg-[#080F1D] text-white py-14 lg:py-18 border-b border-[#1E3354]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            {t.statisticsPage.pageTitle}
          </h1>
          <p className="text-base text-[#8292A8] max-w-2xl leading-relaxed">
            {t.statisticsPage.pageSubtitle}
          </p>
        </div>
      </section>

      <section className="bg-[#080F1D] text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="p-5 rounded-xl bg-[#111E32] border border-[#F59E0B]/35">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <h2 className="font-display text-base font-semibold text-[#FCD34D]">
                {t.statisticsPage.pendingNoticeTitle}
              </h2>
              <StatusBadge status="pending" surface="dark" />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {t.statisticsPage.pendingNoticeBody}
            </p>
            <div className="mt-4 pt-3 border-t border-[#1E3354] flex flex-wrap gap-6 text-xs text-[#8292A8]">
              <span>
                {t.statisticsPage.endpointLabel}:{' '}
                <strong className="text-slate-200">{t.statisticsPage.notConnectedValue}</strong>
              </span>
              <span>
                {t.statisticsPage.lastSyncLabel}:{' '}
                <strong className="text-slate-200">{t.statisticsPage.notConnectedValue}</strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatisticsCard
              label={t.home.statisticsSection.metrics.totalHashrate}
              value={t.common.infrastructurePending}
              status="pending"
            />
            <StatisticsCard
              label={t.home.statisticsSection.metrics.activeWorkers}
              value={t.common.infrastructurePending}
              status="pending"
            />
            <StatisticsCard
              label={t.home.statisticsSection.metrics.miningDevices}
              value={t.common.infrastructurePending}
              status="unavailable"
            />
            <StatisticsCard
              label={t.home.statisticsSection.metrics.poolPerformance}
              value={t.common.infrastructurePending}
              status="unavailable"
            />
          </div>

          <div className="rounded-xl bg-[#111E32] border border-[#1E3354] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#1E3354]">
              <h3 className="font-display text-base font-semibold text-white">
                {t.statisticsPage.tableTitle}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#1E3354] bg-[#080F1D]/60 text-xs font-semibold text-[#8292A8]">
                    <th className="px-5 py-3">{t.statisticsPage.tableColumns.cluster}</th>
                    <th className="px-5 py-3">{t.statisticsPage.tableColumns.algorithm}</th>
                    <th className="px-5 py-3">{t.statisticsPage.tableColumns.hashrate}</th>
                    <th className="px-5 py-3">{t.statisticsPage.tableColumns.workers}</th>
                    <th className="px-5 py-3">{t.statisticsPage.tableColumns.state}</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-[#8292A8]">
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center">
                      {t.statisticsPage.clusterRowEmpty}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
