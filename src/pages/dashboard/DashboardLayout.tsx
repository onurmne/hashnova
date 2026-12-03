import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowDownToLine,
  ArrowUpFromLine,
  FileText,
  Home,
  LayoutDashboard,
  ListOrdered,
  LogOut,
  Shield,
  SlidersHorizontal,
  TrendingUp,
  User,
  Users,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { DashboardHeader } from '../../components/shared/DashboardHeader';
import { Sidebar, type SidebarNavItem } from '../../components/shared/Sidebar';
import { StatusBadge } from '../../components/shared/StatusBadge';

interface DashboardLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function DashboardLayout({ title, subtitle, children }: DashboardLayoutProps) {
  const { t } = useLanguage();
  const { setPreviewSignedIn } = useAppState();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: SidebarNavItem[] = [
    {
      id: 'overview',
      label: t.dashboard.shell.nav.overview,
      icon: LayoutDashboard,
      to: '/dashboard',
      active: location.pathname === '/dashboard',
    },
    {
      id: 'contracts',
      label: t.dashboard.shell.nav.contracts,
      icon: FileText,
      to: '/dashboard/contracts',
      active: location.pathname === '/dashboard/contracts',
    },
    {
      id: 'mining',
      label: t.dashboard.shell.nav.mining,
      icon: Activity,
      to: '/dashboard/mining',
      active: location.pathname === '/dashboard/mining',
    },
    {
      id: 'earnings',
      label: t.dashboard.shell.nav.earnings,
      icon: TrendingUp,
      to: '/dashboard/earnings',
      active: location.pathname === '/dashboard/earnings',
    },
    {
      id: 'deposit',
      label: t.dashboard.shell.nav.deposit,
      icon: ArrowDownToLine,
      to: '/dashboard/deposit',
      active: location.pathname === '/dashboard/deposit',
    },
    {
      id: 'withdraw',
      label: t.dashboard.shell.nav.withdraw,
      icon: ArrowUpFromLine,
      to: '/dashboard/withdraw',
      active: location.pathname === '/dashboard/withdraw',
    },
    {
      id: 'transactions',
      label: t.dashboard.shell.nav.transactions,
      icon: ListOrdered,
      to: '/dashboard/transactions',
      active: location.pathname === '/dashboard/transactions',
    },
    {
      id: 'referrals',
      label: t.dashboard.shell.nav.referrals,
      icon: Users,
      to: '/dashboard/referrals',
      active: location.pathname === '/dashboard/referrals',
    },
    {
      id: 'profile',
      label: t.dashboard.shell.nav.profile,
      icon: User,
      to: '/dashboard/profile',
      active: location.pathname === '/dashboard/profile',
    },
    {
      id: 'security',
      label: t.dashboard.shell.nav.security,
      icon: Shield,
      to: '/dashboard/security',
      active: location.pathname === '/dashboard/security',
    },
  ];

  const footerItems: SidebarNavItem[] = [
    {
      id: 'admin',
      label: t.dashboard.shell.switchAdmin,
      icon: SlidersHorizontal,
      to: '/admin',
    },
    {
      id: 'public',
      label: t.dashboard.shell.publicSite,
      icon: Home,
      to: '/',
    },
    {
      id: 'logout',
      label: t.dashboard.shell.nav.logout,
      icon: LogOut,
      onClick: () => {
        setPreviewSignedIn(false);
        navigate('/login');
      },
    },
  ];

  return (
    <div className="min-h-screen flex bg-[#080F1D] text-white">
      <Sidebar
        title={t.dashboard.shell.portalTitle}
        items={navItems}
        footerItems={footerItems}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <DashboardHeader
          title={title}
          subtitle={subtitle}
          onMenuOpen={() => setMobileOpen(true)}
          rightActions={
            <Link
              to="/admin"
              className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-lg bg-[#111E32] border border-[#1E3354] text-xs font-medium text-slate-200 hover:text-white hover:border-[#2C4A78] transition-colors whitespace-nowrap shrink-0"
            >
              {t.dashboard.shell.switchAdmin}
            </Link>
          }
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
          <div className="p-3.5 rounded-xl bg-[#111E32] border border-[#20D6C5]/35 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {t.dashboard.shell.sampleBanner}
            </p>
            <StatusBadge status="sample" surface="dark" />
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}
