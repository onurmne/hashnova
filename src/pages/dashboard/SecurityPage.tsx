import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { Button } from '../../components/shared/Button';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { DashboardLayout } from './DashboardLayout';

export function SecurityPage() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const { profile, updateProfile } = useAppState();
  const [twoFactor, setTwoFactor] = useState(profile.twoFactorEnabled);

  const handleSave = () => {
    updateProfile({ twoFactorEnabled: twoFactor });
    showToast(t.dashboard.security.updatedToast, 'success');
  };

  return (
    <DashboardLayout
      title={t.dashboard.security.title}
      subtitle={t.dashboard.security.subtitle}
    >
      <div className="max-w-2xl space-y-5">
        <section className="rounded-xl bg-[#111E32] border border-[#1E3354] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-semibold text-white">
                {t.dashboard.security.twoFactorTitle}
              </h2>
              <p className="text-xs text-[#8292A8] mt-1">{t.dashboard.security.twoFactorDesc}</p>
            </div>
            <StatusBadge status={twoFactor ? 'active' : 'pending'} surface="dark" />
          </div>

          <label className="flex items-center gap-3 text-sm text-slate-200 cursor-pointer pt-2 border-t border-[#1E3354]">
            <input
              type="checkbox"
              checked={twoFactor}
              onChange={(e) => setTwoFactor(e.target.checked)}
              className="rounded border-[#1E3354] bg-[#080F1D] text-[#1677FF] focus:ring-[#1677FF]"
            />
            <span>{t.dashboard.security.twoFactorToggleLabel}</span>
          </label>

          <Button variant="primary" size="sm" onClick={handleSave}>
            {t.dashboard.security.updateButton}
          </Button>
        </section>

        <section className="rounded-xl bg-[#111E32] border border-[#1E3354] p-6 space-y-2">
          <h2 className="font-display text-base font-semibold text-white">
            {t.dashboard.security.sessionTitle}
          </h2>
          <p className="text-sm text-[#8292A8] leading-relaxed">
            {t.dashboard.security.sessionDesc}
          </p>
        </section>

        <section className="rounded-xl bg-[#111E32] border border-[#1E3354] p-6 space-y-2">
          <h2 className="font-display text-base font-semibold text-white">
            {t.dashboard.security.passwordTitle}
          </h2>
          <p className="text-sm text-[#8292A8] leading-relaxed">
            {t.dashboard.security.passwordDesc}
          </p>
        </section>
      </div>
    </DashboardLayout>
  );
}
