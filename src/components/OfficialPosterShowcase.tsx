import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Globe2,
  Handshake,
  Lightbulb,
  Maximize2,
  X,
} from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/mediaRegistry';
import { useLanguage } from '../i18n/LanguageContext';
import { MotionReveal } from './MotionReveal';

const PILLAR_ICONS = [Lightbulb, Award, Handshake, Globe2] as const;

export function OfficialPosterShowcase() {
  const { t } = useLanguage();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasError, setHasError] = useState(false);

  const showcase = t.homePage.posterShowcase;

  useEffect(() => {
    if (!isFullscreen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsFullscreen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen]);

  if (hasError) {
    return null;
  }

  return (
    <section
      aria-labelledby="official-poster-heading"
      className="border-y border-[#E6EEFF] bg-gradient-to-b from-[#F4F8FF] via-[#F8FAFF] to-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Visuel officiel grand format */}
            <div className="lg:col-span-7 xl:col-span-8">
              <div className="group relative overflow-hidden rounded-3xl border border-[#DCE7FF] bg-white p-3 shadow-institutional sm:p-4">
                <button
                  type="button"
                  onClick={() => setIsFullscreen(true)}
                  aria-label={showcase.expandLabel}
                  className="block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-[#F8FAFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2448D8]"
                >
                  <img
                    src={MEDIA_ASSETS.officialPoster.src}
                    alt={showcase.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setHasError(true)}
                    className="h-auto w-full rounded-2xl object-contain transition-transform duration-300 group-hover:scale-[1.008]"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setIsFullscreen(true)}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#DCE7FF] bg-[#F4F8FF] px-4 py-2.5 text-xs font-semibold text-[#102A43] transition-colors duration-150 hover:border-[#2448D8] hover:bg-[#EDF3FF] hover:text-[#2448D8] sm:absolute sm:bottom-7 sm:right-7 sm:mt-0 sm:w-auto sm:rounded-full sm:bg-white/95 sm:px-4 sm:py-2 sm:shadow-md sm:backdrop-blur-sm"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{showcase.expandLabel}</span>
                </button>
              </div>
            </div>

            {/* Colonne éditoriale structurée */}
            <div className="lg:sticky lg:top-28 lg:col-span-5 xl:col-span-4">
              <span className="inline-flex items-center rounded-full border border-[#CFE0FF] bg-[#E8F0FF] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#2448D8]">
                {showcase.badge}
              </span>

              <h2
                id="official-poster-heading"
                className="mt-4 font-display text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl lg:text-[2.15rem] lg:leading-[1.18]"
              >
                {showcase.titleStart}
                <span className="text-[#2448D8]">{showcase.titleHighlight}</span>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#486581]">
                {showcase.description}
              </p>

              {/* Carte devise & présence géographique */}
              <div className="mt-6 rounded-2xl border border-[#DCE7FF] bg-white p-5 shadow-xs">
                <p className="font-display text-sm font-bold text-[#102A43]">
                  {showcase.motto}
                </p>
                <p className="mt-1.5 text-xs font-semibold tracking-wide text-[#168AAD]">
                  {showcase.marketsLabel}
                </p>
              </div>

              {/* Piliers */}
              <div className="mt-6">
                <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#486581]">
                  {showcase.pillarsHeading}
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {showcase.pillars.map((pillar, index) => {
                    const Icon = PILLAR_ICONS[index] ?? Lightbulb;
                    return (
                      <li
                        key={pillar}
                        className="flex items-center gap-3 rounded-xl border border-[#E6EEFF] bg-white px-4 py-3 shadow-xs"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EDF3FF] text-[#2448D8]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-sm font-semibold text-[#102A43]">
                          {pillar}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setIsFullscreen(true)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2448D8] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#1D3AB8]"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  <span>{showcase.expandLabel}</span>
                </button>

                <Link
                  to="/solutions"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D9E2EC] bg-white px-6 py-3.5 text-sm font-semibold text-[#102A43] transition-colors duration-150 hover:border-[#2448D8] hover:text-[#2448D8]"
                >
                  <span>{showcase.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>

      {/* Modale Plein Écran */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={showcase.imageAlt}
          onClick={() => setIsFullscreen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A192F]/90 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-full max-w-5xl flex-col items-center overflow-hidden rounded-2xl bg-white p-2 shadow-2xl sm:p-3"
          >
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              aria-label={showcase.closeLabel}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#102A43]/90 text-white shadow-md transition-colors hover:bg-[#2448D8]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="max-h-[88vh] overflow-y-auto rounded-xl">
              <img
                src={MEDIA_ASSETS.officialPoster.src}
                alt={showcase.imageAlt}
                referrerPolicy="no-referrer"
                className="h-auto w-full max-w-4xl rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
