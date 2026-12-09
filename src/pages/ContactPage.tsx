import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ConfigFieldRow } from '../components/ConfigFieldRow';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';
import {
  submitContactInquiry,
  validateContactInquiry,
  type ContactInquiryPayload,
  type ContactSubmissionResult,
  type InquiryType,
} from '../services/contactService';

function resolveInitialInquiryType(param: string | null): InquiryType {
  if (param === 'devis' || param === 'quote') return 'quote';
  if (param === 'partenariat' || param === 'partnership') return 'partnership';
  if (param === 'recrutement' || param === 'recruitment') return 'recruitment';
  if (param === 'software') return 'software';
  if (param === 'it_project') return 'it_project';
  return 'information';
}

export function ContactPage() {
  useDocumentMeta('/contact');
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState<ContactInquiryPayload>({
    fullName: '',
    organization: '',
    email: '',
    inquiryType: resolveInitialInquiryType(searchParams.get('type')),
    domain: searchParams.get('domaine') ?? t.activities[0].divisionName,
    message: '',
    consentAccepted: false,
  });

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactInquiryPayload, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] =
    useState<ContactSubmissionResult | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validation = validateContactInquiry(formData, t);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const result = await submitContactInquiry(formData, t);
      setSubmissionResult(result);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : t.contactPage.validation.submitFailed,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmissionResult(null);
    setSubmitError(null);
    setFieldErrors({});
    setFormData((prev) => ({
      ...prev,
      fullName: '',
      organization: '',
      email: '',
      message: '',
      consentAccepted: false,
    }));
  };

  return (
    <>
      <PageHeader
        sectionLabel={t.nav.contact}
        title={t.contactPage.headerTitle}
        description={t.contactPage.headerDescription}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Formulaire principal */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#E6EEFF] bg-white p-6 shadow-institutional sm:p-8">
                {submissionResult ? (
                  <div className="space-y-5" role="status" aria-live="polite">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-[#2448D8]"
                        aria-hidden="true"
                      />
                      <div>
                        <h2 className="font-display text-xl font-bold text-[#102A43]">
                          {t.contactPage.successTitle}
                        </h2>
                        <p className="mt-1 text-sm text-[#486581]">
                          {t.contactPage.successRefLabel} :{' '}
                          <span className="font-mono-tech font-medium text-[#102A43]">
                            {submissionResult.referenceId}
                          </span>
                        </p>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[#486581]">
                      {submissionResult.transportConfigured
                        ? t.contactPage.successConnectedText
                        : t.contactPage.successPreviewText}
                    </p>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center rounded-xl border border-[#D9E2EC] bg-white px-4 py-2.5 text-sm font-semibold text-[#102A43] transition-colors hover:bg-[#EDF3FF]"
                      >
                        {t.contactPage.sendAnother}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#102A43]">
                        {t.contactPage.formTitle}
                      </h2>
                      <p className="mt-1 text-sm text-[#486581]">
                        {t.contactPage.formSubtitle}
                      </p>
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-medium text-[#102A43]"
                        >
                          {t.contactPage.fullNameLabel}
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              fullName: e.target.value,
                            }))
                          }
                          aria-invalid={Boolean(fieldErrors.fullName)}
                          className="mt-1.5 w-full rounded-xl border border-[#D9E2EC] bg-white px-3.5 py-2.5 text-sm text-[#102A43] transition-colors focus:border-[#2448D8] focus:outline-none"
                        />
                        {fieldErrors.fullName && (
                          <p className="mt-1.5 text-xs text-red-700">
                            {fieldErrors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="organization"
                          className="block text-sm font-medium text-[#102A43]"
                        >
                          {t.contactPage.organizationLabel}
                        </label>
                        <input
                          id="organization"
                          name="organization"
                          type="text"
                          value={formData.organization}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              organization: e.target.value,
                            }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#D9E2EC] bg-white px-3.5 py-2.5 text-sm text-[#102A43] transition-colors focus:border-[#2448D8] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-[#102A43]"
                        >
                          {t.contactPage.emailLabel}
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                          aria-invalid={Boolean(fieldErrors.email)}
                          className="mt-1.5 w-full rounded-xl border border-[#D9E2EC] bg-white px-3.5 py-2.5 text-sm text-[#102A43] transition-colors focus:border-[#2448D8] focus:outline-none"
                        />
                        {fieldErrors.email && (
                          <p className="mt-1.5 text-xs text-red-700">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiryType"
                          className="block text-sm font-medium text-[#102A43]"
                        >
                          {t.contactPage.inquiryTypeLabel}
                        </label>
                        <select
                          id="inquiryType"
                          name="inquiryType"
                          value={formData.inquiryType}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              inquiryType: e.target.value as InquiryType,
                            }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#D9E2EC] bg-white px-3.5 py-2.5 text-sm text-[#102A43] transition-colors focus:border-[#2448D8] focus:outline-none"
                        >
                          <option value="it_project">
                            {t.contactPage.inquiryTypes.it_project}
                          </option>
                          <option value="software">
                            {t.contactPage.inquiryTypes.software}
                          </option>
                          <option value="partnership">
                            {t.contactPage.inquiryTypes.partnership}
                          </option>
                          <option value="quote">
                            {t.contactPage.inquiryTypes.quote}
                          </option>
                          <option value="information">
                            {t.contactPage.inquiryTypes.information}
                          </option>
                          <option value="recruitment">
                            {t.contactPage.inquiryTypes.recruitment}
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="domain"
                        className="block text-sm font-medium text-[#102A43]"
                      >
                        {t.contactPage.domainLabel}
                      </label>
                      <select
                        id="domain"
                        name="domain"
                        value={formData.domain}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            domain: e.target.value,
                          }))
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#D9E2EC] bg-white px-3.5 py-2.5 text-sm text-[#102A43] transition-colors focus:border-[#2448D8] focus:outline-none"
                      >
                        {t.activities.map((activity) => (
                          <option
                            key={activity.id}
                            value={activity.divisionName}
                          >
                            {activity.divisionName} — {activity.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-[#102A43]"
                      >
                        {t.contactPage.messageLabel}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                        aria-invalid={Boolean(fieldErrors.message)}
                        className="mt-1.5 w-full rounded-xl border border-[#D9E2EC] bg-white px-3.5 py-2.5 text-sm text-[#102A43] transition-colors focus:border-[#2448D8] focus:outline-none"
                      />
                      {fieldErrors.message && (
                        <p className="mt-1.5 text-xs text-red-700">
                          {fieldErrors.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="flex items-start gap-3 text-sm text-[#486581]">
                        <input
                          type="checkbox"
                          checked={formData.consentAccepted}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              consentAccepted: e.target.checked,
                            }))
                          }
                          className="mt-1 h-4 w-4 rounded border-[#D9E2EC] text-[#2448D8]"
                        />
                        <span>
                          {t.contactPage.consentPrefix}
                          <Link
                            to="/politique-confidentialite"
                            className="font-medium text-[#2448D8] underline-offset-2 hover:underline"
                          >
                            {t.contactPage.consentLink}
                          </Link>
                          {t.contactPage.consentSuffix}
                        </span>
                      </label>
                      {fieldErrors.consentAccepted && (
                        <p className="mt-1.5 text-xs text-red-700">
                          {fieldErrors.consentAccepted}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#2448D8] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D3AB8] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {isSubmitting
                            ? t.contactPage.submitLoading
                            : t.contactPage.submitIdle}
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Coordonnées issues de siteConfig */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#DCE7FF] bg-[#EDF3FF]/70 p-6 sm:p-8">
                <h2 className="font-display text-lg font-bold text-[#102A43]">
                  {t.contactPage.sidebarTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#486581]">
                  {t.contactPage.sidebarDescription}
                </p>

                <dl className="mt-6">
                  <ConfigFieldRow
                    label={t.configFieldLabels.email}
                    field={siteConfig.contact.email}
                  />
                  <ConfigFieldRow
                    label={t.configFieldLabels.phone}
                    field={siteConfig.contact.phone}
                  />
                  <ConfigFieldRow
                    label={t.configFieldLabels.whatsapp}
                    field={siteConfig.contact.whatsapp}
                  />
                  <ConfigFieldRow
                    label={t.configFieldLabels.address}
                    field={siteConfig.contact.address}
                  />
                  <ConfigFieldRow
                    label={t.configFieldLabels.officeHours}
                    field={siteConfig.contact.officeHours}
                  />
                  <ConfigFieldRow
                    label={t.configFieldLabels.formEndpoint}
                    field={siteConfig.contact.formEndpoint}
                  />
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
