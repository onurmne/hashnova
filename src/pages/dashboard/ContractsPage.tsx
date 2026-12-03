import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import type { SampleContractRecord } from '../../data/platformData';
import { useAppState } from '../../context/AppStateContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatUsdt } from '../../utils/mining';
import { Button } from '../../components/shared/Button';
import { DataTable, type DataTableColumn } from '../../components/shared/DataTable';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { DashboardLayout } from './DashboardLayout';

export function ContractsPage() {
  const { t } = useLanguage();
  const { contracts } = useAppState();
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed'>('all');

  const visibleRows =
    statusFilter === 'all' ? contracts : contracts.filter((c) => c.status === statusFilter);

  const columns: DataTableColumn<SampleContractRecord>[] = [
    {
      key: 'id',
      header: t.dashboard.contracts.columns.id,
      render: (r) => <span className="font-mono text-xs">{r.id}</span>,
    },
    {
      key: 'package',
      header: t.dashboard.contracts.columns.package,
      render: (r) => <span className="font-semibold text-white">{r.packageName}</span>,
    },
    {
      key: 'principal',
      header: t.dashboard.contracts.columns.principal,
      align: 'right',
      render: (r) => <span className="font-mono">{formatUsdt(r.allocatedPrincipalUsdt)}</span>,
    },
    {
      key: 'realized',
      header: t.dashboard.contracts.columns.realized,
      align: 'right',
      render: (r) => (
        <span className="font-mono text-[#20D6C5]">{formatUsdt(r.realizedRewardsUsdt)}</span>
      ),
    },
    {
      key: 'hashrate',
      header: t.dashboard.contracts.columns.hashrate,
      render: (r) => r.hashrateLabel,
    },
    {
      key: 'period',
      header: t.dashboard.contracts.columns.period,
      render: (r) => (
        <span className="font-mono text-xs text-[#8292A8]">
          {r.startDate} – {r.endDate}
        </span>
      ),
    },
    {
      key: 'status',
      header: t.dashboard.contracts.columns.status,
      render: (r) => <StatusBadge status={r.status} surface="dark" />,
    },
  ];

  return (
    <DashboardLayout
      title={t.dashboard.contracts.title}
      subtitle={t.dashboard.contracts.subtitle}
    >
      <div className="flex justify-end">
        <Link to="/packages">
          <Button variant="primary" size="sm">
            {t.dashboard.contracts.browsePackages}
          </Button>
        </Link>
      </div>

      <DataTable
        rows={visibleRows}
        columns={columns}
        getRowKey={(r) => r.id}
        searchable
        searchFilter={(r, q) =>
          r.id.toLowerCase().includes(q) || r.packageName.toLowerCase().includes(q)
        }
        filterOptions={[
          { value: 'all', label: t.common.filterAll },
          { value: 'active', label: t.common.statusLabels.active },
          { value: 'completed', label: t.common.statusLabels.completed },
        ]}
        activeFilter={statusFilter}
        onFilterChange={(v) => setStatusFilter(v as 'all' | 'active' | 'completed')}
        surface="dark"
      />
    </DashboardLayout>
  );
}
