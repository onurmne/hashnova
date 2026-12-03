import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { authServiceStub } from '../../services/api';
import { Button } from '../../components/shared/Button';
import { AuthLayout } from './AuthLayout';

export function ResetPasswordPage() {
  const { t } = useLanguage();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ newPassword?: string; confirmPassword?: string }>({});
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { newPassword?: string; confirmPassword?: string } = {};
    if (!newPassword) {
      nextErrors.newPassword = t.validation.required;
    } else if (newPassword.length < 8) {
      nextErrors.newPassword = t.validation.passwordTooShort;
    }
    if (!confirmPassword) {
      nextErrors.confirmPassword = t.validation.required;
    } else if (newPassword !== confirmPassword) {
      nextErrors.confirmPassword = t.validation.passwordMismatch;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    await authServiceStub.updatePassword(newPassword);
    setDone(true);
  };

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">
            {t.auth.resetPassword.title}
          </h1>
          <p className="text-sm text-[#8292A8] mt-1">{t.auth.resetPassword.subtitle}</p>
        </div>

        {done ? (
          <div className="p-4 rounded-xl bg-[#080F1D] border border-[#22C55E]/35 space-y-3 text-center">
            <CheckCircle2 className="w-8 h-8 text-[#22C55E] mx-auto" aria-hidden="true" />
            <h2 className="font-display text-base font-semibold text-white">
              {t.auth.resetPassword.successTitle}
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t.auth.resetPassword.successBody}
            </p>
            <Link to="/login" className="block pt-1">
              <Button variant="primary" size="sm" fullWidth>
                {t.auth.resetPassword.backToLogin}
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="reset-password"
                className="block text-sm font-medium text-slate-200 mb-1.5"
              >
                {t.auth.resetPassword.newPasswordLabel}
              </label>
              <input
                id="reset-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#080F1D] border border-[#1E3354] text-white focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
              />
              {errors.newPassword && (
                <p className="text-xs text-[#EF4444] mt-1">{errors.newPassword}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="reset-confirm"
                className="block text-sm font-medium text-slate-200 mb-1.5"
              >
                {t.auth.resetPassword.confirmPasswordLabel}
              </label>
              <input
                id="reset-confirm"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#080F1D] border border-[#1E3354] text-white focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
              />
              {errors.confirmPassword && (
                <p className="text-xs text-[#EF4444] mt-1">{errors.confirmPassword}</p>
              )}
            </div>

            <Button type="submit" variant="primary" fullWidth>
              {t.auth.resetPassword.submitButton}
            </Button>
          </form>
        )}
      </div>
    </AuthLayout>
  );
}
