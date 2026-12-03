import React from 'react';
import { AlertTriangle, CheckCircle2, Clock, Info, MinusCircle, XCircle } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

export type StatusKind =
  | 'operational'
  | 'active'
  | 'pending'
  | 'unavailable'
  | 'completed'
  | 'cancelled'
  | 'comingSoon'
  | 'sample'
  | 'warning'
  | 'error'
  | 'open'
  | 'closed'
  | 'suspended';

interface StatusBadgeProps {
  status: StatusKind;
  label?: string;
  surface?: 'dark' | 'light';
  className?: string;
}

export function StatusBadge({
  status,
  label,
  surface = 'dark',
  className = '',
}: StatusBadgeProps) {
  const { t } = useLanguage();
  const displayLabel = label ?? t.common.statusLabels[status];

  const getTone = () => {
    switch (status) {
      case 'operational':
      case 'active':
      case 'completed':
        return {
          icon: CheckCircle2,
          dark: 'bg-[#22C55E]/12 text-[#4ADE80] border-[#22C55E]/30',
          light: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        };
      case 'pending':
      case 'warning':
      case 'open':
        return {
          icon: Clock,
          dark: 'bg-[#F59E0B]/12 text-[#FBBF24] border-[#F59E0B]/30',
          light: 'bg-amber-50 text-amber-800 border-amber-200',
        };
      case 'unavailable':
      case 'error':
      case 'suspended':
        return {
          icon: XCircle,
          dark: 'bg-[#EF4444]/12 text-[#F87171] border-[#EF4444]/30',
          light: 'bg-red-50 text-red-700 border-red-200',
        };
      case 'comingSoon':
        return {
          icon: Info,
          dark: 'bg-[#1677FF]/15 text-[#60A5FA] border-[#1677FF]/35',
          light: 'bg-blue-50 text-blue-700 border-blue-200',
        };
      case 'sample':
        return {
          icon: AlertTriangle,
          dark: 'bg-[#20D6C5]/12 text-[#20D6C5] border-[#20D6C5]/30',
          light: 'bg-teal-50 text-teal-800 border-teal-200',
        };
      case 'cancelled':
      case 'closed':
      default:
        return {
          icon: MinusCircle,
          dark: 'bg-slate-700/40 text-[#8292A8] border-slate-600/40',
          light: 'bg-slate-100 text-slate-700 border-slate-300',
        };
    }
  };

  const tone = getTone();
  const Icon = tone.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium whitespace-nowrap shrink-0 ${
        surface === 'light' ? tone.light : tone.dark
      } ${className}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{displayLabel}</span>
    </span>
  );
}
