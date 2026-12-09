import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#F2F5F8] py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono-tech text-sm font-medium text-[#168AAD]">
          {t.notFound.code}
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
          {t.notFound.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#486581]">
          {t.notFound.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#102A43] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#168AAD]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.common.backToHome}</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-md border border-[#D9E2EC] bg-white px-5 py-3 text-sm font-semibold text-[#102A43] transition-colors duration-150 hover:border-[#102A43]"
          >
            <span>{t.common.contactUs}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
