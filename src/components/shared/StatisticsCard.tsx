import React from 'react';
import { StatusBadge, type StatusKind } from './StatusBadge';

interface StatisticsCardProps {
  label: string;
  value: string;
  caption?: string;
  status?: StatusKind;
  statusLabel?: string;
  surface?: 'dark' | 'light';
}

export function StatisticsCard({
  label,
  value,
  caption,
  status = 'pending',
  statusLabel,
  surface = 'dark',
}: StatisticsCardProps) {
  const isLight = surface === 'light';

  return (
    <div
      className={`rounded-xl border p-5 flex flex-col justify-between gap-3 ${
        isLight
          ? 'bg-white border-slate-200 text-[#080F1D]'
          : 'bg-[#111E32] border-[#1E3354] text-white'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className={`text-xs font-medium ${isLight ? 'text-slate-600' : 'text-[#8292A8]'}`}>
          {label}
        </span>
        <StatusBadge status={status} label={statusLabel} surface={surface} />
      </div>
      <div>
        <div className="font-display text-xl font-bold tracking-tight tabular-nums">{value}</div>
        {caption && (
          <p className={`text-xs mt-1 ${isLight ? 'text-slate-500' : 'text-[#8292A8]'}`}>
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
