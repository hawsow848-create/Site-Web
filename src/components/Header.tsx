import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Send, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { MEDIA_ASSETS } from '../assets/mediaRegistry';
import { HEADER_NAV_ITEMS } from '../data/navigation';
import { useLanguage } from '../i18n/LanguageContext';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const { pathname } = useLocation();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6EEFF] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:gap-6 lg:px-8">
        {/* Gauche : Logo officiel SIBICO TECHNOLOGIES */}
        <Link
          to="/"
          aria-label={`${t.company.name} — ${t.company.signature}`}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[#102A43] transition-opacity duration-150 hover:opacity-90"
        >
          {!logoError ? (
            <img
              src={MEDIA_ASSETS.officialLogo.src}
              alt={`${t.company.name} — ${t.company.signature}`}
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-11 w-auto object-contain sm:h-13"
            />
          ) : (
            <>
              <BrandMark className="h-8 w-8 shrink-0" />
              <span className="font-display text-sm font-bold tracking-tight whitespace-nowrap sm:text-base">
                {t.company.name}
              </span>
            </>
          )}
        </Link>

        {/* Centre : Navigation horizontale */}
        <nav
          aria-label={t.footer.navHeading}
          className="hidden xl:flex items-center gap-2"
        >
          {HEADER_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#2448D8] font-semibold text-white shadow-xs'
                    : 'text-[#102A43] hover:bg-[#EDF3FF] hover:text-[#2448D8]'
                }`
              }
            >
              {t.nav[item.labelKey]}
            </NavLink>
          ))}
        </nav>

        {/* Droite : Sélecteur FR / EN + Bouton bleu Demander un devis */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.common.languageSwitcherLabel}
            className="hidden sm:inline-flex items-center rounded-full border border-[#D9E2EC] bg-[#F2F5F8] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLanguage('fr')}
              aria-pressed={language === 'fr'}
              className={`rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                language === 'fr'
                  ? 'bg-white text-[#102A43] shadow-xs'
                  : 'text-[#486581] hover:text-[#102A43]'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                language === 'en'
                  ? 'bg-white text-[#102A43] shadow-xs'
                  : 'text-[#486581] hover:text-[#102A43]'
              }`}
            >
              EN
            </button>
          </div>

          <Link
            to="/contact?type=quote"
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-[#2448D8] px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 shadow-xs transition-colors duration-150 hover:bg-[#1D3AB8] xl:text-sm"
          >
            <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.common.requestQuote}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={
              mobileMenuOpen ? t.common.closeMenu : t.common.openMenu
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D9E2EC] text-[#102A43] transition-colors duration-150 hover:bg-[#EDF3FF] xl:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu mobile / tablette */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-panel"
          className="border-t border-[#E6EEFF] bg-white xl:hidden"
        >
          <nav
            aria-label={t.footer.navHeading}
            className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6"
          >
            {HEADER_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center border-b border-[#F2F5F8] text-sm font-medium ${
                    isActive ? 'font-semibold text-[#2448D8]' : 'text-[#102A43]'
                  }`
                }
              >
                {t.nav[item.labelKey]}
              </NavLink>
            ))}

            <div className="mt-4 flex items-center justify-between gap-4 border-b border-[#F2F5F8] pb-4 sm:hidden">
              <span className="text-xs font-medium text-[#486581]">
                {t.common.languageSwitcherLabel}
              </span>
              <div
                role="group"
                aria-label={t.common.languageSwitcherLabel}
                className="inline-flex items-center rounded-lg border border-[#D9E2EC] bg-[#F2F5F8] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setLanguage('fr')}
                  aria-pressed={language === 'fr'}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                    language === 'fr'
                      ? 'bg-white text-[#102A43] shadow-xs'
                      : 'text-[#486581]'
                  }`}
                >
                  FR
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  aria-pressed={language === 'en'}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                    language === 'en'
                      ? 'bg-white text-[#102A43] shadow-xs'
                      : 'text-[#486581]'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <div className="pt-4">
              <Link
                to="/contact?type=quote"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#2448D8] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D3AB8]"
              >
                {t.common.requestQuote}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
