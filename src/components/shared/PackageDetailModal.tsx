import React from 'react';
import { BellRing } from 'lucide-react';
import type { MiningPackageSpec } from '../../data/platformData';
import {
  calculatePackageRewards,
  formatDurationDays,
  formatHashrate,
  formatUsdt,
} from '../../utils/mining';
import { useLanguage } from '../../i18n/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { Button } from './Button';
import { Modal } from './Modal';
import { StatusBadge } from './StatusBadge';

interface PackageDetailModalProps {
  pkg: MiningPackageSpec | null;
  onClose: () => void;
}

export function PackageDetailModal({ pkg, onClose }: PackageDetailModalProps) {
  const { t } = useLanguage();
  const { showToast } = useToast();

  if (!pkg) return null;
  const tierCopy = t.packages.tiers[pkg.id];
  const projection = calculatePackageRewards(pkg);

  return (
    <Modal
      open={Boolean(pkg)}
      onClose={onClose}
      title={`${t.packages.modal.titlePrefix}: ${tierCopy.name}`}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>
            {t.common.close}
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              showToast(t.packages.modal.notifyConfirmed, 'info');
              onClose();
            }}
          >
            <BellRing className="w-4 h-4" aria-hidden="true" />
            <span>{t.packages.modal.notifyAction}</span>
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-[#8292A8]">{tierCopy.audience}</p>
          <StatusBadge status={pkg.featured ? 'active' : 'operational'} surface="dark" />
        </div>

        <p className="text-sm text-slate-200 leading-relaxed">{tierCopy.detailNotes}</p>

        {/* Reward summary strip */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-[#080F1D] border border-[#1E3354] px-3.5 py-3">
            <p className="text-[11px] uppercase tracking-wide text-[#8292A8] mb-1">
              {t.packages.labels.dailyReward}
            </p>
            <p className="font-mono text-base font-semibold text-[#20D6C5] tabular-nums">
              ≈ {formatUsdt(projection.estimatedDailyRewardUsdt)}
            </p>
          </div>
          <div className="rounded-lg bg-[#080F1D] border border-[#1E3354] px-3.5 py-3">
            <p className="text-[11px] uppercase tracking-wide text-[#8292A8] mb-1">
              {t.packages.labels.roi}
            </p>
            <p className="font-mono text-base font-semibold text-[#20D6C5] tabular-nums">
              ≈ {projection.roiPercent}%
            </p>
          </div>
        </div>

        <dl className="rounded-lg bg-[#080F1D] border border-[#1E3354] divide-y divide-[#1E3354] text-sm">
          <div className="flex items-center justify-between px-4 py-3">
            <dt className="text-[#8292A8]">{t.packages.labels.algorithm}</dt>
            <dd className="font-mono text-white">{pkg.algorithm}</dd>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <dt className="text-[#8292A8]">{t.packages.labels.settlement}</dt>
            <dd className="font-mono text-white">{pkg.settlementCurrency}</dd>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <dt className="text-[#8292A8]">{t.packages.labels.price}</dt>
            <dd className="font-mono text-white tabular-nums">{formatUsdt(projection.priceUsdt)}</dd>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <dt className="text-[#8292A8]">{t.packages.labels.hashrate}</dt>
            <dd className="font-mono text-white tabular-nums">
              {formatHashrate(projection.hashrateMh)}
            </dd>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <dt className="text-[#8292A8]">{t.packages.labels.duration}</dt>
            <dd className="text-slate-200">{formatDurationDays(projection.durationDays)}</dd>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <dt className="text-[#8292A8]">{t.packages.labels.dailyRate}</dt>
            <dd className="font-mono text-white tabular-nums">
              {projection.dailyRatePercent.toFixed(2)}% / day
            </dd>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <dt className="text-[#8292A8]">{t.packages.labels.totalRewards}</dt>
            <dd className="font-mono text-[#20D6C5] tabular-nums">
              ≈ {formatUsdt(projection.estimatedTotalRewardsUsdt)}
            </dd>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <dt className="text-[#8292A8]">{t.packages.labels.netProfit}</dt>
            <dd className="font-mono text-[#20D6C5] tabular-nums">
              ≈ {formatUsdt(projection.estimatedNetProfitUsdt)}
            </dd>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <dt className="text-[#8292A8]">{t.packages.labels.totalPayout}</dt>
            <dd className="font-mono font-semibold text-[#20D6C5] tabular-nums">
              ≈ {formatUsdt(projection.estimatedTotalPayoutUsdt)}
            </dd>
          </div>
        </dl>

        <div className="p-3.5 rounded-lg bg-[#1677FF]/10 border border-[#1677FF]/30 text-xs text-slate-200 leading-relaxed">
          {t.packages.modal.termsPendingNotice}
        </div>
      </div>
    </Modal>
  );
}
