import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { authServiceStub } from '../../services/api';
import { validateLoginForm, type LoginInput } from '../../utils/validation';
import { Button } from '../../components/shared/Button';
import { AuthLayout } from './AuthLayout';

export function LoginPage() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const { setPreviewSignedIn } = useAppState();
  const navigate = useNavigate();

  const [form, setForm] = useState<LoginInput>({ email: '', password: '' });
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState<Partial<Record<keyof LoginInput, string>>>({});
  const [validatedNotice, setValidatedNotice] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const raw = validateLoginForm(form);
    const keys = Object.keys(raw) as Array<keyof LoginInput>;
    if (keys.length > 0) {
      const mapped: Partial<Record<keyof LoginInput, string>> = {};
      for (const k of keys) {
        const code = raw[k];
        if (code) mapped[k] = t.validation[code];
      }
      setErrors(mapped);
      setValidatedNotice(false);
      return;
    }

    setErrors({});
    const res = await authServiceStub.signInWithEmail(form.email, form.password);
    if (res.requiresSupabase) {
      setValidatedNotice(true);
      showToast(t.auth.login.supabaseNotice, 'info');
    }
  };

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">{t.auth.login.title}</h1>
          <p className="text-sm text-[#8292A8] mt-1">{t.auth.login.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-slate-200 mb-1.5">
              {t.auth.login.emailLabel}
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#080F1D] border border-[#1E3354] text-white placeholder:text-[#8292A8] focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
              placeholder="name@example.com"
            />
            {errors.email && <p className="text-xs text-[#EF4444] mt-1">{errors.email}</p>}
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-sm font-medium text-slate-200 mb-1.5"
            >
              {t.auth.login.passwordLabel}
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#080F1D] border border-[#1E3354] text-white placeholder:text-[#8292A8] focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
            />
            {errors.password && <p className="text-xs text-[#EF4444] mt-1">{errors.password}</p>}
          </div>

          <div className="flex items-center justify-between gap-3 text-xs">
            <label className="inline-flex items-center gap-2 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-[#1E3354] bg-[#080F1D] text-[#1677FF] focus:ring-[#1677FF]"
              />
              <span>{t.auth.login.rememberMe}</span>
            </label>
            <Link to="/forgot-password" className="text-[#20D6C5] hover:underline font-medium">
              {t.auth.login.forgotPassword}
            </Link>
          </div>

          <Button type="submit" variant="primary" fullWidth>
            {t.auth.login.submitButton}
          </Button>
        </form>

        {validatedNotice && (
          <div className="p-3.5 rounded-lg bg-[#1677FF]/12 border border-[#1677FF]/35 text-xs text-slate-200 space-y-2.5">
            <p>{t.auth.login.supabaseNotice}</p>
            <Button
              variant="secondary"
              size="sm"
              fullWidth
              onClick={() => {
                setPreviewSignedIn(true);
                navigate('/dashboard');
              }}
            >
              {t.auth.login.previewDashboardButton}
            </Button>
          </div>
        )}

        <div className="pt-4 border-t border-[#1E3354] space-y-3 text-center">
          <p className="text-xs text-[#8292A8]">
            {t.auth.login.noAccount}{' '}
            <Link to="/register" className="text-[#20D6C5] hover:underline font-medium">
              {t.auth.login.createAccountLink}
            </Link>
          </p>
          <Button
            variant="ghost"
            size="sm"
            fullWidth
            onClick={() => {
              setPreviewSignedIn(true);
              navigate('/dashboard');
            }}
          >
            {t.auth.login.previewDashboardButton}
          </Button>
        </div>
      </div>
    </AuthLayout>
  );
}
