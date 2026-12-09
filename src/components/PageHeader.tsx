import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface PageHeaderProps {
  readonly sectionLabel: string;
  readonly title: string;
  readonly description: string;
}

export function PageHeader({
  sectionLabel,
  title,
  description,
}: PageHeaderProps) {
  const { t } = useLanguage();

  return (
    <section className="border-b border-[#E6EEFF] bg-gradient-to-b from-[#EDF3FF]/70 to-[#F2F5F8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-medium text-[#486581]"
        >
          <Link to="/" className="transition-colors hover:text-[#102A43]">
            {t.common.home}
          </Link>
          <ChevronRight
            className="h-3.5 w-3.5 text-[#486581]"
            aria-hidden="true"
          />
          <span className="text-[#102A43]">{sectionLabel}</span>
        </nav>

        <h1 className="mt-5 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl lg:text-5xl">
          {title}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#486581] sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
