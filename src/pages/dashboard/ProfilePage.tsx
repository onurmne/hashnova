import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { isValidEmail } from '../../utils/validation';
import { Button } from '../../components/shared/Button';
import { LanguageSwitcher } from '../../components/shared/LanguageSwitcher';
import { DashboardLayout } from './DashboardLayout';

export function ProfilePage() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const { profile, updateProfile } = useAppState();

  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({});

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: { fullName?: string; email?: string } = {};
    if (!fullName.trim()) nextErr.fullName = t.validation.required;
    if (!email.trim()) {
      nextErr.email = t.validation.required;
    } else if (!isValidEmail(email)) {
      nextErr.email = t.validation.invalidEmail;
    }
    if (Object.keys(nextErr).length > 0) {
      setErrors(nextErr);
      return;
    }
    setErrors({});
    updateProfile({ fullName: fullName.trim(), email: email.trim() });
    showToast(t.dashboard.profile.savedToast, 'success');
  };

  return (
    <DashboardLayout
      title={t.dashboard.profile.title}
      subtitle={t.dashboard.profile.subtitle}
    >
      <div className="max-w-xl rounded-xl bg-[#111E32] border border-[#1E3354] p-6">
        <form onSubmit={handleSave} noValidate className="space-y-4">
          <div>
            <label htmlFor="prof-name" className="block text-sm font-medium text-slate-200 mb-1.5">
              {t.dashboard.profile.fullNameLabel}
            </label>
            <input
              id="prof-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#080F1D] border border-[#1E3354] text-white focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
            />
            {errors.fullName && <p className="text-xs text-[#EF4444] mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <label htmlFor="prof-email" className="block text-sm font-medium text-slate-200 mb-1.5">
              {t.dashboard.profile.emailLabel}
            </label>
            <input
              id="prof-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#080F1D] border border-[#1E3354] text-white focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
            />
            {errors.email && <p className="text-xs text-[#EF4444] mt-1">{errors.email}</p>}
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-sm font-medium text-slate-200">
              {t.dashboard.profile.languageLabel}
            </span>
            <LanguageSwitcher surface="dark" />
          </div>

          <div className="pt-2">
            <Button type="submit" variant="primary">
              {t.dashboard.profile.saveButton}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
