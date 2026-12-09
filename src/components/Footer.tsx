import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandMark } from './BrandMark';
import { WhatsAppIcon } from './WhatsAppIcon';
import { MEDIA_ASSETS } from '../assets/mediaRegistry';
import { FOOTER_PRIMARY_NAV_ITEMS } from '../data/navigation';
import {
  parsePhoneLinks,
  parseWhatsAppLinks,
  resolveConfigField,
  siteConfig,
} from '../data/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';

export function Footer() {
  const { language, setLanguage, t } = useLanguage();
  const [logoError, setLogoError] = useState(false);

  const prefill =
    language === 'en'
      ? 'Hello SIBICO TECHNOLOGIES, I would like to discuss a project.'
      : 'Bonjour SIBICO TECHNOLOGIES, je souhaite échanger au sujet d’un projet.';

  const emailField = resolveConfigField(siteConfig.contact.email, t);
  const phoneField = resolveConfigField(siteConfig.contact.phone, t);
  const whatsappField = resolveConfigField(siteConfig.contact.whatsapp, t);
  const addressField = resolveConfigField(siteConfig.contact.address, t);

  const phoneLinks = parsePhoneLinks(siteConfig.contact.phone.value);
  const whatsappLinks = parseWhatsAppLinks(
    siteConfig.contact.whatsapp.value,
    prefill,
  );

  const linkedinField = resolveConfigField(siteConfig.social.linkedin, t);
  const xField = resolveConfigField(siteConfig.social.x, t);
  const githubField = resolveConfigField(siteConfig.social.github, t);

  return (
    <footer className="border-t border-[#D9E2EC] bg-[#102A43] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Identité institutionnelle */}
          <div className="lg:col-span-3">
            <Link
              to="/"
              aria-label={`${t.company.name} — ${t.company.signature}`}
              className="inline-flex items-center transition-opacity duration-150 hover:opacity-90"
            >
              {!logoError ? (
                <span className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm">
                  <img
                    src={MEDIA_ASSETS.officialLogo.src}
                    alt={`${t.company.name} — ${t.company.signature}`}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-11 w-auto object-contain"
                  />
                </span>
              ) : (
                <span className="inline-flex items-center gap-3 text-white">
                  <BrandMark variant="light" className="h-7 w-7 shrink-0" />
                  <span className="font-display text-base font-bold tracking-tight whitespace-nowrap">
                    {t.company.name}
                  </span>
                </span>
              )}
            </Link>

            <p className="mt-4 text-sm font-medium text-[#D5A33A]">
              « {t.company.signature} »
            </p>

            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {t.footer.shortPresentation}
            </p>

            <p className="mt-4 text-xs tracking-wide text-slate-300">
              {t.company.markets.join(' · ')}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-white">
              {t.footer.navHeading}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {FOOTER_PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-300 transition-colors duration-150 hover:text-white"
                  >
                    {t.nav[item.labelKey]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Domaines d'expertise */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-white">
              {t.footer.expertisesHeading}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {t.activities.map((activity) => (
                <li key={activity.id}>
                  <Link
                    to={`/expertises#${activity.id}`}
                    className="text-slate-300 transition-colors duration-150 hover:text-white"
                  >
                    {activity.divisionName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions technologiques */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-white">
              {t.footer.solutionsHeading}
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {t.demoSolutions.map((solution) => (
                <li key={solution.id}>
                  <Link
                    to={`/solutions#${solution.id}`}
                    className="text-slate-300 transition-colors duration-150 hover:text-white"
                  >
                    {solution.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coordonnées & Réseaux sociaux */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">
              {t.footer.coordinatesHeading}
            </h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div>
                <dt className="text-xs text-slate-400">
                  {t.configFieldLabels.address}
                </dt>
                <dd
                  className={
                    addressField.isConfigured
                      ? 'mt-0.5 text-slate-200'
                      : 'mt-0.5 font-mono-tech text-xs text-slate-400'
                  }
                >
                  {addressField.displayValue}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">
                  {t.configFieldLabels.email}
                </dt>
                <dd
                  className={
                    emailField.isConfigured
                      ? 'mt-0.5 text-slate-200'
                      : 'mt-0.5 font-mono-tech text-xs text-slate-400'
                  }
                >
                  {emailField.isConfigured ? (
                    <a
                      href={`mailto:${emailField.displayValue}`}
                      className="transition-colors hover:text-white hover:underline"
                    >
                      {emailField.displayValue}
                    </a>
                  ) : (
                    emailField.displayValue
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">
                  {t.configFieldLabels.phone}
                </dt>
                <dd className="mt-0.5">
                  {phoneField.isConfigured && phoneLinks.length > 0 ? (
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-slate-200 tabular-nums">
                      {phoneLinks.map((item) => (
                        <a
                          key={item.digits}
                          href={item.href}
                          className="transition-colors hover:text-white hover:underline"
                        >
                          {item.display}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <span className="font-mono-tech text-xs text-slate-400">
                      {phoneField.displayValue}
                    </span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">
                  {t.configFieldLabels.whatsapp}
                </dt>
                <dd className="mt-1">
                  {whatsappField.isConfigured && whatsappLinks.length > 0 ? (
                    <div className="flex flex-col gap-1.5">
                      {whatsappLinks.map((item) => (
                        <a
                          key={item.digits}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-slate-200 tabular-nums transition-colors hover:text-white hover:underline"
                        >
                          <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#4ADE80]" />
                          <span>{item.display}</span>
                        </a>
                      ))}
                    </div>
                  ) : (
                    <span className="font-mono-tech text-xs text-slate-400">
                      {whatsappField.displayValue}
                    </span>
                  )}
                </dd>
              </div>
            </dl>

            <h3 className="mt-5 font-display text-xs font-semibold uppercase tracking-wider text-slate-300">
              {t.footer.socialHeading}
            </h3>
            <ul className="mt-2 space-y-1 text-xs">
              {[
                { label: t.configFieldLabels.linkedin, field: linkedinField },
                { label: t.configFieldLabels.x, field: xField },
                { label: t.configFieldLabels.github, field: githubField },
              ].map((channel) => (
                <li key={channel.label} className="text-slate-400">
                  <span className="font-medium text-slate-300">
                    {channel.label} :
                  </span>{' '}
                  {channel.field.isConfigured ? (
                    <a
                      href={channel.field.displayValue}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-200 underline-offset-2 hover:text-white hover:underline"
                    >
                      {channel.field.displayValue}
                    </a>
                  ) : (
                    <span className="font-mono-tech">
                      {channel.field.displayValue}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs text-slate-300 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {t.company.name}.{' '}
            {t.footer.rightsReserved}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/politique-confidentialite"
              className="transition-colors duration-150 hover:text-white"
            >
              {t.nav.privacy}
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/mentions-legales"
              className="transition-colors duration-150 hover:text-white"
            >
              {t.nav.legal}
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              to="/admin"
              className="transition-colors duration-150 hover:text-white"
            >
              {t.footer.adminArchitectureLink}
            </Link>
            <span aria-hidden="true">·</span>
            <div
              role="group"
              aria-label={t.common.languageSwitcherLabel}
              className="inline-flex items-center rounded-md border border-white/20 bg-white/10 p-0.5"
            >
              <button
                type="button"
                onClick={() => setLanguage('fr')}
                aria-pressed={language === 'fr'}
                className={`rounded px-2 py-0.5 text-xs font-semibold transition-colors ${
                  language === 'fr'
                    ? 'bg-white text-[#102A43]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`rounded px-2 py-0.5 text-xs font-semibold transition-colors ${
                  language === 'en'
                    ? 'bg-white text-[#102A43]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
