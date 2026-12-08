import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { useAppState } from '../../context/AppStateContext';
import { signUpWithEmail } from '../../lib/auth';
import { validateRegisterForm, type RegisterInput } from '../../utils/validation';
import { Button } from '../../components/shared/Button';
import { AuthLayout } from './AuthLayout';

export function RegisterPage() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const { setPreviewSignedIn } = useAppState();
  const navigate = useNavigate();

  const [form, setForm] = useState<RegisterInput>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterInput, string>>>({});
  const [validatedSuccess, setValidatedSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const raw = validateRegisterForm(form);
    const keys = Object.keys(raw) as Array<keyof RegisterInput>;
    if (keys.length > 0) {
      const mapped: Partial<Record<keyof RegisterInput, string>> = {};
      for (const k of keys) {
        const code = raw[k];
        if (code) mapped[k] = t.validation[code];
      }
      setErrors(mapped);
      return;
    }

    setErrors({});
    setLoading(true);
    const res = await signUpWithEmail(form.fullName, form.email, form.password);
    setLoading(false);

    if (!res.ok) {
      showToast(res.error, 'error');
      return;
    }

    setValidatedSuccess(true);
    if (res.session) {
      setPreviewSignedIn(true);
      showToast(t.auth.register.successMessage, 'success');
      navigate('/dashboard');
      return;
    }
    showToast(t.auth.register.successMessage, 'info');
  };

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">{t.auth.register.title}</h1>
          <p className="text-sm text-[#8292A8] mt-1">{t.auth.register.subtitle}</p>
        </div>

        {validatedSuccess ? (
          <div className="p-4 rounded-xl bg-[#080F1D] border border-[#22C55E]/35 space-y-4 text-center">
            <CheckCircle2 className="w-8 h-8 text-[#22C55E] mx-auto" aria-hidden="true" />
            <p className="text-sm text-slate-200 leading-relaxed">{t.auth.register.successMessage}</p>
            <Link to="/login">
              <Button variant="primary" fullWidth size="sm">
                {t.auth.login.submitButton}
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="reg-name" className="block text-sm font-medium text-slate-200 mb-1.5">
                {t.auth.register.fullNameLabel}
              </label>
              <input
                id="reg-name"
                type="text"
                autoComplete="name"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#080F1D] border border-[#1E3354] text-white focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
              />
              {errors.fullName && <p className="text-xs text-[#EF4444] mt-1">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-sm font-medium text-slate-200 mb-1.5">
                {t.auth.register.emailLabel}
              </label>
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#080F1D] border border-[#1E3354] text-white focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
              />
              {errors.email && <p className="text-xs text-[#EF4444] mt-1">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="reg-password" className="block text-sm font-medium text-slate-200 mb-1.5">
                {t.auth.register.passwordLabel}
              </label>
              <input
                id="reg-password"
                type="password"
                autoComplete="new-password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#080F1D] border border-[#1E3354] text-white focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
              />
              {errors.password && <p className="text-xs text-[#EF4444] mt-1">{errors.password}</p>}
            </div>

            <div>
              <label htmlFor="reg-confirm" className="block text-sm font-medium text-slate-200 mb-1.5">
                {t.auth.register.confirmPasswordLabel}
              </label>
              <input
                id="reg-confirm"
                type="password"
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#080F1D] border border-[#1E3354] text-white focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
              />
              {errors.confirmPassword && (
                <p className="text-xs text-[#EF4444] mt-1">{errors.confirmPassword}</p>
              )}
            </div>

            <div>
              <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.acceptTerms}
                  onChange={(e) => setForm({ ...form, acceptTerms: e.target.checked })}
                  className="mt-0.5 rounded border-[#1E3354] bg-[#080F1D] text-[#1677FF] focus:ring-[#1677FF]"
                />
                <span>
                  {t.auth.register.acceptTermsPrefix}{' '}
                  <Link to="/terms" className="text-[#20D6C5] hover:underline font-medium">
                    {t.auth.register.termsLink}
                  </Link>
                </span>
              </label>
              {errors.acceptTerms && (
                <p className="text-xs text-[#EF4444] mt-1">{errors.acceptTerms}</p>
              )}
            </div>

            <Button type="submit" variant="primary" fullWidth disabled={loading}>
              {loading ? t.common.loading : t.auth.register.submitButton}
            </Button>
          </form>
        )}

        <p className="text-xs text-center text-[#8292A8] pt-3 border-t border-[#1E3354]">
          {t.auth.register.hasAccount}{' '}
          <Link to="/login" className="text-[#20D6C5] hover:underline font-medium">
            {t.auth.register.loginLink}
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
