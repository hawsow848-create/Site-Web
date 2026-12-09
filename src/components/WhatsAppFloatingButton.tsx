import { useEffect, useRef, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { parseWhatsAppLinks, siteConfig } from '../data/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';

export function WhatsAppFloatingButton() {
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const prefill =
    language === 'en'
      ? 'Hello SIBICO TECHNOLOGIES, I would like to discuss a project.'
      : 'Bonjour SIBICO TECHNOLOGIES, je souhaite échanger au sujet d’un projet.';

  const links = parseWhatsAppLinks(siteConfig.contact.whatsapp.value, prefill);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (links.length === 0) {
    return null;
  }

  const label =
    language === 'en' ? 'Chat on WhatsApp' : 'Écrire sur WhatsApp';

  if (links.length === 1) {
    return (
      <a
        href={links[0].href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#15803D] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#166534]"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </a>
    );
  }

  return (
    <div ref={containerRef} className="fixed bottom-5 right-5 z-40">
      {open && (
        <div
          role="dialog"
          aria-label={label}
          className="mb-3 w-72 rounded-2xl border border-[#DCE7FF] bg-white p-4 shadow-xl"
        >
          <div className="flex items-center justify-between border-b border-[#F2F5F8] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#15803D]/10 text-[#15803D]">
                <WhatsAppIcon className="h-4 w-4" />
              </span>
              <span className="font-display text-sm font-bold text-[#102A43]">
                {label}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={language === 'en' ? 'Close' : 'Fermer'}
              className="rounded-md p-1 text-[#486581] transition-colors hover:bg-[#F2F5F8] hover:text-[#102A43]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 space-y-2">
            {links.map((item) => (
              <a
                key={item.digits}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl border border-[#E6EEFF] bg-[#F8FAFF] px-3.5 py-2.5 text-sm font-semibold text-[#102A43] tabular-nums transition-colors hover:border-[#15803D] hover:bg-[#15803D]/5"
              >
                <span className="inline-flex items-center gap-2">
                  <WhatsAppIcon className="h-4 w-4 text-[#15803D]" />
                  <span>{item.display}</span>
                </span>
                <ExternalLink
                  className="h-3.5 w-3.5 text-[#486581]"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={label}
        title={label}
        className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#15803D] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#166534]"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </button>
    </div>
  );
}
