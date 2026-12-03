import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { authServiceStub } from '../../services/api';
import { Button } from '../../components/shared/Button';
import { AuthLayout } from './AuthLayout';

export function VerifyEmailPage() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const [token, setToken] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [verified, setVerified] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim()) {
      setError(t.validation.required);
      return;
    }
    setError(null);
    await authServiceStub.verifyEmailToken(token);
    setVerified(true);
  };

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">
            {t.auth.verifyEmail.title}
          </h1>
          <p className="text-sm text-[#8292A8] mt-1">{t.auth.verifyEmail.subtitle}</p>
        </div>

        {verified ? (
          <div className="p-4 rounded-xl bg-[#080F1D] border border-[#22C55E]/35 space-y-3 text-center">
            <CheckCircle2 className="w-8 h-8 text-[#22C55E] mx-auto" aria-hidden="true" />
            <h2 className="font-display text-base font-semibold text-white">
              {t.auth.verifyEmail.verifiedTitle}
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t.auth.verifyEmail.verifiedBody}
            </p>
            <Link to="/login" className="block pt-1">
              <Button variant="primary" size="sm" fullWidth>
                {t.auth.verifyEmail.proceedLogin}
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <p className="text-xs text-slate-300 leading-relaxed">
              {t.auth.verifyEmail.instructions}
            </p>
            <div>
              <label
                htmlFor="verify-token"
                className="block text-sm font-medium text-slate-200 mb-1.5"
              >
                {t.auth.verifyEmail.tokenLabel}
              </label>
              <input
                id="verify-token"
                type="text"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg bg-[#080F1D] border border-[#1E3354] text-white focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
              />
              {error && <p className="text-xs text-[#EF4444] mt-1">{error}</p>}
            </div>

            <Button type="submit" variant="primary" fullWidth>
              {t.auth.verifyEmail.verifyButton}
            </Button>

            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={() => showToast(t.auth.verifyEmail.resentToast, 'info')}
            >
              {t.auth.verifyEmail.resendButton}
            </Button>
          </form>
        )}
      </div>
    </AuthLayout>
  );
}
