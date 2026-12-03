import React from 'react';
import { Link } from 'react-router-dom';
import {
  SAMPLE_EARNINGS_SERIES,
  SAMPLE_PERFORMANCE_SERIES,
  type SampleContractRecord,
  type SampleTransactionRecord,
} from '../../data/platformData';
import { useAppState } from '../../context/AppStateContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatUsdt } from '../../utils/mining';
import { BalanceCard } from '../../components/shared/BalanceCard';
import { Button } from '../../components/shared/Button';
import { ChartCard } from '../../components/shared/ChartCard';
import { DataTable, type DataTableColumn } from '../../components/shared/DataTable';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { DashboardLayout } from './DashboardLayout';

export function OverviewPage() {
  const { t } = useLanguage();
  const { ledger, contracts, transactions } = useAppState();

  const activeContracts = contracts.filter((c) => c.status === 'active');

  const txColumns: DataTableColumn<SampleTransactionRecord>[] = [
    {
      key: 'type',
      header: t.dashboard.transactions.columns.type,
      render: (r) => t.dashboard.transactions.typeLabels[r.type],
    },
    {
      key: 'amount',
      header: t.dashboard.transactions.columns.amount,
      align: 'right',
      render: (r) => <span className="font-mono">{formatUsdt(r.amountUsdt)}</span>,
    },
    {
      key: 'status',
      header: t.dashboard.transactions.columns.status,
      render: (r) => <StatusBadge status={r.status} surface="dark" />,
    },
  ];

  const contractColumns: DataTableColumn<SampleContractRecord>[] = [
    {
      key: 'id',
      header: t.dashboard.contracts.columns.id,
      render: (r) => <span className="font-mono text-xs">{r.id}</span>,
    },
    {
      key: 'package',
      header: t.dashboard.contracts.columns.package,
      render: (r) => r.packageName,
    },
    {
      key: 'principal',
      header: t.dashboard.contracts.columns.principal,
      align: 'right',
      render: (r) => <span className="font-mono">{formatUsdt(r.allocatedPrincipalUsdt)}</span>,
    },
    {
      key: 'status',
      header: t.dashboard.contracts.columns.status,
      render: (r) => <StatusBadge status={r.status} surface="dark" />,
    },
  ];

  return (
    <DashboardLayout title={t.dashboard.overview.title} subtitle={t.dashboard.overview.subtitle}>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <BalanceCard
          title={t.dashboard.overview.cards.availableBalance}
          value={formatUsdt(ledger.availableBalanceUsdt)}
          subtitle={t.dashboard.overview.cards.availableSub}
          accent="blue"
        />
        <BalanceCard
          title={t.dashboard.overview.cards.contractBalance}
          value={formatUsdt(ledger.contractBalanceUsdt)}
          subtitle={t.dashboard.overview.cards.contractSub}
          accent="neutral"
        />
        <BalanceCard
          title={t.dashboard.overview.cards.realizedRewards}
          value={formatUsdt(ledger.realizedMiningRewardsUsdt)}
          subtitle={t.dashboard.overview.cards.realizedSub}
          accent="turquoise"
        />
        <BalanceCard
          title={t.dashboard.overview.cards.activeContracts}
          value={String(activeContracts.length)}
          subtitle={t.dashboard.overview.cards.activeContractsSub}
          accent="neutral"
        />
      </div>

      <p className="text-xs text-[#8292A8]">{t.dashboard.overview.isolationNote}</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ChartCard
          title={t.dashboard.overview.performanceChartTitle}
          subtitle={t.dashboard.overview.performanceChartSub}
          data={SAMPLE_PERFORMANCE_SERIES}
          unit="Index"
          variant="area"
          accentColor="#1677FF"
        />
        <ChartCard
          title={t.dashboard.overview.earningsChartTitle}
          subtitle={t.dashboard.overview.earningsChartSub}
          data={SAMPLE_EARNINGS_SERIES}
          unit="USDT"
          variant="bar"
          accentColor="#20D6C5"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-base font-semibold text-white">
              {t.dashboard.overview.recentTransactionsTitle}
            </h2>
            <Link to="/dashboard/transactions">
              <Button variant="ghost" size="sm">
                {t.dashboard.overview.viewAll}
              </Button>
            </Link>
          </div>
          <DataTable
            rows={transactions.slice(0, 4)}
            columns={txColumns}
            getRowKey={(r) => r.id}
            surface="dark"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-base font-semibold text-white">
              {t.dashboard.overview.activeContractsTitle}
            </h2>
            <Link to="/dashboard/contracts">
              <Button variant="ghost" size="sm">
                {t.dashboard.overview.viewAll}
              </Button>
            </Link>
          </div>
          <DataTable
            rows={activeContracts}
            columns={contractColumns}
            getRowKey={(r) => r.id}
            surface="dark"
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
