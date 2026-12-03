import React from 'react';
import { SAMPLE_EARNINGS_SERIES, type SampleTransactionRecord } from '../../data/platformData';
import { useAppState } from '../../context/AppStateContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatUsdt } from '../../utils/mining';
import { BalanceCard } from '../../components/shared/BalanceCard';
import { ChartCard } from '../../components/shared/ChartCard';
import { DataTable, type DataTableColumn } from '../../components/shared/DataTable';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { DashboardLayout } from './DashboardLayout';

export function EarningsPage() {
  const { t } = useLanguage();
  const { ledger, transactions } = useAppState();

  const rewardRows = transactions.filter((tx) => tx.type === 'mining_reward');

  const columns: DataTableColumn<SampleTransactionRecord>[] = [
    {
      key: 'id',
      header: t.dashboard.transactions.columns.id,
      render: (r) => <span className="font-mono text-xs">{r.id}</span>,
    },
    {
      key: 'date',
      header: t.dashboard.transactions.columns.date,
      render: (r) => <span className="font-mono text-xs text-[#8292A8]">{r.date}</span>,
    },
    {
      key: 'reference',
      header: t.dashboard.transactions.columns.reference,
      render: (r) => <span className="font-mono text-xs">{r.reference}</span>,
    },
    {
      key: 'amount',
      header: t.dashboard.transactions.columns.amount,
      align: 'right',
      render: (r) => <span className="font-mono text-[#20D6C5]">{formatUsdt(r.amountUsdt)}</span>,
    },
    {
      key: 'status',
      header: t.dashboard.transactions.columns.status,
      render: (r) => <StatusBadge status={r.status} surface="dark" />,
    },
  ];

  return (
    <DashboardLayout
      title={t.dashboard.earnings.title}
      subtitle={t.dashboard.earnings.subtitle}
    >
      <div className="max-w-sm">
        <BalanceCard
          title={t.dashboard.earnings.totalRealized}
          value={formatUsdt(ledger.realizedMiningRewardsUsdt)}
          subtitle={t.dashboard.overview.cards.realizedSub}
          accent="turquoise"
        />
      </div>

      <ChartCard
        title={t.dashboard.earnings.chartTitle}
        subtitle={t.dashboard.earnings.chartSub}
        data={SAMPLE_EARNINGS_SERIES}
        unit="USDT"
        variant="bar"
        accentColor="#20D6C5"
      />

      <div className="space-y-3">
        <h2 className="font-display text-base font-semibold text-white">
          {t.dashboard.earnings.ledgerTitle}
        </h2>
        <DataTable
          rows={rewardRows}
          columns={columns}
          getRowKey={(r) => r.id}
          surface="dark"
        />
      </div>
    </DashboardLayout>
  );
}
