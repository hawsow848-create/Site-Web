import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { BlueprintModuleTranslation } from '../i18n/types';
import { useLanguage } from '../i18n/LanguageContext';

interface PageBlueprintSectionProps {
  readonly introTitle: string;
  readonly introText: string;
  readonly modules: readonly BlueprintModuleTranslation[];
  readonly emptyStateNote?: string;
  readonly ctaLabel?: string;
  readonly ctaTo?: string;
}

export function PageBlueprintSection({
  introTitle,
  introText,
  modules,
  emptyStateNote,
  ctaLabel,
  ctaTo = '/contact',
}: PageBlueprintSectionProps) {
  const { t } = useLanguage();

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#168AAD]">
              {t.common.architectureLabel}
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#102A43] sm:text-3xl">
              {introTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#486581]">
              {introText}
            </p>

            {emptyStateNote && (
              <div className="mt-6 rounded-lg border border-[#D9E2EC] bg-[#F2F5F8] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#102A43]">
                  {t.common.accuracyHeading}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#486581]">
                  {emptyStateNote}
                </p>
              </div>
            )}

            <div className="mt-8">
              <Link
                to={ctaTo}
                className="inline-flex items-center gap-2 rounded-md bg-[#102A43] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#168AAD]"
              >
                <span>{ctaLabel ?? t.common.contactUs}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#D9E2EC] rounded-lg border border-[#D9E2EC] bg-white">
              {modules.map((item) => (
                <article key={item.index} className="p-6 sm:p-8">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-tech text-sm font-medium text-[#168AAD]">
                      {item.index}.
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#102A43]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#486581]">
                        {item.purpose}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
