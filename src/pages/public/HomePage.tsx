import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  ChevronDown,
  Cpu,
  Lock,
  Receipt,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import {
  MINING_PACKAGES,
  PUBLIC_MINING_STATS,
  SYSTEM_COMPONENTS,
  type MiningPackageSpec,
} from '../../data/platformData';
import { useLanguage } from '../../i18n/LanguageContext';
import { Button } from '../../components/shared/Button';
import { EmptyState } from '../../components/shared/EmptyState';
import { PackageCard } from '../../components/shared/PackageCard';
import { PackageDetailModal } from '../../components/shared/PackageDetailModal';
import { PublicLayout } from '../../components/shared/PublicLayout';
import { StatisticsCard } from '../../components/shared/StatisticsCard';
import { StatusBadge } from '../../components/shared/StatusBadge';

const HERO_IMAGE_PATH = '/src/assets/images/hero_datacenter_1795679919134.jpg';

export function HomePage() {
  const { t } = useLanguage();
  const [selectedPkg, setSelectedPkg] = useState<MiningPackageSpec | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const highlightIcons = [Cpu, Wallet, Activity, ShieldCheck];

  return (
    <PublicLayout>
      {/* B. Hero Section */}
      <section className="relative bg-[#080F1D] text-white overflow-hidden border-b border-[#1E3354]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#8292A8] mb-5">
                <span>{t.home.hero.specAlgorithm}</span>
                <span aria-hidden="true">·</span>
                <span>{t.home.hero.specSettlement}</span>
                <span aria-hidden="true">·</span>
                <span>{t.home.hero.specStatus}</span>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.08] mb-5"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)', textWrap: 'balance' }}
              >
                {t.home.hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-[#8292A8] leading-relaxed max-w-xl mb-8">
                {t.home.hero.description}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link to="/packages">
                  <Button size="lg" variant="primary">
                    <span>{t.home.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </Link>
                <Link to="/how-it-works">
                  <Button size="lg" variant="outline">
                    {t.home.hero.secondaryCta}
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] rounded-xl overflow-hidden border border-[#1E3354] bg-gradient-to-br from-[#0E1B33] via-[#080F1D] to-[#112545]">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt={t.home.hero.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <Cpu className="w-12 h-12 text-[#20D6C5] mb-3" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold text-white">
                      {t.common.brandName}
                    </p>
                    <p className="text-xs text-[#8292A8] mt-1">{t.home.hero.specAlgorithm}</p>
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080F1D]/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Platform Highlights (Light Section) */}
      <section className="bg-[#F5F8FC] text-[#080F1D] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#080F1D] mb-3"
              style={{ textWrap: 'balance' }}
            >
              {t.home.highlights.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {t.home.highlights.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.home.highlights.items.map((item, index) => {
              const Icon = highlightIcons[index] ?? Cpu;
              return (
                <article
                  key={item.title}
                  className="rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[#080F1D] text-[#20D6C5] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#080F1D] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                  <p className="text-xs font-medium text-slate-500 pt-3 border-t border-slate-100">
                    {item.readinessNote}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. Mining Packages (White Section) */}
      <section className="bg-white text-[#080F1D] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#080F1D] mb-3"
                style={{ textWrap: 'balance' }}
              >
                {t.home.packagesSection.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {t.home.packagesSection.subtitle}
              </p>
            </div>
            <Link to="/packages" className="shrink-0">
              <Button variant="outlineLight" size="md">
                <span>{t.home.packagesSection.viewAll}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          <div className="mb-8 p-4 rounded-xl bg-[#F5F8FC] border border-slate-200 text-sm text-slate-700">
            {t.home.packagesSection.disclaimer}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {MINING_PACKAGES.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                surface="light"
                onViewDetails={setSelectedPkg}
              />
            ))}
          </div>
        </div>
      </section>

      {/* E. How It Works (Light Section) */}
      <section className="bg-[#F5F8FC] text-[#080F1D] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#080F1D] mb-3"
              style={{ textWrap: 'balance' }}
            >
              {t.home.howItWorksSection.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {t.home.howItWorksSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {t.home.howItWorksSection.steps.map((step) => (
              <div
                key={step.stepNumber}
                className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#1677FF]">
                    {step.stepNumber}
                  </span>
                  <h3 className="font-display text-base font-semibold text-[#080F1D] mt-2 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Mining Statistics (Dark Section) */}
      <section className="bg-[#080F1D] text-white py-16 lg:py-20 border-b border-[#1E3354]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3"
                style={{ textWrap: 'balance' }}
              >
                {t.home.statisticsSection.title}
              </h2>
              <p className="text-base text-[#8292A8] leading-relaxed">
                {t.home.statisticsSection.subtitle}
              </p>
            </div>
            <Link to="/statistics" className="shrink-0">
              <Button variant="outline" size="md">
                <span>{t.nav.statistics}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          <div className="mb-8 p-4 rounded-xl bg-[#111E32] border border-[#20D6C5]/30 text-sm text-slate-300">
            {t.home.statisticsSection.liveBanner}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatisticsCard
              label={t.home.statisticsSection.metrics.totalHashrate}
              value={`${PUBLIC_MINING_STATS.totalHashrateGh} GH/s`}
              status="operational"
              surface="dark"
            />
            <StatisticsCard
              label={t.home.statisticsSection.metrics.activeWorkers}
              value={String(PUBLIC_MINING_STATS.activeWorkers)}
              status="operational"
              surface="dark"
            />
            <StatisticsCard
              label={t.home.statisticsSection.metrics.miningDevices}
              value={String(PUBLIC_MINING_STATS.miningDevices)}
              status="operational"
              surface="dark"
            />
            <StatisticsCard
              label={t.home.statisticsSection.metrics.poolPerformance}
              value={`${PUBLIC_MINING_STATS.poolPerformancePercent}%`}
              status="operational"
              surface="dark"
            />
          </div>
        </div>
      </section>

      {/* G. Recent Payments (Dark Soft Section) */}
      <section className="bg-[#0B1526] text-white py-16 lg:py-20 border-b border-[#1E3354]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3"
                style={{ textWrap: 'balance' }}
              >
                {t.home.recentPaymentsSection.title}
              </h2>
              <p className="text-base text-[#8292A8] leading-relaxed">
                {t.home.recentPaymentsSection.subtitle}
              </p>
            </div>
            <Link to="/payments" className="shrink-0">
              <Button variant="secondary" size="md">
                <span>{t.home.recentPaymentsSection.viewAll}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          <EmptyState
            title={t.home.recentPaymentsSection.emptyTitle}
            description={t.home.recentPaymentsSection.emptyDescription}
            icon={<Receipt className="w-5 h-5" aria-hidden="true" />}
            surface="dark"
          />
        </div>
      </section>

      {/* H. System Status (White Section) */}
      <section className="bg-white text-[#080F1D] py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#080F1D] mb-3"
                style={{ textWrap: 'balance' }}
              >
                {t.home.statusSection.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {t.home.statusSection.subtitle}
              </p>
            </div>
            <Link to="/status" className="shrink-0">
              <Button variant="outlineLight" size="md">
                <span>{t.home.statusSection.viewFullStatus}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          <div className="rounded-xl border border-slate-200 divide-y divide-slate-200 bg-white overflow-hidden">
            {SYSTEM_COMPONENTS.map((comp) => {
              const info = t.statusPage.components[comp.id];
              return (
                <div
                  key={comp.id}
                  className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[#080F1D]">
                      {info.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{info.description}</p>
                  </div>
                  <StatusBadge status={comp.state} surface="light" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* I. FAQ (Light Section) */}
      <section className="bg-[#F5F8FC] text-[#080F1D] py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#080F1D] mb-2"
                style={{ textWrap: 'balance' }}
              >
                {t.home.faqSection.title}
              </h2>
              <p className="text-base text-slate-600">{t.home.faqSection.subtitle}</p>
            </div>
            <Link to="/faq" className="shrink-0">
              <Button variant="outlineLight" size="sm">
                <span>{t.home.faqSection.viewAll}</span>
              </Button>
            </Link>
          </div>

          <div className="space-y-3">
            {t.faqPage.items.map((item, idx) => {
              const expanded = openFaqIndex === idx;
              return (
                <div
                  key={item.question}
                  className="rounded-xl bg-white border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenFaqIndex(expanded ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-display text-sm sm:text-base font-semibold text-[#080F1D]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                        expanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <PackageDetailModal pkg={selectedPkg} onClose={() => setSelectedPkg(null)} />
    </PublicLayout>
  );
}
