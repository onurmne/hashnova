import React, { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { validateContactForm, type ContactFormInput } from '../../utils/validation';
import { Button } from '../../components/shared/Button';
import { PublicLayout } from '../../components/shared/PublicLayout';

export function ContactPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const rawErrors = validateContactForm(form);
    const keys = Object.keys(rawErrors) as Array<keyof ContactFormInput>;
    if (keys.length > 0) {
      const mapped: Partial<Record<keyof ContactFormInput, string>> = {};
      for (const k of keys) {
        const code = rawErrors[k];
        if (code) mapped[k] = t.validation[code];
      }
      setErrors(mapped);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <PublicLayout>
      <section className="bg-[#080F1D] text-white py-14 lg:py-18 border-b border-[#1E3354]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            {t.contactPage.pageTitle}
          </h1>
          <p className="text-base text-[#8292A8] max-w-2xl leading-relaxed">
            {t.contactPage.pageSubtitle}
          </p>
        </div>
      </section>

      <section className="bg-[#F5F8FC] text-[#080F1D] py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#22C55E] mx-auto" aria-hidden="true" />
                  <h2 className="font-display text-xl font-semibold text-[#080F1D]">
                    {t.contactPage.successTitle}
                  </h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    {t.contactPage.successBody}
                  </p>
                  <Button
                    variant="outlineLight"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', subject: '', message: '' });
                    }}
                  >
                    {t.contactPage.sendAnother}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h2 className="font-display text-xl font-semibold text-[#080F1D]">
                    {t.contactPage.formTitle}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        {t.contactPage.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#080F1D] focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                      />
                      {errors.name && (
                        <p className="text-xs text-[#EF4444] mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        {t.contactPage.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#080F1D] focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                      />
                      {errors.email && (
                        <p className="text-xs text-[#EF4444] mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      {t.contactPage.subjectLabel}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#080F1D] focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                    />
                    {errors.subject && (
                      <p className="text-xs text-[#EF4444] mt-1">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      {t.contactPage.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#080F1D] focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
                    />
                    {errors.message && (
                      <p className="text-xs text-[#EF4444] mt-1">{errors.message}</p>
                    )}
                  </div>

                  <Button type="submit" variant="primary" size="md">
                    {t.contactPage.submitButton}
                  </Button>
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl bg-[#080F1D] text-white p-6 sm:p-8 space-y-5">
              <div className="w-10 h-10 rounded-lg bg-[#111E32] border border-[#1E3354] flex items-center justify-center text-[#20D6C5]">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-semibold">{t.contactPage.infoTitle}</h2>
              <div className="space-y-3 text-sm text-[#8292A8]">
                <p className="text-white font-medium">{t.contactPage.supportEmail}</p>
                <p>{t.contactPage.responseHours}</p>
                <p className="pt-3 border-t border-[#1E3354] text-xs">{t.contactPage.networkNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
