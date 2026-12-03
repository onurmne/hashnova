import React from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  surface?: 'dark' | 'light';
}

export function EmptyState({
  title,
  description,
  action,
  icon,
  surface = 'dark',
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center py-12 px-6 rounded-xl border ${
        surface === 'light'
          ? 'bg-white border-slate-200 text-slate-900'
          : 'bg-[#111E32] border-[#1E3354] text-white'
      }`}
    >
      <div
        className={`w-11 h-11 rounded-lg flex items-center justify-center mb-4 border ${
          surface === 'light'
            ? 'bg-slate-50 border-slate-200 text-slate-500'
            : 'bg-[#080F1D] border-[#1E3354] text-[#20D6C5]'
        }`}
      >
        {icon ?? <Inbox className="w-5 h-5" aria-hidden="true" />}
      </div>
      <h3 className="font-display text-base font-semibold mb-1.5">{title}</h3>
      <p
        className={`text-sm max-w-md leading-relaxed ${
          surface === 'light' ? 'text-slate-600' : 'text-[#8292A8]'
        }`}
      >
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
