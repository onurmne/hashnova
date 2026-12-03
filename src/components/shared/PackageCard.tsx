import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { MiningPackageSpec } from '../../data/platformData';
import {
  calculatePackageRewards,
  formatDurationDays,
  formatHashrate,
  formatUsdt,
} from '../../utils/mining';
import { useLanguage } from '../../i18n/LanguageContext';
import { Button } from './Button';
import { StatusBadge } from './StatusBadge';

interface PackageCardProps {
  pkg: MiningPackageSpec;
  surface?: 'dark' | 'light';
  onViewDetails: (pkg: MiningPackageSpec) => void;
}

export function PackageCard({ pkg, surface = 'light', onViewDetails }: PackageCardProps) {
  const { t } = useLanguage();
  const tierCopy = t.packages.tiers[pkg.id];
  const projection = calculatePackageRewards(pkg);

  const isLight = surface === 'light';
  const cardSurface = isLight
    ? pkg.featured
      ? 'bg-white border-[#1677FF] shadow-md'
      : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
    : pkg.featured
      ? 'bg-[#111E32] border-[#1677FF] shadow-lg'
      : 'bg-[#111E32] border-[#1E3354] hover:border-[#2C4A78]';

  const titleColor = isLight ? 'text-[#080F1D]' : 'text-white';
  const mutedColor = isLight ? 'text-slate-600' : 'text-[#8292A8]';
  const dividerColor = isLight ? 'border-slate-100' : 'border-[#1E3354]';
  const valueColor = isLight ? 'text-[#080F1D]' : 'text-slate-100';
  const accentColor = isLight ? 'text-[#0D7A6F]' : 'text-[#20D6C5]';

  return (
    <article
      className={`flex flex-col justify-between rounded-xl border p-6 transition-all duration-150 ${cardSurface}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <p className={`text-xs font-medium mb-1 ${mutedColor}`}>{tierCopy.audience}</p>
            <h3 className={`font-display text-xl font-bold tracking-tight ${titleColor}`}>
              {tierCopy.name}
            </h3>
          </div>
          {pkg.featured ? (
            <StatusBadge status="active" surface={surface} />
          ) : (
            <StatusBadge status="operational" surface={surface} />
          )}
        </div>

        <p className={`text-sm leading-relaxed mb-5 ${mutedColor}`}>{tierCopy.summary}</p>

        {/* Primary price + daily reward highlight */}
        <div
          className={`mb-4 rounded-lg px-3.5 py-3 ${
            isLight ? 'bg-slate-50 border border-slate-100' : 'bg-[#080F1D] border border-[#1E3354]'
          }`}
        >
          <div className="flex items-baseline justify-between gap-2">
            <span className={`text-xs ${mutedColor}`}>{t.packages.labels.price}</span>
            <span className={`font-display text-lg font-bold tabular-nums ${titleColor}`}>
              {formatUsdt(projection.priceUsdt)}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2 mt-1.5">
            <span className={`text-xs ${mutedColor}`}>{t.packages.labels.dailyReward}</span>
            <span className={`font-mono text-sm font-semibold tabular-nums ${accentColor}`}>
              ≈ {formatUsdt(projection.estimatedDailyRewardUsdt)}
            </span>
          </div>
        </div>

        <dl className={`divide-y ${dividerColor} border-t border-b ${dividerColor} text-sm`}>
          <div className="flex items-center justify-between py-2.5 gap-3">
            <dt className={mutedColor}>{t.packages.labels.hashrate}</dt>
            <dd className={`font-mono font-medium tabular-nums ${valueColor}`}>
              {formatHashrate(projection.hashrateMh)}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5 gap-3">
            <dt className={mutedColor}>{t.packages.labels.duration}</dt>
            <dd className={`font-medium ${valueColor}`}>
              {formatDurationDays(projection.durationDays)}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5 gap-3">
            <dt className={mutedColor}>{t.packages.labels.dailyRate}</dt>
            <dd className={`font-mono font-medium tabular-nums ${valueColor}`}>
              {projection.dailyRatePercent.toFixed(2)}%
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5 gap-3">
            <dt className={mutedColor}>{t.packages.labels.totalRewards}</dt>
            <dd className={`font-mono font-medium tabular-nums ${accentColor}`}>
              ≈ {formatUsdt(projection.estimatedTotalRewardsUsdt)}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5 gap-3">
            <dt className={mutedColor}>{t.packages.labels.roi}</dt>
            <dd className={`font-mono font-semibold tabular-nums ${accentColor}`}>
              ≈ {projection.roiPercent}%
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5 gap-3">
            <dt className={mutedColor}>{t.packages.labels.totalPayout}</dt>
            <dd className={`font-mono font-semibold tabular-nums ${accentColor}`}>
              ≈ {formatUsdt(projection.estimatedTotalPayoutUsdt)}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-6">
        <Button
          variant={pkg.featured ? 'primary' : isLight ? 'outlineLight' : 'secondary'}
          fullWidth
          onClick={() => onViewDetails(pkg)}
        >
          <span>{t.packages.labels.detailsButton}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      </div>
    </article>
  );
}
