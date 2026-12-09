import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ExpertiseIcon } from '../components/ExpertiseIcon';
import { MediaFrame } from '../components/MediaFrame';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';
import { MEDIA_ASSETS, type MediaAsset } from '../assets/mediaRegistry';

type ExpertiseFilter = 'all' | 'engineering' | 'intelligence' | 'advisory';

const ACTIVITY_GROUP_MAP: Record<string, Exclude<ExpertiseFilter, 'all'>> = {
  'sibico-software': 'engineering',
  'sibico-it-solutions': 'engineering',
  'sibico-digital-design': 'advisory',
  'sibico-ai-innovation': 'intelligence',
  'sibico-academy': 'advisory',
  'sibico-cybersecurity': 'intelligence',
  'sibico-consulting': 'advisory',
};

const EXPERTISE_IMAGE_MAP: Record<string, MediaAsset> = {
  'sibico-software': MEDIA_ASSETS.expertiseSoftware,
  'sibico-it-solutions': MEDIA_ASSETS.expertiseItSolutions,
  'sibico-digital-design': MEDIA_ASSETS.expertiseDigitalDesign,
  'sibico-ai-innovation': MEDIA_ASSETS.expertiseAiInnovation,
  'sibico-academy': MEDIA_ASSETS.expertiseAcademy,
  'sibico-cybersecurity': MEDIA_ASSETS.expertiseCybersecurity,
  'sibico-consulting': MEDIA_ASSETS.expertiseConsulting,
};

export function ExpertisesPage() {
  useDocumentMeta('/expertises');
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<ExpertiseFilter>('all');

  const filterOptions: readonly {
    readonly key: ExpertiseFilter;
    readonly label: string;
  }[] = [
    { key: 'all', label: t.expertisesPage.filterAll },
    { key: 'engineering', label: t.expertisesPage.filterEngineering },
    { key: 'intelligence', label: t.expertisesPage.filterIntelligence },
    { key: 'advisory', label: t.expertisesPage.filterAdvisory },
  ];

  const visibleActivities =
    activeFilter === 'all'
      ? t.activities
      : t.activities.filter(
          (item) => ACTIVITY_GROUP_MAP[item.id] === activeFilter,
        );

  return (
    <>
      <PageHeader
        sectionLabel={t.nav.expertises}
        title={t.expertisesPage.headerTitle}
        description={t.expertisesPage.headerDescription}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E6EEFF] pb-6 sm:flex-row sm:items-center">
            <p className="text-sm text-[#486581]">
              <span className="font-semibold text-[#102A43] tabular-nums">
                {visibleActivities.length}
              </span>{' '}
              {visibleActivities.length > 1
                ? t.expertisesPage.countPlural
                : t.expertisesPage.countSingular}
            </p>

            <div
              role="group"
              aria-label={t.expertisesPage.filterAriaLabel}
              className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EDF3FF] p-1"
            >
              {filterOptions.map((option) => {
                const isSelected = activeFilter === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setActiveFilter(option.key)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                      isSelected
                        ? 'bg-white text-[#2448D8] shadow-xs'
                        : 'text-[#486581] hover:text-[#102A43]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 space-y-6">
            {visibleActivities.map((activity) => {
              const asset =
                EXPERTISE_IMAGE_MAP[activity.id] ?? MEDIA_ASSETS.expertiseSoftware;
              return (
                <article
                  key={activity.id}
                  id={activity.id}
                  className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#E6EEFF] bg-white p-6 shadow-institutional lg:grid-cols-12"
                >
                  <div className="lg:col-span-3">
                    <MediaFrame
                      asset={{
                        ...asset,
                        alt: `${activity.cardCode} — ${activity.shortDescription}`,
                      }}
                      imgClassName="h-full w-full rounded-xl object-cover"
                    />
                  </div>

                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EDF3FF] text-[#2448D8]">
                        <ExpertiseIcon id={activity.id} className="h-4 w-4" />
                      </span>
                      <span className="font-mono-tech text-xs font-medium text-[#168AAD]">
                        {activity.index}.
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-lg font-bold text-[#102A43]">
                      {activity.cardCode}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#486581]">
                      {activity.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-3">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#102A43]">
                      {t.expertisesPage.deliverablesLabel}
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[#486581]">
                      {activity.deliverables.map((deliverable) => (
                        <li key={deliverable}>{deliverable}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-start lg:col-span-2 lg:justify-end">
                    <Link
                      to={`/contact?type=quote&domaine=${encodeURIComponent(activity.divisionName)}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#EDF3FF] px-4 py-2.5 text-xs font-semibold text-[#2448D8] whitespace-nowrap transition-colors hover:bg-[#2448D8] hover:text-white"
                    >
                      <span>{t.expertisesPage.requestQuoteLink}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
