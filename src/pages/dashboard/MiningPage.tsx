import React from 'react';
import { SAMPLE_PERFORMANCE_SERIES } from '../../data/platformData';
import { useLanguage } from '../../i18n/LanguageContext';
import { ChartCard } from '../../components/shared/ChartCard';
import { StatisticsCard } from '../../components/shared/StatisticsCard';
import { DashboardLayout } from './DashboardLayout';

export function MiningPage() {
  const { t } = useLanguage();

  return (
    <DashboardLayout title={t.dashboard.mining.title} subtitle={t.dashboard.mining.subtitle}>
      <div className="p-4 rounded-xl bg-[#111E32] border border-[#F59E0B]/35 text-sm text-[#FCD34D]">
        {t.dashboard.mining.infraBanner}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatisticsCard
          label={t.dashboard.mining.metrics.allocatedHashrate}
          value={t.common.infrastructurePending}
          status="pending"
        />
        <StatisticsCard
          label={t.dashboard.mining.metrics.workerSlots}
          value={t.common.infrastructurePending}
          status="pending"
        />
        <StatisticsCard
          label={t.dashboard.mining.metrics.uptimeEstimate}
          value={t.common.statusLabels.unavailable}
          status="unavailable"
        />
        <StatisticsCard
          label={t.dashboard.mining.metrics.poolEndpoint}
          value={t.common.statusLabels.unavailable}
          status="unavailable"
        />
      </div>

      <ChartCard
        title={t.dashboard.mining.chartTitle}
        subtitle={t.dashboard.mining.chartSub}
        data={SAMPLE_PERFORMANCE_SERIES}
        unit="Index"
        variant="area"
        accentColor="#1677FF"
      />
    </DashboardLayout>
  );
}
