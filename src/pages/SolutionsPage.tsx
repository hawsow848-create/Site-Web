import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PageBlueprintSection } from '../components/PageBlueprintSection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';

export function SolutionsPage() {
  useDocumentMeta('/solutions');
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        sectionLabel={t.nav.solutions}
        title={t.solutionsPage.headerTitle}
        description={t.solutionsPage.headerDescription}
      />

      <PageBlueprintSection
        introTitle={t.solutionsPage.introTitle}
        introText={t.solutionsPage.introText}
        modules={t.solutionsPage.modules}
        emptyStateNote={t.solutionsPage.emptyNote}
        ctaLabel={t.solutionsPage.ctaLabel}
        ctaTo="/contact?type=quote"
      />

      <section className="border-t border-[#D9E2EC] bg-[#F2F5F8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#102A43]">
              {t.solutionsPage.demoCatalogTitle}
            </h2>
            <p className="mt-2 text-sm text-[#486581]">
              {t.solutionsPage.demoCatalogSubtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {t.demoSolutions.map((solution) => (
              <article
                key={solution.id}
                id={solution.id}
                className="flex flex-col justify-between rounded-lg border border-[#D9E2EC] bg-white p-6"
              >
                <div>
                  <p className="font-mono-tech text-xs text-[#486581]">
                    {solution.badge}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#102A43]">
                    {solution.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#168AAD]">
                    {t.homePage.solutionsDomainLabel} : {solution.domain}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#486581]">
                    {solution.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#F2F5F8] pt-4">
                  <Link
                    to="/contact?type=software"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102A43] hover:text-[#168AAD]"
                  >
                    <span>{t.common.requestQuote}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
