import React, { useState } from 'react';
import { Check, Copy, QrCode } from 'lucide-react';
import { PLATFORM_USDT_DEPOSIT_ADDRESS } from '../../data/platformData';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { trc20ServiceStub } from '../../services/api';
import { validateDepositSubmission, type DepositSubmissionInput } from '../../utils/validation';
import { Button } from '../../components/shared/Button';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { DashboardLayout } from './DashboardLayout';

export function DepositPage() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const { submitPrototypeDeposit } = useAppState();

  const [form, setForm] = useState<DepositSubmissionInput>({ txHash: '', amount: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof DepositSubmissionInput, string>>>({});
  const [copied, setCopied] = useState(false);

  const depositAddress = PLATFORM_USDT_DEPOSIT_ADDRESS;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(depositAddress);
      setCopied(true);
      showToast(t.common.copied, 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(depositAddress, 'info');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const raw = validateDepositSubmission(form);
    const keys = Object.keys(raw) as Array<keyof DepositSubmissionInput>;
    if (keys.length > 0) {
      const mapped: Partial<Record<keyof DepositSubmissionInput, string>> = {};
      for (const k of keys) {
        const code = raw[k];
        if (code) mapped[k] = t.validation[code];
      }
      setErrors(mapped);
      return;
    }

    setErrors({});
    await trc20ServiceStub.submitTransactionHash(form.txHash, Number(form.amount));
    submitPrototypeDeposit(form.txHash.trim(), Number(form.amount));
    setForm({ txHash: '', amount: '' });
    showToast(t.dashboard.deposit.submittedToast, 'info');
  };

  return (
    <DashboardLayout title={t.dashboard.deposit.title} subtitle={t.dashboard.deposit.subtitle}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-xl bg-[#111E32] border border-[#1E3354] p-6 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#8292A8]">{t.dashboard.deposit.networkLabel}</p>
              <p className="font-mono text-sm font-semibold text-white mt-0.5">
                {t.common.networkTrc20}
              </p>
            </div>
            <StatusBadge status="operational" surface="dark" />
          </div>

          <div>
            <p className="text-xs font-medium text-[#8292A8] mb-2">
              {t.dashboard.deposit.addressLabel}
            </p>
            <div className="flex items-stretch gap-2">
              <div className="flex-1 p-3.5 rounded-lg bg-[#080F1D] border border-[#1E3354] font-mono text-xs text-[#20D6C5] break-all">
                {depositAddress}
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="shrink-0 px-3 rounded-lg bg-[#1677FF] text-white text-xs font-medium hover:bg-[#3B8BFF] transition-colors cursor-pointer flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? t.common.copied : t.common.copy}</span>
              </button>
            </div>
            <p className="mt-2 text-[11px] text-[#8292A8] leading-relaxed">
              {t.dashboard.deposit.fixedAddressNote}
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#080F1D] border border-dashed border-[#2A4166] flex flex-col items-center justify-center text-center">
            <QrCode className="w-12 h-12 text-[#20D6C5] mb-3" aria-hidden="true" />
            <p className="text-sm font-medium text-white mb-1">{t.dashboard.deposit.qrTitle}</p>
            <p className="text-xs text-[#8292A8] max-w-xs font-mono break-all">{depositAddress}</p>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#1E3354]">
            <h2 className="font-display text-sm font-semibold text-white">
              {t.dashboard.deposit.instructionsTitle}
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#8292A8] leading-relaxed">
              {t.dashboard.deposit.instructions.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-xl bg-[#111E32] border border-[#1E3354] p-6">
          <h2 className="font-display text-lg font-semibold text-white mb-4">
            {t.dashboard.deposit.formTitle}
          </h2>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="dep-amount" className="block text-sm font-medium text-slate-200 mb-1.5">
                {t.dashboard.deposit.amountLabel}
              </label>
              <input
                id="dep-amount"
                type="number"
                step="0.01"
                min="1"
                value={form.amount}
                onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                className="w-full rounded-lg bg-[#080F1D] border border-[#1E3354] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#1677FF]"
                placeholder="100"
              />
              {errors.amount && <p className="mt-1 text-xs text-red-400">{errors.amount}</p>}
            </div>

            <div>
              <label htmlFor="dep-tx" className="block text-sm font-medium text-slate-200 mb-1.5">
                {t.dashboard.deposit.txHashLabel}
              </label>
              <input
                id="dep-tx"
                type="text"
                value={form.txHash}
                onChange={(e) => setForm((f) => ({ ...f, txHash: e.target.value }))}
                className="w-full rounded-lg bg-[#080F1D] border border-[#1E3354] px-3.5 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-[#1677FF]"
                placeholder="64-char transaction hash"
              />
              {errors.txHash && <p className="mt-1 text-xs text-red-400">{errors.txHash}</p>}
            </div>

            <Button type="submit" variant="primary" fullWidth>
              {t.dashboard.deposit.submitButton}
            </Button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
