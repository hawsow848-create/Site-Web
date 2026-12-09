import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  Globe2,
  Layers,
  LifeBuoy,
  Lightbulb,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { MEDIA_ASSETS, type MediaAsset } from '../assets/mediaRegistry';
import { MediaFrame } from '../components/MediaFrame';
import { MotionReveal } from '../components/MotionReveal';
import { ExpertiseIcon } from '../components/ExpertiseIcon';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { OfficialPosterShowcase } from '../components/OfficialPosterShowcase';
import { useLanguage } from '../i18n/LanguageContext';
import {
  parsePhoneLinks,
  parseWhatsAppLinks,
  resolveConfigField,
  siteConfig,
} from '../data/siteConfig';

const EXPERTISE_IMAGE_MAP: Record<string, MediaAsset> = {
  'sibico-software': MEDIA_ASSETS.expertiseSoftware,
  'sibico-it-solutions': MEDIA_ASSETS.expertiseItSolutions,
  'sibico-digital-design': MEDIA_ASSETS.expertiseDigitalDesign,
  'sibico-ai-innovation': MEDIA_ASSETS.expertiseAiInnovation,
  'sibico-academy': MEDIA_ASSETS.expertiseAcademy,
  'sibico-cybersecurity': MEDIA_ASSETS.expertiseCybersecurity,
  'sibico-consulting': MEDIA_ASSETS.expertiseConsulting,
};

const REALISATION_IMAGES: readonly MediaAsset[] = [
  MEDIA_ASSETS.expertiseSoftware,
  MEDIA_ASSETS.expertiseItSolutions,
  MEDIA_ASSETS.globalConnectivity,
];

const NEWS_IMAGES: readonly MediaAsset[] = [
  MEDIA_ASSETS.heroArchitecture,
  MEDIA_ASSETS.expertiseDigitalDesign,
  MEDIA_ASSETS.expertiseCybersecurity,
  MEDIA_ASSETS.expertiseAiInnovation,
];

function OfficialHeroBannerVisual({
  alt,
  primaryCtaLabel,
  secondaryCtaLabel,
  indicatorLabels,
}: {
  readonly alt: string;
  readonly primaryCtaLabel: string;
  readonly secondaryCtaLabel: string;
  readonly indicatorLabels: readonly string[];
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <MediaFrame
        asset={{
          ...MEDIA_ASSETS.heroTechTeam,
          alt,
        }}
        priority
        imgClassName="h-full w-full rounded-2xl object-cover"
      />
    );
  }

  return (
    <div className="relative w-full">
      <img
        src={MEDIA_ASSETS.officialBanner.src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="eager"
        onError={() => setHasError(true)}
        className="block h-auto w-full rounded-2xl select-none"
      />

      {/* Zones cliquables accessibles alignées sur les boutons et indicateurs de la bannière */}
      <Link
        to="/solutions"
        aria-label={primaryCtaLabel}
        className="absolute left-[5.4%] top-[61.5%] h-[7.5%] w-[18.8%] rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2448D8]"
      />
      <Link
        to="/contact"
        aria-label={secondaryCtaLabel}
        className="absolute left-[25.1%] top-[61.5%] h-[7.5%] w-[17.4%] rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2448D8]"
      />
      <Link
        to="/expertises"
        aria-label={indicatorLabels[0] ?? 'Expertises'}
        className="absolute left-[10.3%] top-[73.5%] h-[12.5%] w-[19.4%] rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2448D8]"
      />
      <Link
        to="/solutions"
        aria-label={indicatorLabels[1] ?? 'Solutions'}
        className="absolute left-[30.2%] top-[73.5%] h-[12.5%] w-[19.4%] rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2448D8]"
      />
      <Link
        to="/a-propos"
        aria-label={indicatorLabels[2] ?? 'International'}
        className="absolute left-[50.2%] top-[73.5%] h-[12.5%] w-[19.4%] rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2448D8]"
      />
      <Link
        to="/a-propos"
        aria-label={indicatorLabels[3] ?? 'Quality'}
        className="absolute left-[70.1%] top-[73.5%] h-[12.5%] w-[19.4%] rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2448D8]"
      />
    </div>
  );
}

function SoftwarePreviewIllustration({ index }: { readonly index: number }) {
  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#DCE7FF] bg-gradient-to-br from-[#F6F9FF] via-white to-[#EDF3FF] p-4">
      <div className="flex items-center justify-between border-b border-[#E6EEFF] pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#102A43]/25" />
          <span className="h-2 w-2 rounded-full bg-[#168AAD]/40" />
          <span className="h-2 w-2 rounded-full bg-[#2448D8]/50" />
        </div>
        <span className="font-mono-tech text-[10px] font-medium text-[#486581]">
          SIBICO UI
        </span>
      </div>

      <div className="my-3 grid grid-cols-12 gap-2.5">
        <div className="col-span-4 space-y-2 rounded-lg border border-[#E6EEFF] bg-white p-2.5">
          <div className="h-2 w-3/4 rounded bg-[#102A43]/80" />
          <div className="h-1.5 w-full rounded bg-[#D9E2EC]" />
          <div className="h-1.5 w-5/6 rounded bg-[#D9E2EC]" />
          <div className="mt-2 h-6 w-full rounded bg-[#EDF3FF]" />
        </div>
        <div className="col-span-8 space-y-2 rounded-lg border border-[#E6EEFF] bg-white p-2.5">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-1/2 rounded bg-[#2448D8]" />
            <div className="h-2.5 w-8 rounded bg-[#D5A33A]" />
          </div>
          {index === 0 && (
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              <div className="h-10 rounded bg-[#F2F5F8]" />
              <div className="h-10 rounded bg-[#EDF3FF]" />
              <div className="h-10 rounded bg-[#F2F5F8]" />
            </div>
          )}
          {index === 1 && (
            <div className="space-y-1.5 pt-1">
              <div className="h-3 w-full rounded bg-[#EDF3FF]" />
              <div className="h-3 w-11/12 rounded bg-[#F2F5F8]" />
              <div className="h-3 w-4/5 rounded bg-[#EDF3FF]" />
            </div>
          )}
          {index === 2 && (
            <div className="flex items-end gap-1.5 pt-2">
              <div className="h-6 w-1/4 rounded bg-[#168AAD]/30" />
              <div className="h-9 w-1/4 rounded bg-[#2448D8]/70" />
              <div className="h-7 w-1/4 rounded bg-[#102A43]/60" />
              <div className="h-10 w-1/4 rounded bg-[#168AAD]" />
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-[#486581]">
        <span className="h-1.5 w-16 rounded bg-[#D9E2EC]" />
        <span className="h-1.5 w-10 rounded bg-[#2448D8]/40" />
      </div>
    </div>
  );
}

export function HomePage() {
  useDocumentMeta('/');
  const { language, t } = useLanguage();
  const solutionsTrackRef = useRef<HTMLDivElement | null>(null);

  const prefillMessage =
    language === 'en'
      ? 'Hello SIBICO TECHNOLOGIES, I would like to discuss a project.'
      : 'Bonjour SIBICO TECHNOLOGIES, je souhaite échanger au sujet d’un projet.';

  const phoneField = resolveConfigField(siteConfig.contact.phone, t);
  const emailField = resolveConfigField(siteConfig.contact.email, t);
  const whatsappField = resolveConfigField(siteConfig.contact.whatsapp, t);
  const phoneLinks = parsePhoneLinks(siteConfig.contact.phone.value);
  const whatsappLinks = parseWhatsAppLinks(
    siteConfig.contact.whatsapp.value,
    prefillMessage,
  );

  const scrollSolutions = (direction: 'prev' | 'next') => {
    if (!solutionsTrackRef.current) return;
    const offset = direction === 'next' ? 320 : -320;
    solutionsTrackRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const indicatorIcons = [Layers, Cpu, Globe2, Award] as const;
  const aboutIcons = [TrendingUp, Cpu, SlidersHorizontal, Users] as const;
  const engagementIcons = [Compass, Lightbulb, Code2, LifeBuoy] as const;

  return (
    <>
      {/* 1. GRANDE BANNIÈRE PRINCIPALE — AFFICHAGE INTÉGRAL SANS BARRE DE NAVIGATION RÉPÉTÉE */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EAF2FF] via-[#F7FAFF] to-[#EDF3FF]/80 pb-10 pt-6 sm:pb-12 sm:pt-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="sr-only">
            {t.homePage.heroTitleStart}
            {t.homePage.heroTitleHighlight}
          </h1>

          {/* Bannière officielle complète sans barre de navigation répétée */}
          <div className="rounded-3xl border border-[#DCE7FF] bg-white p-2 shadow-institutional sm:p-3">
            <OfficialHeroBannerVisual
              alt={t.homePage.heroImageAlt}
              primaryCtaLabel={t.homePage.heroPrimaryCta}
              secondaryCtaLabel={t.homePage.heroSecondaryCta}
              indicatorLabels={t.homePage.floatingIndicators.map(
                (item) => item.title,
              )}
            />
          </div>

          {/* Traduction anglaise affichée uniquement lorsque le visiteur passe en mode EN */}
          {language === 'en' && (
            <>
              <div className="mt-8 rounded-3xl border border-[#DCE7FF] bg-white/95 p-6 shadow-sm sm:p-8">
                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#CFE0FF] bg-[#E8F0FF] px-4 py-1.5 text-xs font-semibold tracking-wider text-[#2448D8]">
                      <Lightbulb className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.homePage.heroBadge}</span>
                    </div>
                    <p className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#102A43] sm:text-3xl">
                      {t.homePage.heroTitleStart}
                      <span className="text-[#2448D8]">
                        {t.homePage.heroTitleHighlight}
                      </span>
                    </p>
                    <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[#486581]">
                      {t.homePage.heroDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
                    <Link
                      to="/solutions"
                      className="inline-flex items-center gap-2 rounded-full bg-[#2448D8] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shadow-sm transition-colors duration-150 hover:bg-[#1D3AB8]"
                    >
                      <span>{t.homePage.heroPrimaryCta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-full border border-[#2448D8]/35 bg-white px-6 py-3.5 text-sm font-semibold text-[#102A43] whitespace-nowrap shadow-xs transition-colors duration-150 hover:border-[#2448D8] hover:text-[#2448D8]"
                    >
                      <MessageSquare
                        className="h-4 w-4 text-[#2448D8]"
                        aria-hidden="true"
                      />
                      <span>{t.homePage.heroSecondaryCta}</span>
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-[#E6EEFF] bg-white p-6 shadow-floating-strip sm:p-8">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {t.homePage.floatingIndicators.map((indicator, idx) => {
                    const IconComponent = indicatorIcons[idx] ?? ShieldCheck;
                    return (
                      <div key={indicator.title} className="flex items-start gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EDF3FF] text-[#2448D8]">
                          <IconComponent className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h2 className="font-display text-sm font-bold text-[#102A43]">
                            {indicator.title}
                          </h2>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#486581]">
                            {indicator.subtitle}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* 3. SECTION PRÉSENTATION DE L'ENTREPRISE */}
      <section className="bg-gradient-to-b from-[#EDF3FF]/80 via-[#F5F8FF] to-white pb-16 pt-20 lg:pb-24 lg:pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Grande photo à gauche */}
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-3xl border border-[#DCE7FF] bg-white p-2 shadow-institutional">
                  <MediaFrame
                    asset={{
                      ...MEDIA_ASSETS.heroArchitecture,
                      alt: t.homePage.aboutImageAlt,
                    }}
                    imgClassName="h-full w-full rounded-2xl object-cover"
                  />
                </div>
              </div>

              {/* Bloc de présentation à droite */}
              <div className="lg:col-span-6">
                <span className="inline-flex items-center rounded-full border border-[#D6E4FF] bg-white px-3.5 py-1 text-xs font-semibold text-[#2448D8]">
                  {t.homePage.aboutBadge}
                </span>

                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
                  {t.homePage.aboutTitleStart}
                  <span className="text-[#2448D8]">
                    {t.homePage.aboutTitleHighlight}
                  </span>
                </h2>

                <p className="mt-5 text-base leading-relaxed text-[#486581]">
                  {t.homePage.aboutText}
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {t.homePage.aboutCommitments.map((label, idx) => {
                    const Icon = aboutIcons[idx] ?? CheckCircle2;
                    return (
                      <div
                        key={label}
                        className="flex flex-col items-start rounded-xl border border-[#E6EEFF] bg-white p-3.5 shadow-xs"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EDF3FF] text-[#2448D8]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="mt-2.5 text-xs font-semibold leading-snug text-[#102A43]">
                          {label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8">
                  <Link
                    to="/a-propos"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2448D8] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1D3AB8]"
                  >
                    <span>{t.homePage.aboutCta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 3B. PRÉSENTATION INSTITUTIONNELLE GRAND FORMAT */}
      <OfficialPosterShowcase />

      {/* 4. SECTION NOS EXPERTISES (7 cartes illustrées avec images uniques) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
                {t.homePage.expertisesTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#486581]">
                {t.homePage.expertisesSubtitle}
              </p>
            </div>

            <Link
              to="/expertises"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2448D8] whitespace-nowrap transition-colors hover:text-[#102A43]"
            >
              <span>{t.homePage.expertisesAllLink}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Rangée supérieure : 4 cartes */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.activities.slice(0, 4).map((activity, idx) => {
              const asset =
                EXPERTISE_IMAGE_MAP[activity.id] ?? MEDIA_ASSETS.expertiseSoftware;
              return (
                <MotionReveal key={activity.id} delay={idx * 0.04}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6EEFF] bg-white shadow-institutional transition-transform duration-200 hover:-translate-y-0.5">
                    <div className="p-2.5 pb-0">
                      <MediaFrame
                        asset={{
                          ...asset,
                          alt: `${activity.cardCode} — ${activity.shortDescription}`,
                        }}
                        imgClassName="h-full w-full rounded-xl object-cover"
                      />
                    </div>

                    <div className="relative z-10 -mt-6 flex justify-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DCE7FF] bg-white text-[#2448D8] shadow-md">
                        <ExpertiseIcon id={activity.id} className="h-5 w-5" />
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 pt-3 text-center">
                      <div>
                        <h3 className="font-display text-sm font-bold tracking-wide text-[#102A43]">
                          {activity.cardCode}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#486581] sm:text-sm">
                          {activity.shortDescription}
                        </p>
                      </div>

                      <div className="mt-4 pt-2">
                        <Link
                          to={`/expertises#${activity.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2448D8] transition-colors hover:text-[#102A43]"
                        >
                          <span>{t.common.discover}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>

          {/* Rangée inférieure : 3 cartes équilibrées */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.activities.slice(4, 7).map((activity, idx) => {
              const asset =
                EXPERTISE_IMAGE_MAP[activity.id] ?? MEDIA_ASSETS.expertiseConsulting;
              return (
                <MotionReveal key={activity.id} delay={(idx + 4) * 0.04}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6EEFF] bg-white shadow-institutional transition-transform duration-200 hover:-translate-y-0.5">
                    <div className="p-2.5 pb-0">
                      <MediaFrame
                        asset={{
                          ...asset,
                          alt: `${activity.cardCode} — ${activity.shortDescription}`,
                        }}
                        imgClassName="h-full w-full rounded-xl object-cover"
                      />
                    </div>

                    <div className="relative z-10 -mt-6 flex justify-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DCE7FF] bg-white text-[#2448D8] shadow-md">
                        <ExpertiseIcon id={activity.id} className="h-5 w-5" />
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 pt-3 text-center">
                      <div>
                        <h3 className="font-display text-sm font-bold tracking-wide text-[#102A43]">
                          {activity.cardCode}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#486581] sm:text-sm">
                          {activity.shortDescription}
                        </p>
                      </div>

                      <div className="mt-4 pt-2">
                        <Link
                          to={`/expertises#${activity.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2448D8] transition-colors hover:text-[#102A43]"
                        >
                          <span>{t.common.discover}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SECTION NOS SOLUTIONS TECHNOLOGIQUES */}
      <section className="bg-white px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-[#DCE7FF] bg-[#EDF3FF]/85 p-6 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Présentation à gauche */}
            <div className="lg:col-span-4">
              <span className="inline-flex items-center rounded-full border border-[#D6E4FF] bg-white px-3.5 py-1 text-xs font-semibold text-[#2448D8]">
                {t.homePage.solutionsBadge}
              </span>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#102A43]">
                {t.homePage.solutionsTitle}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#486581] sm:text-base">
                {t.homePage.solutionsSubtitle}
              </p>

              <p className="mt-4 text-xs leading-relaxed text-[#486581]">
                {t.homePage.solutionsDisclaimer}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/solutions"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2448D8] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1D3AB8]"
                >
                  <span>{t.homePage.solutionsAllCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollSolutions('prev')}
                    aria-label="Previous solutions"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D6E4FF] bg-white text-[#102A43] transition-colors hover:border-[#2448D8] hover:text-[#2448D8]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollSolutions('next')}
                    aria-label="Next solutions"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D6E4FF] bg-white text-[#102A43] transition-colors hover:border-[#2448D8] hover:text-[#2448D8]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Fiches logiciels à droite */}
            <div className="lg:col-span-8">
              <div
                ref={solutionsTrackRef}
                className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0"
              >
                {t.demoSolutions.map((solution, idx) => (
                  <article
                    key={solution.id}
                    className="flex min-w-[270px] snap-start flex-col justify-between rounded-2xl border border-[#DCE7FF] bg-white p-5 shadow-institutional lg:min-w-0"
                  >
                    <div>
                      <SoftwarePreviewIllustration index={idx} />

                      <p className="mt-4 text-[11px] font-semibold text-[#168AAD]">
                        {t.homePage.solutionsDomainLabel} · {solution.domain}
                      </p>

                      <h3 className="mt-1.5 font-display text-base font-bold text-[#102A43]">
                        {solution.name}
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed text-[#486581]">
                        {solution.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#F2F5F8] pt-3">
                      <p className="text-[11px] text-[#486581]">
                        {solution.statusNote}
                      </p>
                      <Link
                        to={`/solutions#${solution.id}`}
                        className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2448D8] transition-colors hover:text-[#102A43]"
                      >
                        <span>{solution.discoverLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECTION NOS RÉALISATIONS — NOTRE SAVOIR-FAIRE EN ACTION */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-[#D6E4FF] bg-[#EDF3FF] px-3 py-1 text-xs font-semibold text-[#2448D8]">
                {t.homePage.realisationsBadge}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
                {t.homePage.realisationsTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#486581]">
                {t.homePage.realisationsSubtitle}
              </p>
            </div>

            <Link
              to="/realisations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2448D8] whitespace-nowrap transition-colors hover:text-[#102A43]"
            >
              <span>{t.homePage.realisationsAllLink}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-4 text-xs text-[#486581]">
            {t.homePage.realisationsDisclaimer}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {t.realisationCards.map((card, idx) => {
              const asset =
                REALISATION_IMAGES[idx] ?? MEDIA_ASSETS.globalConnectivity;
              return (
                <MotionReveal key={card.id} delay={idx * 0.05}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6EEFF] bg-white shadow-institutional">
                    <div className="p-2.5 pb-0">
                      <MediaFrame
                        asset={{
                          ...asset,
                          alt: `${card.title} — ${card.sector}`,
                        }}
                        imgClassName="h-full w-full rounded-xl object-cover"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-semibold text-[#168AAD]">
                          {card.sector} · {card.statusLabel}
                        </p>
                        <h3 className="mt-2 font-display text-lg font-bold text-[#102A43]">
                          {card.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#486581]">
                          {card.description}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-[#F2F5F8] pt-4">
                        <Link
                          to="/realisations"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2448D8] transition-colors hover:text-[#102A43]"
                        >
                          <span>{t.homePage.realisationsCta}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. SECTION NOTRE ENGAGEMENT (FOND BLEU PROFOND + PHOTOGRAPHIE) */}
      <section className="relative overflow-hidden bg-[#102A43] py-16 text-white lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
        >
          <img
            src={MEDIA_ASSETS.expertiseCybersecurity.src}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#102A43] via-[#102A43]/95 to-[#102A43]/85"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {t.homePage.engagementTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-200">
                {t.homePage.engagementSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {t.approachCommitments.map((commitment, idx) => {
                const Icon = engagementIcons[idx] ?? ShieldCheck;
                return (
                  <div
                    key={commitment.index}
                    className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#168AAD]/25 text-[#7DD3FC]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono-tech text-xs font-medium text-[#D5A33A]">
                        {commitment.index}.
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-white">
                      {commitment.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                      {commitment.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. SECTION ACTUALITÉS & INNOVATIONS (4 cartes d'articles illustrées) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
                {t.homePage.newsTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#486581]">
                {t.homePage.newsSubtitle}
              </p>
            </div>

            <Link
              to="/actualites"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2448D8] whitespace-nowrap transition-colors hover:text-[#102A43]"
            >
              <span>{t.homePage.newsAllLink}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-4 text-xs text-[#486581]">
            {t.homePage.newsDisclaimer}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.newsCards.map((article, idx) => {
              const asset = NEWS_IMAGES[idx] ?? MEDIA_ASSETS.heroArchitecture;
              return (
                <MotionReveal key={article.id} delay={idx * 0.04}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6EEFF] bg-white shadow-institutional">
                    <div className="p-2.5 pb-0">
                      <MediaFrame
                        asset={{
                          ...asset,
                          alt: `${article.category} — ${article.title}`,
                        }}
                        imgClassName="h-full w-full rounded-xl object-cover"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-xs font-medium text-[#168AAD]">
                          {article.category} · {article.dateLabel}
                        </p>
                        <h3 className="mt-2 font-display text-base font-bold leading-snug text-[#102A43]">
                          {article.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#486581]">
                          {article.summary}
                        </p>
                      </div>

                      <div className="mt-4 pt-2">
                        <Link
                          to="/actualites"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2448D8] transition-colors hover:text-[#102A43]"
                        >
                          <span>{t.homePage.newsReadMore}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. BANDEAU FINAL DE CONTACT */}
      <section className="bg-white px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#102A43] via-[#1B428A] to-[#2448D8] p-8 text-white shadow-institutional sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {t.homePage.contactBannerTitle}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-100">
                {t.homePage.contactBannerDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact?type=quote"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#102A43] whitespace-nowrap transition-colors duration-150 hover:bg-[#EDF3FF]"
                >
                  <span>{t.homePage.contactBannerPrimaryCta}</span>
                  <ArrowRight className="h-4 w-4 text-[#2448D8]" aria-hidden="true" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-white/20"
                >
                  <span>{t.homePage.contactBannerSecondaryCta}</span>
                </Link>
              </div>
            </div>

            {/* Carte blanche droite (emplacements configurables) */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white p-6 text-[#102A43] shadow-xl sm:p-8">
                <h3 className="font-display text-lg font-bold text-[#102A43]">
                  {t.homePage.contactBannerCardTitle}
                </h3>

                <dl className="mt-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF3FF] text-[#2448D8]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-medium text-[#486581]">
                        {t.configFieldLabels.phone}
                      </dt>
                      <dd className="mt-0.5">
                        {phoneField.isConfigured && phoneLinks.length > 0 ? (
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            {phoneLinks.map((item) => (
                              <a
                                key={item.digits}
                                href={item.href}
                                className="text-sm font-semibold text-[#102A43] tabular-nums transition-colors hover:text-[#2448D8] hover:underline"
                              >
                                {item.display}
                              </a>
                            ))}
                          </div>
                        ) : (
                          <span className="font-mono-tech text-xs text-[#486581]">
                            {phoneField.displayValue}
                          </span>
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF3FF] text-[#2448D8]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-medium text-[#486581]">
                        {t.configFieldLabels.email}
                      </dt>
                      <dd
                        className={
                          emailField.isConfigured
                            ? 'mt-0.5 text-sm font-semibold text-[#102A43]'
                            : 'mt-0.5 font-mono-tech text-xs text-[#486581]'
                        }
                      >
                        {emailField.isConfigured ? (
                          <a
                            href={`mailto:${emailField.displayValue}`}
                            className="transition-colors hover:text-[#2448D8] hover:underline"
                          >
                            {emailField.displayValue}
                          </a>
                        ) : (
                          emailField.displayValue
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#15803D]/10 text-[#15803D]">
                      <WhatsAppIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <dt className="text-xs font-medium text-[#486581]">
                        {t.configFieldLabels.whatsapp}
                      </dt>
                      <dd className="mt-1">
                        {whatsappField.isConfigured && whatsappLinks.length > 0 ? (
                          <div className="flex flex-wrap items-center gap-2">
                            {whatsappLinks.map((item) => (
                              <a
                                key={item.digits}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-[#15803D]/25 bg-[#15803D]/5 px-2.5 py-1 text-xs font-semibold text-[#15803D] tabular-nums transition-colors hover:bg-[#15803D] hover:text-white sm:text-sm"
                              >
                                <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                                <span>{item.display}</span>
                              </a>
                            ))}
                          </div>
                        ) : (
                          <span className="font-mono-tech text-xs text-[#486581]">
                            {whatsappField.displayValue}
                          </span>
                        )}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
