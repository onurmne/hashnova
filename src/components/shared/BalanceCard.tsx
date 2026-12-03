import React from 'react';
import { StatusBadge } from './StatusBadge';

interface BalanceCardProps {
  title: string;
  value: string;
  subtitle: string;
  accent?: 'blue' | 'turquoise' | 'neutral';
  isSample?: boolean;
}

export function BalanceCard({
  title,
  value,
  subtitle,
  accent = 'neutral',
  isSample = false,
}: BalanceCardProps) {
  const accentRing =
    accent === 'blue'
      ? 'border-[#1677FF]/40'
      : accent === 'turquoise'
        ? 'border-[#20D6C5]/40'
        : 'border-[#1E3354]';

  return (
    <div
      className={`rounded-xl bg-[#111E32] border ${accentRing} p-5 flex flex-col justify-between gap-3`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#8292A8]">{title}</span>
        {isSample && <StatusBadge status="sample" surface="dark" />}
      </div>
      <div>
        <div className="font-display text-2xl font-bold text-white tracking-tight tabular-nums">
          {value}
        </div>
        <p className="text-xs text-[#8292A8] mt-1 leading-relaxed">{subtitle}</p>
      </div>
    </div>
  );
}
