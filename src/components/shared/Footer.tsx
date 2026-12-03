import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#080F1D] text-white border-t border-[#1E3354]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#1E3354]">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <Logo variant="full" theme="dark" size="md" />
            </Link>
            <p className="text-sm text-[#8292A8] leading-relaxed max-w-sm">
              {t.footer.description}
            </p>
            <div className="pt-1">
              <p className="text-xs font-medium text-[#8292A8] mb-1">
                {t.footer.contactEmailLabel}
              </p>
              <a
                href="mailto:support@hashnova.io"
                className="text-sm font-medium text-[#20D6C5] hover:underline"
              >
                support@hashnova.io
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">
              {t.footer.platformHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#8292A8]">
              <li>
                <Link to="/how-it-works" className="hover:text-white transition-colors">
                  {t.nav.howItWorks}
                </Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-white transition-colors">
                  {t.nav.packages}
                </Link>
              </li>
              <li>
                <Link to="/statistics" className="hover:text-white transition-colors">
                  {t.nav.statistics}
                </Link>
              </li>
              <li>
                <Link to="/payments" className="hover:text-white transition-colors">
                  {t.nav.payments}
                </Link>
              </li>
              <li>
                <Link to="/status" className="hover:text-white transition-colors">
                  {t.nav.status}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">
              {t.footer.supportHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#8292A8]">
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  {t.nav.faq}
                </Link>
              </li>
              <li>
                <Link to="/help" className="hover:text-white transition-colors">
                  {t.nav.help}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  {t.nav.dashboard}
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  {t.nav.adminPanel}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">
              {t.footer.legalHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#8292A8]">
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link to="/risk-disclosure" className="hover:text-white transition-colors">
                  {t.footer.riskDisclosure}
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="hover:text-white transition-colors">
                  {t.footer.cookies}
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="hover:text-white transition-colors">
                  {t.footer.refundPolicy}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-[#8292A8]">{t.footer.copyright}</p>
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#8292A8]">{t.footer.languageLabel}</span>
            <LanguageSwitcher surface="dark" />
          </div>
        </div>
      </div>
    </footer>
  );
}
