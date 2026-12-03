import React, { useState } from 'react';
import type { SampleTransactionRecord } from '../../data/platformData';
import { useAppState } from '../../context/AppStateContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatUsdt } from '../../utils/mining';
import { DataTable, type DataTableColumn } from '../../components/shared/DataTable';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { DashboardLayout } from './DashboardLayout';

export function TransactionsPage() {
  const { t } = useLanguage();
  const { transactions } = useAppState();
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const visibleRows =
    typeFilter === 'all' ? transactions : transactions.filter((tx) => tx.type === typeFilter);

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
      key: 'network',
      header: t.dashboard.transactions.columns.network,
      render: (r) => <span className="text-xs text-[#8292A8]">{r.network}</span>,
    },
    {
      key: 'reference',
      header: t.dashboard.transactions.columns.reference,
      render: (r) => <span className="font-mono text-xs">{r.reference}</span>,
    },
    {
      key: 'status',
      header: t.dashboard.transactions.columns.status,
      render: (r) => <StatusBadge status={r.status} surface="dark" />,
    },
  ];

  return (
    <DashboardLayout
      title={t.dashboard.transactions.title}
      subtitle={t.dashboard.transactions.subtitle}
    >
      <DataTable
        rows={visibleRows}
        columns={columns}
        getRowKey={(r) => r.id}
        searchable
        searchFilter={(r, q) =>
          r.id.toLowerCase().includes(q) ||
          r.reference.toLowerCase().includes(q) ||
          t.dashboard.transactions.typeLabels[r.type].toLowerCase().includes(q)
        }
        filterOptions={[
          { value: 'all', label: t.common.filterAll },
          { value: 'deposit', label: t.dashboard.transactions.typeLabels.deposit },
          { value: 'withdrawal', label: t.dashboard.transactions.typeLabels.withdrawal },
          { value: 'mining_reward', label: t.dashboard.transactions.typeLabels.mining_reward },
        ]}
        activeFilter={typeFilter}
        onFilterChange={setTypeFilter}
        surface="dark"
      />
    </DashboardLayout>
  );
}
