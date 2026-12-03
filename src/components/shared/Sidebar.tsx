import React from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Logo } from './Logo';

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  to?: string;
  onClick?: () => void;
  active?: boolean;
}

interface SidebarProps {
  title: string;
  items: SidebarNavItem[];
  footerItems?: SidebarNavItem[];
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({
  title,
  items,
  footerItems = [],
  mobileOpen,
  onMobileClose,
}: SidebarProps) {
  const { t } = useLanguage();

  const renderNavItem = (item: SidebarNavItem) => {
    const Icon = item.icon;
    const classes = `w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors text-left cursor-pointer ${
      item.active
        ? 'bg-[#1677FF] text-white'
        : 'text-[#8292A8] hover:text-white hover:bg-[#111E32]'
    }`;

    if (item.to) {
      return (
        <Link
          key={item.id}
          to={item.to}
          onClick={onMobileClose}
          className={classes}
        >
          <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{item.label}</span>
        </Link>
      );
    }

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => {
          item.onClick?.();
          onMobileClose();
        }}
        className={classes}
      >
        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="truncate">{item.label}</span>
      </button>
    );
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#080F1D] border-r border-[#1E3354]">
      <div className="h-16 px-5 flex items-center justify-between border-b border-[#1E3354] shrink-0">
        <Link to="/" className="shrink-0">
          <Logo variant="full" theme="dark" size="sm" />
        </Link>
        <button
          type="button"
          onClick={onMobileClose}
          aria-label={t.common.close}
          className="lg:hidden p-1.5 rounded-lg text-[#8292A8] hover:text-white hover:bg-[#111E32] cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="px-4 pt-4 pb-2">
        <p className="px-3.5 text-xs font-medium text-[#8292A8]">{title}</p>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 pb-4 space-y-1" aria-label={title}>
        {items.map(renderNavItem)}
      </nav>

      {footerItems.length > 0 && (
        <div className="p-4 border-t border-[#1E3354] space-y-1">
          {footerItems.map(renderNavItem)}
        </div>
      )}
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-64 shrink-0 min-h-screen sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#040811]/75 backdrop-blur-xs"
            onClick={onMobileClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
