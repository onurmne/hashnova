import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { BalanceCard } from '../../components/shared/BalanceCard';
import { Button } from '../../components/shared/Button';
import { DashboardLayout } from './DashboardLayout';

export function ReferralsPage() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const linkValue = t.dashboard.referrals.referralCodePlaceholder;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(linkValue);
      setCopied(true);
      showToast(t.common.copied, 'info');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(linkValue, 'info');
    }
  };

  return (
    <DashboardLayout
      title={t.dashboard.referrals.title}
      subtitle={t.dashboard.referrals.subtitle}
    >
      <div className="p-4 rounded-xl bg-[#111E32] border border-[#1E3354] text-sm text-slate-200">
        {t.dashboard.referrals.programPending}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
        <BalanceCard
          title={t.dashboard.referrals.invitedCountLabel}
          value="0"
          subtitle={t.common.comingSoon}
        />
        <BalanceCard
          title={t.dashboard.referrals.rewardsLabel}
          value="0.00 USDT"
          subtitle={t.common.comingSoon}
          accent="turquoise"
        />
      </div>

      <div className="rounded-xl bg-[#111E32] border border-[#1E3354] p-6 max-w-2xl space-y-3">
        <p className="text-xs font-medium text-[#8292A8]">
          {t.dashboard.referrals.referralCodeLabel}
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            readOnly
            aria-label={t.dashboard.referrals.referralCodeLabel}
            value={linkValue}
            className="flex-1 px-3.5 py-2.5 text-xs font-mono rounded-lg bg-[#080F1D] border border-[#1E3354] text-slate-200"
          />
          <Button variant="secondary" size="md" onClick={handleCopy}>
            {copied ? (
              <Check className="w-4 h-4 text-[#22C55E]" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{copied ? t.common.copied : t.common.copy}</span>
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
