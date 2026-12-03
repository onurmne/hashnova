import React, { useState } from 'react';
import { QrCode } from 'lucide-react';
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
      <div className="p-4 rounded-xl bg-[#111E32] border border-[#F59E0B]/35 text-sm text-[#FCD34D]">
        {t.dashboard.deposit.notConnectedBanner}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-xl bg-[#111E32] border border-[#1E3354] p-6 space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#8292A8]">{t.dashboard.deposit.networkLabel}</p>
              <p className="font-mono text-sm font-semibold text-white mt-0.5">
                {t.common.networkTrc20}
              </p>
            </div>
            <StatusBadge status="pending" surface="dark" />
          </div>

          <div>
            <p className="text-xs font-medium text-[#8292A8] mb-2">
              {t.dashboard.deposit.addressLabel}
            </p>
            <div className="p-3.5 rounded-lg bg-[#080F1D] border border-[#1E3354] font-mono text-xs text-[#8292A8]">
              {t.dashboard.deposit.addressPlaceholder}
            </div>
          </div>

          <div className="p-6 rounded-xl bg-[#080F1D] border border-dashed border-[#2A4166] flex flex-col items-center justify-center text-center">
            <QrCode className="w-12 h-12 text-[#8292A8] mb-3" aria-hidden="true" />
            <p className="text-sm font-medium text-white mb-1">{t.dashboard.deposit.qrTitle}</p>
            <p className="text-xs text-[#8292A8] max-w-xs">{t.dashboard.deposit.qrPlaceholder}</p>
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
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg bg-[#080F1D] border border-[#1E3354] text-white focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                placeholder="100.00"
              />
              {errors.amount && <p className="text-xs text-[#EF4444] mt-1">{errors.amount}</p>}
            </div>

            <div>
              <label htmlFor="dep-hash" className="block text-sm font-medium text-slate-200 mb-1.5">
                {t.dashboard.deposit.txHashLabel}
              </label>
              <input
                id="dep-hash"
                type="text"
                value={form.txHash}
                onChange={(e) => setForm({ ...form, txHash: e.target.value })}
                placeholder={t.dashboard.deposit.txHashPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg bg-[#080F1D] border border-[#1E3354] text-white placeholder:text-[#8292A8] focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
              />
              {errors.txHash && <p className="text-xs text-[#EF4444] mt-1">{errors.txHash}</p>}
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
