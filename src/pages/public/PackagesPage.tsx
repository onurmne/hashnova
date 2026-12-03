import React, { useState } from 'react';
import { MINING_PACKAGES, type MiningPackageSpec } from '../../data/platformData';
import { useLanguage } from '../../i18n/LanguageContext';
import { PackageCard } from '../../components/shared/PackageCard';
import { PackageDetailModal } from '../../components/shared/PackageDetailModal';
import { PublicLayout } from '../../components/shared/PublicLayout';

export function PackagesPage() {
  const { t } = useLanguage();
  const [selectedPkg, setSelectedPkg] = useState<MiningPackageSpec | null>(null);

  return (
    <PublicLayout>
      <section className="bg-[#080F1D] text-white py-14 lg:py-18 border-b border-[#1E3354]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            {t.packages.pageTitle}
          </h1>
          <p className="text-base text-[#8292A8] max-w-2xl leading-relaxed">
            {t.packages.pageSubtitle}
          </p>
        </div>
      </section>

      <section className="bg-[#F5F8FC] text-[#080F1D] py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 p-4 rounded-xl bg-white border border-slate-200 text-sm text-slate-700">
            {t.packages.pendingNotice}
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

      <PackageDetailModal pkg={selectedPkg} onClose={() => setSelectedPkg(null)} />
    </PublicLayout>
  );
}
