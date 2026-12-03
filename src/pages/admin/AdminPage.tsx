import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertOctagon, Home, LayoutDashboard, Lock, ShieldAlert } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { Button } from '../../components/shared/Button';
import { ConfirmationDialog } from '../../components/shared/ConfirmationDialog';
import { DashboardHeader } from '../../components/shared/DashboardHeader';
import { Sidebar, type SidebarNavItem } from '../../components/shared/Sidebar';
import { StatusBadge } from '../../components/shared/StatusBadge';
import {
  ADMIN_NAV_ICONS,
  AdminSectionContent,
  type AdminSectionId,
} from './AdminSectionContent';

const ADMIN_SECTION_ORDER: AdminSectionId[] = [
  'overview',
  'users',
  'packages',
  'deposits',
  'withdrawals',
  'contracts',
  'infrastructure',
  'pools',
  'finance',
  'tickets',
  'notifications',
  'auditLogs',
  'settings',
];

/** Temporary admin gate until Supabase Auth + role claims are wired. */
const ADMIN_EMAIL = 'onurmne@gmail.com';
const ADMIN_PASSWORD = '25992599Chen.';
const ADMIN_SESSION_KEY = 'hashnova_admin_session_v1';

function readAdminSession(): boolean {
  try {
    return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function AdminPage() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const { emergencyPause, toggleEmergencyPause } = useAppState();

  const [activeSection, setActiveSection] = useState<AdminSectionId>('overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [emergencyDialogOpen, setEmergencyDialogOpen] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    setAuthenticated(readAdminSession());
  }, []);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = email.trim().toLowerCase();
    if (normalized === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASSWORD) {
      try {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      } catch {
        /* ignore */
      }
      setAuthenticated(true);
      setAuthError('');
      showToast('Admin session started', 'success');
      return;
    }
    setAuthError('Invalid admin credentials');
  };

  const handleAdminLogout = () => {
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      /* ignore */
    }
    setAuthenticated(false);
    setPassword('');
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#080F1D] text-white flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-[#1E3354] bg-[#111E32] p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-[#1677FF]/15 text-[#1677FF] flex items-center justify-center">
              <Lock className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold tracking-tight">Admin Console</h1>
              <p className="text-xs text-[#8292A8]">Restricted access only</p>
            </div>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4" noValidate>
            <div>
              <label htmlFor="admin-email" className="block text-sm font-medium text-slate-200 mb-1.5">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg bg-[#080F1D] border border-[#1E3354] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#1677FF]"
                placeholder="admin@example.com"
                required
              />
            </div>
            <div>
              <label htmlFor="admin-password" className="block text-sm font-medium text-slate-200 mb-1.5">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg bg-[#080F1D] border border-[#1E3354] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#1677FF]"
                required
              />
            </div>
            {authError && <p className="text-xs text-red-400">{authError}</p>}
            <Button type="submit" variant="primary" fullWidth>
              Sign in to Admin
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-[#8292A8]">
            <Link to="/" className="hover:text-white transition-colors">
              ← Back to site
            </Link>
          </p>
        </div>
      </div>
    );
  }

  const navItems: SidebarNavItem[] = ADMIN_SECTION_ORDER.map((id) => ({
    id,
    label: t.admin.sections[id],
    icon: ADMIN_NAV_ICONS[id],
    active: activeSection === id,
    onClick: () => setActiveSection(id),
  }));

  const footerItems: SidebarNavItem[] = [
    {
      id: 'public-site',
      label: t.dashboard.shell.publicSite,
      icon: Home,
      to: '/',
    },
    {
      id: 'admin-logout',
      label: t.dashboard.shell.nav.logout,
      icon: LayoutDashboard,
      onClick: handleAdminLogout,
    },
  ];

  return (
    <div className="min-h-screen flex bg-[#080F1D] text-white">
      <Sidebar
        title={t.admin.shell.title}
        items={navItems}
        footerItems={footerItems}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <DashboardHeader
          title={t.admin.sections[activeSection]}
          subtitle={t.admin.shell.title}
          onMenuOpen={() => setMobileOpen(true)}
          rightActions={
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={emergencyPause ? 'secondary' : 'danger'}
                onClick={() => setEmergencyDialogOpen(true)}
              >
                <AlertOctagon className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {emergencyPause
                    ? t.admin.shell.emergencyResumeButton
                    : t.admin.shell.emergencyPauseButton}
                </span>
              </Button>
              <Button size="sm" variant="ghost" onClick={handleAdminLogout}>
                Logout
              </Button>
            </div>
          }
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
          <div className="p-4 rounded-xl bg-[#111E32] border border-[#1E3354] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-[#20D6C5] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Signed in as {ADMIN_EMAIL}. Admin links are hidden from public and user dashboards.
              </p>
            </div>
            <StatusBadge
              status={emergencyPause ? 'error' : 'operational'}
              label={emergencyPause ? t.admin.shell.emergencyPauseActive : 'Admin'}
              surface="dark"
            />
          </div>

          <AdminSectionContent section={activeSection} />
        </main>
      </div>

      <ConfirmationDialog
        open={emergencyDialogOpen}
        onClose={() => setEmergencyDialogOpen(false)}
        onConfirm={() => {
          toggleEmergencyPause();
          showToast(t.admin.actionRecordedToast, 'warning');
        }}
        title={
          emergencyPause
            ? t.admin.emergencyDialog.resumeTitle
            : t.admin.emergencyDialog.pauseTitle
        }
        description={
          emergencyPause
            ? t.admin.emergencyDialog.resumeBody
            : t.admin.emergencyDialog.pauseBody
        }
        warningNote={t.admin.emergencyDialog.backendWarning}
        confirmVariant={emergencyPause ? 'primary' : 'danger'}
      />
    </div>
  );
}
