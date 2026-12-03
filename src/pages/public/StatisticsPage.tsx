import React from 'react';
import { PUBLIC_MINING_STATS } from '../../data/platformData';
import { useLanguage } from '../../i18n/LanguageContext';
import { PublicLayout } from '../../components/shared/PublicLayout';
import { StatisticsCard } from '../../components/shared/StatisticsCard';
import { StatusBadge } from '../../components/shared/StatusBadge';

export function StatisticsPage() {
  const { t } = useLanguage();
  const stats = PUBLIC_MINING_STATS;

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
          <div className="p-5 rounded-xl bg-[#111E32] border border-[#20D6C5]/30">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <h2 className="font-display text-base font-semibold text-white">
                {t.statisticsPage.liveFeedTitle}
              </h2>
              <StatusBadge status="operational" surface="dark" />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{t.statisticsPage.liveFeedBody}</p>
            <div className="mt-4 pt-3 border-t border-[#1E3354] flex flex-wrap gap-6 text-xs text-[#8292A8]">
              <span>
                {t.statisticsPage.lastSyncLabel}:{' '}
                <strong className="text-slate-200">{stats.lastUpdatedLabel}</strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatisticsCard
              label={t.home.statisticsSection.metrics.totalHashrate}
              value={`${stats.totalHashrateGh} GH/s`}
              status="operational"
            />
            <StatisticsCard
              label={t.home.statisticsSection.metrics.activeWorkers}
              value={String(stats.activeWorkers)}
              status="operational"
            />
            <StatisticsCard
              label={t.home.statisticsSection.metrics.miningDevices}
              value={String(stats.miningDevices)}
              status="operational"
            />
            <StatisticsCard
              label={t.home.statisticsSection.metrics.poolPerformance}
              value={`${stats.poolPerformancePercent}%`}
              status="operational"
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
                <tbody className="text-sm text-slate-200">
                  <tr className="border-b border-[#1E3354]">
                    <td className="px-5 py-3">HN-Cluster-A</td>
                    <td className="px-5 py-3 font-mono">Scrypt</td>
                    <td className="px-5 py-3 font-mono">{(stats.totalHashrateGh * 0.55).toFixed(1)} GH/s</td>
                    <td className="px-5 py-3">{Math.round(stats.activeWorkers * 0.6)}</td>
                    <td className="px-5 py-3">
                      <StatusBadge status="operational" surface="dark" />
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3">HN-Cluster-B</td>
                    <td className="px-5 py-3 font-mono">Scrypt</td>
                    <td className="px-5 py-3 font-mono">{(stats.totalHashrateGh * 0.45).toFixed(1)} GH/s</td>
                    <td className="px-5 py-3">{Math.round(stats.activeWorkers * 0.4)}</td>
                    <td className="px-5 py-3">
                      <StatusBadge status="operational" surface="dark" />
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
