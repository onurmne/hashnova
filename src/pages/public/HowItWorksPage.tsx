import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Server } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Button } from '../../components/shared/Button';
import { PublicLayout } from '../../components/shared/PublicLayout';

const RACK_IMAGE_PATH = '/src/assets/images/scrypt_compute_rack_1795679919307.jpg';

export function HowItWorksPage() {
  const { t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  return (
    <PublicLayout>
      <section className="bg-[#080F1D] text-white py-14 lg:py-18 border-b border-[#1E3354]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            {t.howItWorksPage.pageTitle}
          </h1>
          <p className="text-base text-[#8292A8] max-w-2xl leading-relaxed">
            {t.howItWorksPage.pageSubtitle}
          </p>
        </div>
      </section>

      <section className="bg-[#F5F8FC] text-[#080F1D] py-14 lg:py-18 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {t.home.howItWorksSection.steps.map((step) => (
              <article
                key={step.stepNumber}
                className="rounded-xl bg-white border border-slate-200 p-6"
              >
                <span className="font-mono text-xs font-semibold text-[#1677FF]">
                  {step.stepNumber}
                </span>
                <h2 className="font-display text-lg font-semibold text-[#080F1D] mt-2 mb-2">
                  {step.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white text-[#080F1D] py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-4">
                {t.howItWorksPage.architectureTitle}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-8">
                {t.howItWorksPage.architectureDescription}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/packages">
                  <Button variant="primary">
                    <span>{t.howItWorksPage.ctaPackages}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="outlineLight">{t.howItWorksPage.ctaRegister}</Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#080F1D] h-full min-h-[260px]">
                {!imgError ? (
                  <img
                    src={RACK_IMAGE_PATH}
                    alt={t.howItWorksPage.architectureImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-white">
                    <Server className="w-10 h-10 text-[#20D6C5] mb-3" aria-hidden="true" />
                    <p className="font-display text-base font-semibold">Scrypt Hardware Rack</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
