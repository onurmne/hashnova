import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppStateProvider } from './context/AppStateContext';
import { ToastProvider } from './context/ToastContext';
import { LanguageProvider } from './i18n/LanguageContext';
import { ToastNotification } from './components/shared/ToastNotification';

// Public pages
import { HomePage } from './pages/public/HomePage';
import { HowItWorksPage } from './pages/public/HowItWorksPage';
import { PackagesPage } from './pages/public/PackagesPage';
import { StatisticsPage } from './pages/public/StatisticsPage';
import { PaymentsPage } from './pages/public/PaymentsPage';
import { StatusPage } from './pages/public/StatusPage';
import { FaqPage } from './pages/public/FaqPage';
import { HelpPage } from './pages/public/HelpPage';
import { ContactPage } from './pages/public/ContactPage';
import { LegalPage } from './pages/public/LegalPage';

// Auth pages
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { VerifyEmailPage } from './pages/auth/VerifyEmailPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';

// User dashboard pages
import { OverviewPage } from './pages/dashboard/OverviewPage';
import { ContractsPage } from './pages/dashboard/ContractsPage';
import { MiningPage } from './pages/dashboard/MiningPage';
import { EarningsPage } from './pages/dashboard/EarningsPage';
import { DepositPage } from './pages/dashboard/DepositPage';
import { WithdrawPage } from './pages/dashboard/WithdrawPage';
import { TransactionsPage } from './pages/dashboard/TransactionsPage';
import { ReferralsPage } from './pages/dashboard/ReferralsPage';
import { ProfilePage } from './pages/dashboard/ProfilePage';
import { SecurityPage } from './pages/dashboard/SecurityPage';

// Admin dashboard
import { AdminPage } from './pages/admin/AdminPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <ToastProvider>
        <AppStateProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              {/* Public Website Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/packages" element={<PackagesPage />} />
              <Route path="/statistics" element={<StatisticsPage />} />
              <Route path="/payments" element={<PaymentsPage />} />
              <Route path="/status" element={<StatusPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/help" element={<HelpPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Legal Routes */}
              <Route path="/terms" element={<LegalPage docKey="terms" />} />
              <Route path="/privacy" element={<LegalPage docKey="privacy" />} />
              <Route path="/risk-disclosure" element={<LegalPage docKey="riskDisclosure" />} />
              <Route path="/cookies" element={<LegalPage docKey="cookies" />} />
              <Route path="/refund-policy" element={<LegalPage docKey="refundPolicy" />} />

              {/* Authentication Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/verify-email" element={<VerifyEmailPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />

              {/* User Dashboard Routes */}
              <Route path="/dashboard" element={<OverviewPage />} />
              <Route path="/dashboard/contracts" element={<ContractsPage />} />
              <Route path="/dashboard/mining" element={<MiningPage />} />
              <Route path="/dashboard/earnings" element={<EarningsPage />} />
              <Route path="/dashboard/deposit" element={<DepositPage />} />
              <Route path="/dashboard/withdraw" element={<WithdrawPage />} />
              <Route path="/dashboard/transactions" element={<TransactionsPage />} />
              <Route path="/dashboard/referrals" element={<ReferralsPage />} />
              <Route path="/dashboard/profile" element={<ProfilePage />} />
              <Route path="/dashboard/security" element={<SecurityPage />} />

              {/* Admin Console Route */}
              <Route path="/admin" element={<AdminPage />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <ToastNotification />
          </BrowserRouter>
        </AppStateProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}
