import React, { useState } from 'react';
import {
  Activity,
  ArrowDownToLine,
  ArrowUpFromLine,
  Bell,
  Cpu,
  DollarSign,
  FileText,
  Layers,
  LayoutDashboard,
  LifeBuoy,
  Package,
  ScrollText,
  Server,
  Settings,
  Users,
} from 'lucide-react';
import {
  MINING_PACKAGES,
  SYSTEM_COMPONENTS,
  type AdminSampleAuditLog,
  type AdminSampleTicket,
  type AdminSampleUser,
  type SampleContractRecord,
  type SampleTransactionRecord,
} from '../../data/platformData';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { INTEGRATION_MANIFEST } from '../../services/api';
import { calculatePackageRewards, formatHashrate, formatUsdt } from '../../utils/mining';
import { BalanceCard } from '../../components/shared/BalanceCard';
import { Button } from '../../components/shared/Button';
import { DataTable, type DataTableColumn } from '../../components/shared/DataTable';
import { Modal } from '../../components/shared/Modal';
import { StatisticsCard } from '../../components/shared/StatisticsCard';
import { StatusBadge } from '../../components/shared/StatusBadge';

export type AdminSectionId =
  | 'overview'
  | 'users'
  | 'packages'
  | 'deposits'
  | 'withdrawals'
  | 'contracts'
  | 'infrastructure'
  | 'pools'
  | 'finance'
  | 'tickets'
  | 'notifications'
  | 'auditLogs'
  | 'settings';

export const ADMIN_NAV_ICONS: Record<AdminSectionId, React.ComponentType<{ className?: string }>> = {
  overview: LayoutDashboard,
  users: Users,
  packages: Package,
  deposits: ArrowDownToLine,
  withdrawals: ArrowUpFromLine,
  contracts: FileText,
  infrastructure: Server,
  pools: Layers,
  finance: DollarSign,
  tickets: LifeBuoy,
  notifications: Bell,
  auditLogs: ScrollText,
  settings: Settings,
};

interface DetailModalPayload {
  title: string;
  entries: Array<{ label: string; value: string }>;
  footerNote?: string;
}

export function AdminSectionContent({ section }: { section: AdminSectionId }) {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const {
    adminUsers,
    updateAdminUserStatus,
    transactions,
    contracts,
    adminTickets,
    updateTicketStatus,
    auditLogs,
    appendAuditLog,
    emergencyPause,
    ledger,
  } = useAppState();

  const [userFilter, setUserFilter] = useState<'all' | 'active' | 'pending' | 'suspended'>('all');
  const [ticketFilter, setTicketFilter] = useState<'all' | 'open' | 'pending' | 'closed'>('all');
  const [detail, setDetail] = useState<DetailModalPayload | null>(null);
  const [noticeText, setNoticeText] = useState('');

  const depositRows = transactions.filter((tx) => tx.type === 'deposit');
  const withdrawalRows = transactions.filter((tx) => tx.type === 'withdrawal');

  const userColumns: DataTableColumn<AdminSampleUser>[] = [
    {
      key: 'id',
      header: 'ID',
      render: (u) => <span className="font-mono text-xs">{u.id}</span>,
    },
    { key: 'fullName', header: t.dashboard.profile.fullNameLabel, render: (u) => u.fullName },
    {
      key: 'email',
      header: t.dashboard.profile.emailLabel,
      render: (u) => <span className="font-mono text-xs text-[#8292A8]">{u.email}</span>,
    },
    {
      key: 'contracts',
      header: t.admin.sections.contracts,
      align: 'right',
      render: (u) => <span className="font-mono">{u.contractsCount}</span>,
    },
    {
      key: 'status',
      header: t.dashboard.contracts.columns.status,
      render: (u) => <StatusBadge status={u.status} surface="dark" />,
    },
    {
      key: 'actions',
      header: t.common.viewDetails,
      align: 'right',
      render: (u) => (
        <Button
          size="sm"
          variant="ghost"
          onClick={(e) => {
            e.stopPropagation();
            setDetail({
              title: `${t.admin.detailModalTitle}: ${u.id}`,
              entries: [
                { label: t.dashboard.profile.fullNameLabel, value: u.fullName },
                { label: t.dashboard.profile.emailLabel, value: u.email },
                { label: 'Role', value: u.role },
                { label: 'Created', value: u.createdAt },
              ],
              footerNote: t.admin.noLiveAuthWarning,
            });
          }}
        >
          {t.common.viewDetails}
        </Button>
      ),
    },
  ];

  const txColumns: DataTableColumn<SampleTransactionRecord>[] = [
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
      key: 'amount',
      header: t.dashboard.transactions.columns.amount,
      align: 'right',
      render: (r) => <span className="font-mono">{formatUsdt(r.amountUsdt)}</span>,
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

  const contractColumns: DataTableColumn<SampleContractRecord>[] = [
    {
      key: 'id',
      header: t.dashboard.contracts.columns.id,
      render: (c) => <span className="font-mono text-xs">{c.id}</span>,
    },
    {
      key: 'package',
      header: t.dashboard.contracts.columns.package,
      render: (c) => c.packageName,
    },
    {
      key: 'principal',
      header: t.dashboard.contracts.columns.principal,
      align: 'right',
      render: (c) => <span className="font-mono">{formatUsdt(c.allocatedPrincipalUsdt)}</span>,
    },
    {
      key: 'period',
      header: t.dashboard.contracts.columns.period,
      render: (c) => (
        <span className="font-mono text-xs text-[#8292A8]">
          {c.startDate} – {c.endDate}
        </span>
      ),
    },
    {
      key: 'status',
      header: t.dashboard.contracts.columns.status,
      render: (c) => <StatusBadge status={c.status} surface="dark" />,
    },
  ];

  const ticketColumns: DataTableColumn<AdminSampleTicket>[] = [
    {
      key: 'id',
      header: 'ID',
      render: (tk) => <span className="font-mono text-xs">{tk.id}</span>,
    },
    {
      key: 'user',
      header: t.dashboard.profile.emailLabel,
      render: (tk) => <span className="font-mono text-xs text-[#8292A8]">{tk.userEmail}</span>,
    },
    { key: 'subject', header: t.contactPage.subjectLabel, render: (tk) => tk.subject },
    {
      key: 'status',
      header: t.dashboard.contracts.columns.status,
      render: (tk) => <StatusBadge status={tk.status} surface="dark" />,
    },
    {
      key: 'action',
      header: t.common.viewDetails,
      align: 'right',
      render: (tk) => (
        <Button
          size="sm"
          variant="secondary"
          onClick={(e) => {
            e.stopPropagation();
            const nextStatus = tk.status === 'open' ? 'closed' : 'open';
            updateTicketStatus(tk.id, nextStatus);
            showToast(t.admin.actionRecordedToast, 'info');
          }}
        >
          {tk.status === 'open' ? t.common.statusLabels.closed : t.common.statusLabels.open}
        </Button>
      ),
    },
  ];

  const auditColumns: DataTableColumn<AdminSampleAuditLog>[] = [
    {
      key: 'id',
      header: 'ID',
      render: (a) => <span className="font-mono text-xs">{a.id}</span>,
    },
    {
      key: 'timestamp',
      header: t.paymentsPage.columns.timestamp,
      render: (a) => <span className="font-mono text-xs text-[#8292A8]">{a.timestamp}</span>,
    },
    { key: 'actor', header: 'Actor', render: (a) => a.actor },
    { key: 'action', header: 'Action', render: (a) => a.action },
    {
      key: 'severity',
      header: t.dashboard.contracts.columns.status,
      render: (a) => (
        <StatusBadge status={a.severity === 'warning' ? 'warning' : 'operational'} surface="dark" />
      ),
    },
  ];

  const renderSection = () => {
    switch (section) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <BalanceCard
                title={t.admin.overviewStats.prototypeUsers}
                value={String(adminUsers.length)}
                subtitle={t.common.sampleDataBadge}
                accent="blue"
              />
              <BalanceCard
                title={t.admin.overviewStats.pendingDeposits}
                value={String(depositRows.length)}
                subtitle={t.common.networkTrc20}
              />
              <BalanceCard
                title={t.admin.overviewStats.pendingWithdrawals}
                value={String(withdrawalRows.length)}
                subtitle={t.common.networkTrc20}
                accent="turquoise"
              />
              <StatisticsCard
                label={t.admin.overviewStats.infrastructureState}
                value={
                  emergencyPause
                    ? t.common.statusLabels.suspended
                    : t.common.infrastructurePending
                }
                status={emergencyPause ? 'error' : 'pending'}
              />
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <h2 className="font-display text-base font-semibold text-white">
                  {t.admin.sections.users}
                </h2>
                <DataTable
                  rows={adminUsers}
                  columns={userColumns}
                  getRowKey={(u) => u.id}
                  onRowClick={(u) =>
                    setDetail({
                      title: `${t.admin.detailModalTitle}: ${u.id}`,
                      entries: [
                        { label: t.dashboard.profile.fullNameLabel, value: u.fullName },
                        { label: t.dashboard.profile.emailLabel, value: u.email },
                        { label: 'Created', value: u.createdAt },
                      ],
                      footerNote: t.admin.noLiveAuthWarning,
                    })
                  }
                  surface="dark"
                />
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-base font-semibold text-white">
                  {t.admin.sections.auditLogs}
                </h2>
                <DataTable
                  rows={auditLogs.slice(0, 5)}
                  columns={auditColumns}
                  getRowKey={(a) => a.id}
                  surface="dark"
                />
              </div>
            </div>
          </div>
        );

      case 'users': {
        const filtered =
          userFilter === 'all'
            ? adminUsers
            : adminUsers.filter((u) => u.status === userFilter);
        return (
          <DataTable
            rows={filtered}
            columns={userColumns}
            getRowKey={(u) => u.id}
            searchable
            searchFilter={(u, q) =>
              u.fullName.toLowerCase().includes(q) ||
              u.email.toLowerCase().includes(q) ||
              u.id.toLowerCase().includes(q)
            }
            filterOptions={[
              { value: 'all', label: t.common.filterAll },
              { value: 'active', label: t.common.statusLabels.active },
              { value: 'pending', label: t.common.statusLabels.pending },
              { value: 'suspended', label: t.common.statusLabels.suspended },
            ]}
            activeFilter={userFilter}
            onFilterChange={(v) =>
              setUserFilter(v as 'all' | 'active' | 'pending' | 'suspended')
            }
            onRowClick={(u) =>
              setDetail({
                title: `${t.admin.detailModalTitle}: ${u.id}`,
                entries: [
                  { label: t.dashboard.profile.fullNameLabel, value: u.fullName },
                  { label: t.dashboard.profile.emailLabel, value: u.email },
                  { label: 'Status', value: u.status },
                ],
                footerNote: t.admin.noLiveAuthWarning,
              })
            }
            surface="dark"
          />
        );
      }

      case 'packages':
        return (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#111E32] border border-[#1E3354] text-sm text-slate-300">
              {t.packages.pendingNotice}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {MINING_PACKAGES.map((pkg) => {
                const projection = calculatePackageRewards(pkg);
                return (
                <div
                  key={pkg.id}
                  className="rounded-xl bg-[#111E32] border border-[#1E3354] p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {t.packages.tiers[pkg.id].name}
                    </h3>
                    <StatusBadge status={pkg.featured ? 'active' : 'operational'} surface="dark" />
                  </div>
                  <p className="text-xs text-[#8292A8]">{t.packages.tiers[pkg.id].summary}</p>
                  <dl className="text-xs space-y-1.5 pt-2 border-t border-[#1E3354]">
                    <div className="flex justify-between">
                      <dt className="text-[#8292A8]">{t.packages.labels.price}</dt>
                      <dd className="font-mono text-white tabular-nums">{formatUsdt(projection.priceUsdt)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#8292A8]">{t.packages.labels.hashrate}</dt>
                      <dd className="font-mono text-white tabular-nums">{formatHashrate(projection.hashrateMh)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#8292A8]">{t.packages.labels.dailyRate}</dt>
                      <dd className="font-mono text-[#20D6C5] tabular-nums">{projection.dailyRatePercent.toFixed(2)}%</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#8292A8]">{t.packages.labels.roi}</dt>
                      <dd className="font-mono text-[#20D6C5] tabular-nums">≈ {projection.roiPercent}%</dd>
                    </div>
                  </dl>
                </div>
              );
              })}
            </div>
          </div>
        );

      case 'deposits':
      case 'withdrawals': {
        const rows = section === 'deposits' ? depositRows : withdrawalRows;
        return (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#111E32] border border-[#F59E0B]/35 text-xs sm:text-sm text-[#FCD34D]">
              {t.admin.noLiveAuthWarning}
            </div>
            <DataTable
              rows={rows}
              columns={txColumns}
              getRowKey={(r) => r.id}
              searchable
              searchFilter={(r, q) =>
                r.id.toLowerCase().includes(q) || r.reference.toLowerCase().includes(q)
              }
              onRowClick={(r) =>
                setDetail({
                  title: `${t.admin.detailModalTitle}: ${r.id}`,
                  entries: [
                    { label: t.dashboard.transactions.columns.date, value: r.date },
                    { label: t.dashboard.transactions.columns.amount, value: formatUsdt(r.amountUsdt) },
                    { label: t.dashboard.transactions.columns.network, value: r.network },
                    { label: t.dashboard.transactions.columns.reference, value: r.reference },
                  ],
                  footerNote: t.admin.noLiveAuthWarning,
                })
              }
              surface="dark"
            />
          </div>
        );
      }

      case 'contracts':
        return (
          <DataTable
            rows={contracts}
            columns={contractColumns}
            getRowKey={(c) => c.id}
            searchable
            searchFilter={(c, q) =>
              c.id.toLowerCase().includes(q) || c.packageName.toLowerCase().includes(q)
            }
            surface="dark"
          />
        );

      case 'infrastructure':
      case 'pools':
        return (
          <div className="space-y-5">
            <div className="p-4 rounded-xl bg-[#111E32] border border-[#F59E0B]/35 text-sm text-[#FCD34D]">
              {t.statisticsPage.pendingNoticeBody}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SYSTEM_COMPONENTS.map((comp) => (
                <StatisticsCard
                  key={comp.id}
                  label={t.statusPage.components[comp.id].name}
                  value={t.common.statusLabels[comp.state]}
                  caption={comp.integrationTarget}
                  status={comp.state}
                />
              ))}
            </div>
          </div>
        );

      case 'finance':
        return (
          <div className="space-y-5">
            <div className="p-4 rounded-xl bg-[#111E32] border border-[#F59E0B]/35 text-sm text-[#FCD34D]">
              {t.admin.noLiveAuthWarning}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <BalanceCard
                title={t.dashboard.overview.cards.availableBalance}
                value={formatUsdt(ledger.availableBalanceUsdt)}
                subtitle={t.common.sampleDataBadge}
                accent="blue"
              />
              <BalanceCard
                title={t.dashboard.overview.cards.contractBalance}
                value={formatUsdt(ledger.contractBalanceUsdt)}
                subtitle={t.common.sampleDataBadge}
              />
              <BalanceCard
                title={t.dashboard.overview.cards.realizedRewards}
                value={formatUsdt(ledger.realizedMiningRewardsUsdt)}
                subtitle={t.common.sampleDataBadge}
                accent="turquoise"
              />
            </div>
          </div>
        );

      case 'tickets': {
        const filteredTickets =
          ticketFilter === 'all'
            ? adminTickets
            : adminTickets.filter((tk) => tk.status === ticketFilter);
        return (
          <DataTable
            rows={filteredTickets}
            columns={ticketColumns}
            getRowKey={(tk) => tk.id}
            searchable
            searchFilter={(tk, q) =>
              tk.subject.toLowerCase().includes(q) || tk.userEmail.toLowerCase().includes(q)
            }
            filterOptions={[
              { value: 'all', label: t.common.filterAll },
              { value: 'open', label: t.common.statusLabels.open },
              { value: 'pending', label: t.common.statusLabels.pending },
              { value: 'closed', label: t.common.statusLabels.closed },
            ]}
            activeFilter={ticketFilter}
            onFilterChange={(v) =>
              setTicketFilter(v as 'all' | 'open' | 'pending' | 'closed')
            }
            surface="dark"
          />
        );
      }

      case 'notifications':
        return (
          <div className="max-w-xl rounded-xl bg-[#111E32] border border-[#1E3354] p-6 space-y-4">
            <h2 className="font-display text-base font-semibold text-white">
              {t.admin.sections.notifications}
            </h2>
            <p className="text-xs text-[#8292A8]">{t.admin.noLiveAuthWarning}</p>
            <textarea
              rows={4}
              value={noticeText}
              onChange={(e) => setNoticeText(e.target.value)}
              placeholder={t.contactPage.messageLabel}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#080F1D] border border-[#1E3354] text-white focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
            />
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                if (!noticeText.trim()) return;
                appendAuditLog(`Drafted announcement: ${noticeText.slice(0, 40)}`, 'Notifications');
                setNoticeText('');
                showToast(t.admin.actionRecordedToast, 'info');
              }}
            >
              {t.common.submit}
            </Button>
          </div>
        );

      case 'auditLogs':
        return (
          <DataTable
            rows={auditLogs}
            columns={auditColumns}
            getRowKey={(a) => a.id}
            searchable
            searchFilter={(a, q) =>
              a.action.toLowerCase().includes(q) || a.target.toLowerCase().includes(q)
            }
            surface="dark"
          />
        );

      case 'settings':
        return (
          <div className="rounded-xl bg-[#111E32] border border-[#1E3354] p-6 space-y-4 max-w-2xl">
            <h2 className="font-display text-base font-semibold text-white">
              {t.admin.sections.settings}
            </h2>
            <dl className="divide-y divide-[#1E3354] text-sm">
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#8292A8]">Supabase Auth</dt>
                <dd>
                  <StatusBadge status="pending" surface="dark" />
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#8292A8]">Supabase PostgreSQL</dt>
                <dd className="font-mono text-xs text-slate-300">
                  {INTEGRATION_MANIFEST.supabaseDatabase.tables.length} tables prepared
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#8292A8]">USDT TRC20 Verifier</dt>
                <dd>
                  <StatusBadge status="pending" surface="dark" />
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#8292A8]">Scrypt Mining API</dt>
                <dd>
                  <StatusBadge status="unavailable" surface="dark" />
                </dd>
              </div>
            </dl>
          </div>
        );
    }
  };

  return (
    <>
      {renderSection()}

      <Modal
        open={Boolean(detail)}
        onClose={() => setDetail(null)}
        title={detail?.title ?? t.admin.detailModalTitle}
        footer={
          <div className="flex items-center justify-between w-full gap-3">
            {detail?.title.includes('USR-') && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  const id = detail.title.split(': ')[1];
                  if (id) {
                    updateAdminUserStatus(id, 'active');
                    showToast(t.admin.actionRecordedToast, 'info');
                  }
                  setDetail(null);
                }}
              >
                {t.common.statusLabels.active}
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={() => setDetail(null)}>
              {t.common.close}
            </Button>
          </div>
        }
      >
        {detail && (
          <div className="space-y-4">
            <dl className="rounded-lg bg-[#080F1D] border border-[#1E3354] divide-y divide-[#1E3354] text-xs">
              {detail.entries.map((item) => (
                <div key={item.label} className="px-4 py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#8292A8]">{item.label}</dt>
                  <dd className="font-mono text-white text-right">{item.value}</dd>
                </div>
              ))}
            </dl>
            {detail.footerNote && (
              <div className="p-3 rounded-lg bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs text-[#FCD34D]">
                {detail.footerNote}
              </div>
            )}
          </div>
        )}
      </Modal>
    </>
  );
}
