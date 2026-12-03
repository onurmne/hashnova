import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { trc20ServiceStub } from '../../services/api';
import { formatUsdt } from '../../utils/mining';
import {
  ESTIMATED_TRC20_FEE_PLACEHOLDER,
  validateWithdrawalForm,
} from '../../utils/validation';
import { BalanceCard } from '../../components/shared/BalanceCard';
import { Button } from '../../components/shared/Button';
import { ConfirmationDialog } from '../../components/shared/ConfirmationDialog';
import { DashboardLayout } from './DashboardLayout';

export function WithdrawPage() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const { ledger, submitPrototypeWithdrawal } = useAppState();

  const [walletAddress, setWalletAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [errors, setErrors] = useState<{ walletAddress?: string; amount?: string }>({});
  const [confirmOpen, setConfirmOpen] = useState(false);

  const parsedAmount = Number(amount);
  const netReceive =
    Number.isFinite(parsedAmount) && parsedAmount > ESTIMATED_TRC20_FEE_PLACEHOLDER
      ? parsedAmount - ESTIMATED_TRC20_FEE_PLACEHOLDER
      : 0;

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = validateWithdrawalForm({
      walletAddress,
      amount,
      availableBalance: ledger.availableBalanceUsdt,
    });
    const keys = Object.keys(raw) as Array<'walletAddress' | 'amount'>;
    if (keys.length > 0) {
      const mapped: { walletAddress?: string; amount?: string } = {};
      for (const k of keys) {
        const code = raw[k];
        if (code) mapped[k] = t.validation[code];
      }
      setErrors(mapped);
      return;
    }

    setErrors({});
    setConfirmOpen(true);
  };

  const handleConfirmWithdrawal = async () => {
    await trc20ServiceStub.requestWithdrawal(walletAddress.trim(), parsedAmount);
    submitPrototypeWithdrawal(walletAddress.trim(), parsedAmount);
    setWalletAddress('');
    setAmount('');
    showToast(t.dashboard.withdraw.submittedToast, 'info');
  };

  return (
    <DashboardLayout
      title={t.dashboard.withdraw.title}
      subtitle={t.dashboard.withdraw.subtitle}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-4">
          <BalanceCard
            title={t.dashboard.withdraw.availableLabel}
            value={formatUsdt(ledger.availableBalanceUsdt)}
            subtitle={t.dashboard.overview.cards.availableSub}
            accent="blue"
          />

          <div className="p-4 rounded-xl bg-[#111E32] border border-[#1E3354] text-xs text-[#8292A8] leading-relaxed">
            {t.dashboard.withdraw.minimumNotice}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-xl bg-[#111E32] border border-[#1E3354] p-6">
          <form onSubmit={handleReview} noValidate className="space-y-4">
            <div className="flex items-center justify-between text-xs pb-3 border-b border-[#1E3354]">
              <span className="text-[#8292A8]">{t.dashboard.deposit.networkLabel}</span>
              <span className="font-mono font-semibold text-[#20D6C5]">
                {t.common.networkTrc20}
              </span>
            </div>

            <div>
              <label
                htmlFor="withdraw-wallet"
                className="block text-sm font-medium text-slate-200 mb-1.5"
              >
                {t.dashboard.withdraw.walletLabel}
              </label>
              <input
                id="withdraw-wallet"
                type="text"
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
                placeholder={t.dashboard.withdraw.walletPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg bg-[#080F1D] border border-[#1E3354] text-white placeholder:text-[#8292A8] focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
              />
              {errors.walletAddress && (
                <p className="text-xs text-[#EF4444] mt-1">{errors.walletAddress}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="withdraw-amount"
                className="block text-sm font-medium text-slate-200 mb-1.5"
              >
                {t.dashboard.withdraw.amountLabel}
              </label>
              <input
                id="withdraw-amount"
                type="number"
                step="0.01"
                min="25"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="25.00"
                className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg bg-[#080F1D] border border-[#1E3354] text-white placeholder:text-[#8292A8] focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
              />
              {errors.amount && <p className="text-xs text-[#EF4444] mt-1">{errors.amount}</p>}
            </div>

            <dl className="p-4 rounded-lg bg-[#080F1D] border border-[#1E3354] space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <dt className="text-[#8292A8]">{t.dashboard.withdraw.feeLabel}</dt>
                <dd className="font-mono text-slate-200">{t.dashboard.withdraw.feeValue}</dd>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#1E3354]">
                <dt className="text-slate-200 font-medium">
                  {t.dashboard.withdraw.netReceiveLabel}
                </dt>
                <dd className="font-mono font-semibold text-[#20D6C5]">
                  {formatUsdt(netReceive)}
                </dd>
              </div>
            </dl>

            <Button type="submit" variant="primary" fullWidth>
              {t.dashboard.withdraw.submitButton}
            </Button>
          </form>
        </div>
      </div>

      <ConfirmationDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmWithdrawal}
        title={t.dashboard.withdraw.confirmTitle}
        description={t.dashboard.withdraw.confirmBody}
        warningNote={t.dashboard.withdraw.confirmPrototypeNote}
      >
        <dl className="rounded-lg bg-[#080F1D] border border-[#1E3354] p-3.5 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#8292A8]">{t.dashboard.deposit.networkLabel}</dt>
            <dd className="font-mono text-white">{t.common.networkTrc20}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#8292A8]">{t.dashboard.withdraw.walletLabel}</dt>
            <dd className="font-mono text-white truncate max-w-[200px]">{walletAddress}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#8292A8]">{t.dashboard.withdraw.amountLabel}</dt>
            <dd className="font-mono text-[#20D6C5]">{formatUsdt(parsedAmount || 0)}</dd>
          </div>
        </dl>
      </ConfirmationDialog>
    </DashboardLayout>
  );
}
