import { PageHeader } from '../components/PageHeader';
import { PageBlueprintSection } from '../components/PageBlueprintSection';
import { ConfigFieldRow } from '../components/ConfigFieldRow';
import { OfficialPosterShowcase } from '../components/OfficialPosterShowcase';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';

export function AboutPage() {
  useDocumentMeta('/a-propos');
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        sectionLabel={t.nav.about}
        title={t.aboutPage.headerTitle}
        description={t.aboutPage.headerDescription}
      />

      <PageBlueprintSection
        introTitle={t.aboutPage.introTitle}
        introText={t.aboutPage.introText}
        modules={t.aboutPage.modules}
        emptyStateNote={t.aboutPage.emptyNote}
        ctaLabel={t.aboutPage.ctaLabel}
        ctaTo="/contact"
      />

      <OfficialPosterShowcase />

      <section className="border-t border-[#D9E2EC] bg-[#F2F5F8] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-[#D9E2EC] bg-white p-6 sm:p-8">
            <h2 className="font-display text-lg font-bold text-[#102A43]">
              {t.aboutPage.configTitle}
            </h2>
            <p className="mt-2 text-sm text-[#486581]">
              {t.aboutPage.configSubtitle}
            </p>
            <dl className="mt-6">
              <ConfigFieldRow
                label={t.configFieldLabels.websiteDomain}
                field={siteConfig.company.websiteDomain}
              />
              <ConfigFieldRow
                label={t.configFieldLabels.address}
                field={siteConfig.contact.address}
              />
              <ConfigFieldRow
                label={t.configFieldLabels.legalForm}
                field={siteConfig.legal.legalForm}
              />
              <ConfigFieldRow
                label={t.configFieldLabels.registrationNumber}
                field={siteConfig.legal.registrationNumber}
              />
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
