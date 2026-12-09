import { PageHeader } from '../components/PageHeader';
import { ConfigFieldRow } from '../components/ConfigFieldRow';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';

export function PrivacyPolicyPage() {
  useDocumentMeta('/politique-confidentialite');
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        sectionLabel={t.nav.privacy}
        title={t.privacyPage.headerTitle}
        description={t.privacyPage.headerDescription}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
          {t.privacyPage.sections.map((section, idx) => (
            <article
              key={section.title}
              className={`space-y-3 ${
                idx > 0 ? 'border-t border-[#D9E2EC] pt-8' : ''
              }`}
            >
              <h2 className="font-display text-xl font-bold text-[#102A43]">
                {section.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#486581] sm:text-base">
                {section.body}
              </p>

              {idx === t.privacyPage.sections.length - 1 && (
                <dl className="mt-4 rounded-lg border border-[#D9E2EC] bg-[#F2F5F8] px-5 py-2">
                  <ConfigFieldRow
                    label={t.privacyPage.controllerLabel}
                    field={{
                      value: siteConfig.company.name,
                      configKey: 'SITE_CONFIG.company.name',
                      placeholderKey: 'websiteDomain',
                    }}
                  />
                  <ConfigFieldRow
                    label={t.privacyPage.dpoLabel}
                    field={siteConfig.legal.dpoEmail}
                  />
                </dl>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
