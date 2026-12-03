import React, { useMemo, useState } from 'react';
import { SAMPLE_PUBLIC_PAYMENTS } from '../../data/platformData';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatUsdt } from '../../utils/mining';
import { DataTable, type DataTableColumn } from '../../components/shared/DataTable';
import { PublicLayout } from '../../components/shared/PublicLayout';
import { StatusBadge } from '../../components/shared/StatusBadge';

interface PaymentRow {
  id: string;
  txHash: string;
  type: string;
  amount: string;
  network: string;
  timestamp: string;
  status: 'completed' | 'pending';
}

export function PaymentsPage() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'deposits' | 'withdrawals'>('all');

  const allRows: PaymentRow[] = useMemo(
    () =>
      SAMPLE_PUBLIC_PAYMENTS.map((p) => ({
        id: p.id,
        txHash: `${p.txHash.slice(0, 10)}…${p.txHash.slice(-8)}`,
        type: p.type === 'deposit' ? t.paymentsPage.filterDeposits : t.paymentsPage.filterWithdrawals,
        amount: formatUsdt(p.amountUsdt),
        network: p.network,
        timestamp: p.timestamp,
        status: p.status,
      })),
    [t]
  );

  const rows = useMemo(() => {
    if (filter === 'deposits') {
      return allRows.filter((_, i) => SAMPLE_PUBLIC_PAYMENTS[i].type === 'deposit');
    }
    if (filter === 'withdrawals') {
      return allRows.filter((_, i) => SAMPLE_PUBLIC_PAYMENTS[i].type === 'withdrawal');
    }
    return allRows;
  }, [allRows, filter]);

  const columns: DataTableColumn<PaymentRow>[] = [
    {
      key: 'txHash',
      header: t.paymentsPage.columns.txHash,
      render: (r) => <span className="font-mono text-xs text-[#20D6C5]">{r.txHash}</span>,
    },
    { key: 'type', header: t.paymentsPage.columns.type, render: (r) => r.type },
    {
      key: 'amount',
      header: t.paymentsPage.columns.amount,
      align: 'right',
      render: (r) => <span className="font-mono tabular-nums">{r.amount}</span>,
    },
    { key: 'network', header: t.paymentsPage.columns.network, render: (r) => r.network },
    { key: 'timestamp', header: t.paymentsPage.columns.timestamp, render: (r) => r.timestamp },
    {
      key: 'status',
      header: t.paymentsPage.columns.status,
      render: (r) => <StatusBadge status={r.status} surface="dark" />,
    },
  ];

  return (
    <PublicLayout>
      <section className="bg-[#080F1D] text-white py-14 lg:py-18 border-b border-[#1E3354]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            {t.paymentsPage.pageTitle}
          </h1>
          <p className="text-base text-[#8292A8] max-w-2xl leading-relaxed">
            {t.paymentsPage.pageSubtitle}
          </p>
        </div>
      </section>

      <section className="bg-[#080F1D] text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="p-3.5 rounded-xl bg-[#111E32] border border-[#1E3354] text-xs text-[#8292A8]">
            {t.common.sampleDataNotice}
          </div>
          <DataTable
            rows={rows}
            columns={columns}
            getRowKey={(r) => r.id}
            filterOptions={[
              { value: 'all', label: t.paymentsPage.filterAll },
              { value: 'deposits', label: t.paymentsPage.filterDeposits },
              { value: 'withdrawals', label: t.paymentsPage.filterWithdrawals },
            ]}
            activeFilter={filter}
            onFilterChange={(v) => setFilter(v as 'all' | 'deposits' | 'withdrawals')}
            surface="dark"
          />
        </div>
      </section>
    </PublicLayout>
  );
}
