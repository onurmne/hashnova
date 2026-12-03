import React, { useState } from 'react';
import { Receipt } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { DataTable, type DataTableColumn } from '../../components/shared/DataTable';
import { PublicLayout } from '../../components/shared/PublicLayout';

interface VerifiedPaymentRow {
  txHash: string;
  type: string;
  amount: string;
  network: string;
  timestamp: string;
  status: string;
}

export function PaymentsPage() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'deposits' | 'withdrawals'>('all');

  // Zero fake transactions: verified on-chain records populate only when TRC20 verifier connects
  const verifiedRows: VerifiedPaymentRow[] = [];

  const columns: DataTableColumn<VerifiedPaymentRow>[] = [
    { key: 'txHash', header: t.paymentsPage.columns.txHash, render: (r) => r.txHash },
    { key: 'type', header: t.paymentsPage.columns.type, render: (r) => r.type },
    {
      key: 'amount',
      header: t.paymentsPage.columns.amount,
      align: 'right',
      render: (r) => r.amount,
    },
    { key: 'network', header: t.paymentsPage.columns.network, render: (r) => r.network },
    { key: 'timestamp', header: t.paymentsPage.columns.timestamp, render: (r) => r.timestamp },
    { key: 'status', header: t.paymentsPage.columns.status, render: (r) => r.status },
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DataTable
            rows={verifiedRows}
            columns={columns}
            getRowKey={(r) => r.txHash}
            filterOptions={[
              { value: 'all', label: t.paymentsPage.filterAll },
              { value: 'deposits', label: t.paymentsPage.filterDeposits },
              { value: 'withdrawals', label: t.paymentsPage.filterWithdrawals },
            ]}
            activeFilter={filter}
            onFilterChange={(v) => setFilter(v as 'all' | 'deposits' | 'withdrawals')}
            emptyTitle={t.paymentsPage.emptyTitle}
            emptyDescription={t.paymentsPage.emptyDescription}
            surface="dark"
          />
          <div className="mt-6 flex items-center gap-2 text-xs text-[#8292A8]">
            <Receipt className="w-4 h-4 text-[#20D6C5]" aria-hidden="true" />
            <span>{t.common.networkTrc20}</span>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
