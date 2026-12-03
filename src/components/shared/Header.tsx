import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Button } from './Button';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';

export function Header() {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/how-it-works', label: t.nav.howItWorks },
    { to: '/packages', label: t.nav.packages },
    { to: '/statistics', label: t.nav.statistics },
    { to: '/faq', label: t.nav.faq },
  ];

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#080F1D]/95 backdrop-blur-md border-b border-[#1E3354]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
        <Link
          to="/"
          onClick={closeMobile}
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20D6C5] rounded-lg"
        >
          <Logo variant="full" theme="dark" size="md" />
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'text-white border-[#20D6C5]'
                    : 'text-[#8292A8] border-transparent hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LanguageSwitcher surface="dark" />
          <Link
            to="/login"
            className={`px-3 py-2 text-sm font-medium whitespace-nowrap shrink-0 rounded-lg transition-colors ${
              location.pathname === '/login'
                ? 'text-white bg-[#111E32]'
                : 'text-slate-200 hover:text-white hover:bg-[#111E32]'
            }`}
          >
            {t.nav.login}
          </Link>
          <Link to="/register" className="shrink-0">
            <Button size="sm" variant="primary">
              {t.nav.createAccount}
            </Button>
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2.5 shrink-0">
          <LanguageSwitcher surface="dark" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="p-2.5 rounded-lg bg-[#111E32] border border-[#1E3354] text-white hover:bg-[#192A45] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#080F1D] border-b border-[#1E3354] px-4 py-4 shadow-2xl">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#111E32] text-[#20D6C5]'
                      : 'text-slate-200 hover:bg-[#111E32]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-[#1E3354] grid grid-cols-2 gap-3">
            <Link to="/login" onClick={closeMobile}>
              <Button variant="secondary" fullWidth size="md">
                {t.nav.login}
              </Button>
            </Link>
            <Link to="/register" onClick={closeMobile}>
              <Button variant="primary" fullWidth size="md">
                {t.nav.createAccount}
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
