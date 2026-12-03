import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertOctagon, Home, LayoutDashboard, ShieldAlert } from 'lucide-react';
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

export function AdminPage() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const { emergencyPause, toggleEmergencyPause } = useAppState();

  const [activeSection, setActiveSection] = useState<AdminSectionId>('overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [emergencyDialogOpen, setEmergencyDialogOpen] = useState(false);

  const navItems: SidebarNavItem[] = ADMIN_SECTION_ORDER.map((id) => ({
    id,
    label: t.admin.sections[id],
    icon: ADMIN_NAV_ICONS[id],
    active: activeSection === id,
    onClick: () => setActiveSection(id),
  }));

  const footerItems: SidebarNavItem[] = [
    {
      id: 'user-dashboard',
      label: t.admin.shell.switchUserDashboard,
      icon: LayoutDashboard,
      to: '/dashboard',
    },
    {
      id: 'public-site',
      label: t.dashboard.shell.publicSite,
      icon: Home,
      to: '/',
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
              <Link
                to="/dashboard"
                className="hidden md:inline-flex items-center px-3 py-1.5 rounded-lg bg-[#111E32] border border-[#1E3354] text-xs font-medium text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {t.admin.shell.switchUserDashboard}
              </Link>
            </div>
          }
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
          <div className="p-4 rounded-xl bg-[#111E32] border border-[#F59E0B]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {t.admin.shell.prototypeBanner}
              </p>
            </div>
            <StatusBadge
              status={emergencyPause ? 'error' : 'sample'}
              label={emergencyPause ? t.admin.shell.emergencyPauseActive : t.common.sampleDataBadge}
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
