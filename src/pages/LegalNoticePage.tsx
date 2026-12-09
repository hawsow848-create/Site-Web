import { PageHeader } from '../components/PageHeader';
import { ConfigFieldRow } from '../components/ConfigFieldRow';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';

export function LegalNoticePage() {
  useDocumentMeta('/mentions-legales');
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        sectionLabel={t.nav.legal}
        title={t.legalPage.headerTitle}
        description={t.legalPage.headerDescription}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-[#D9E2EC] bg-white p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#102A43]">
              {t.legalPage.cardTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#486581]">
              {t.legalPage.cardSubtitle}
            </p>

            <dl className="mt-6">
              <ConfigFieldRow
                label={t.legalPage.fields.companyName}
                field={{
                  value: siteConfig.company.name,
                  configKey: 'SITE_CONFIG.company.name',
                  placeholderKey: 'websiteDomain',
                }}
              />
              <ConfigFieldRow
                label={t.legalPage.fields.legalForm}
                field={siteConfig.legal.legalForm}
              />
              <ConfigFieldRow
                label={t.legalPage.fields.registrationNumber}
                field={siteConfig.legal.registrationNumber}
              />
              <ConfigFieldRow
                label={t.legalPage.fields.taxIdentifier}
                field={siteConfig.legal.taxIdentifier}
              />
              <ConfigFieldRow
                label={t.legalPage.fields.address}
                field={siteConfig.contact.address}
              />
              <ConfigFieldRow
                label={t.legalPage.fields.email}
                field={siteConfig.contact.email}
              />
              <ConfigFieldRow
                label={t.legalPage.fields.phone}
                field={siteConfig.contact.phone}
              />
              <ConfigFieldRow
                label={t.legalPage.fields.publishingDirector}
                field={siteConfig.legal.publishingDirector}
              />
              <ConfigFieldRow
                label={t.legalPage.fields.hostProvider}
                field={siteConfig.legal.hostProvider}
              />
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
