import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { authServiceStub } from '../../services/api';
import { isValidEmail } from '../../utils/validation';
import { Button } from '../../components/shared/Button';
import { AuthLayout } from './AuthLayout';

export function ForgotPasswordPage() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError(t.validation.required);
      return;
    }
    if (!isValidEmail(email)) {
      setError(t.validation.invalidEmail);
      return;
    }
    setError(null);
    await authServiceStub.requestPasswordReset(email);
    setSent(true);
  };

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">
            {t.auth.forgotPassword.title}
          </h1>
          <p className="text-sm text-[#8292A8] mt-1">{t.auth.forgotPassword.subtitle}</p>
        </div>

        {sent ? (
          <div className="p-4 rounded-xl bg-[#080F1D] border border-[#22C55E]/35 space-y-3 text-center">
            <CheckCircle2 className="w-8 h-8 text-[#22C55E] mx-auto" aria-hidden="true" />
            <h2 className="font-display text-base font-semibold text-white">
              {t.auth.forgotPassword.sentTitle}
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t.auth.forgotPassword.sentBody}
            </p>
            <Link to="/reset-password" className="block pt-1">
              <Button variant="secondary" size="sm" fullWidth>
                {t.auth.resetPassword.title}
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="forgot-email"
                className="block text-sm font-medium text-slate-200 mb-1.5"
              >
                {t.auth.forgotPassword.emailLabel}
              </label>
              <input
                id="forgot-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#080F1D] border border-[#1E3354] text-white focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
              />
              {error && <p className="text-xs text-[#EF4444] mt-1">{error}</p>}
            </div>

            <Button type="submit" variant="primary" fullWidth>
              {t.auth.forgotPassword.submitButton}
            </Button>
          </form>
        )}

        <p className="text-xs text-center pt-3 border-t border-[#1E3354]">
          <Link to="/login" className="text-[#20D6C5] hover:underline font-medium">
            {t.auth.forgotPassword.backToLogin}
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
