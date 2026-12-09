import { Settings2 } from 'lucide-react';
import {
  parsePhoneLinks,
  parseWhatsAppLinks,
  resolveConfigField,
  type ConfigurableField,
} from '../data/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ConfigFieldRowProps {
  readonly label: string;
  readonly field: ConfigurableField;
}

export function ConfigFieldRow({ label, field }: ConfigFieldRowProps) {
  const { language, t } = useLanguage();
  const resolved = resolveConfigField(field, t);

  const prefill =
    language === 'en'
      ? 'Hello SIBICO TECHNOLOGIES, I would like to discuss a project.'
      : 'Bonjour SIBICO TECHNOLOGIES, je souhaite échanger au sujet d’un projet.';

  const renderConfiguredValue = () => {
    if (field.configKey === 'SITE_CONFIG.contact.whatsapp') {
      const waLinks = parseWhatsAppLinks(field.value, prefill);
      if (waLinks.length > 0) {
        return (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            {waLinks.map((item) => (
              <a
                key={item.digits}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#15803D] tabular-nums transition-colors hover:text-[#166534] hover:underline"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{item.display}</span>
              </a>
            ))}
          </div>
        );
      }
    }

    if (field.configKey === 'SITE_CONFIG.contact.phone') {
      const phoneLinks = parsePhoneLinks(field.value);
      if (phoneLinks.length > 0) {
        return (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {phoneLinks.map((item) => (
              <a
                key={item.digits}
                href={item.href}
                className="font-medium text-[#102A43] tabular-nums transition-colors hover:text-[#2448D8] hover:underline"
              >
                {item.display}
              </a>
            ))}
          </div>
        );
      }
    }

    if (field.configKey === 'SITE_CONFIG.contact.email') {
      return (
        <a
          href={`mailto:${resolved.displayValue}`}
          className="font-medium text-[#102A43] transition-colors hover:text-[#2448D8] hover:underline"
        >
          {resolved.displayValue}
        </a>
      );
    }

    return <span className="text-[#102A43]">{resolved.displayValue}</span>;
  };

  return (
    <div className="flex flex-col gap-1 border-b border-[#D9E2EC] py-3.5 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <dt className="text-sm font-medium text-[#102A43]">{label}</dt>
      <dd className="text-sm text-[#486581]">
        {resolved.isConfigured ? (
          renderConfiguredValue()
        ) : (
          <span className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#486581]">
            <Settings2
              className="h-3.5 w-3.5 shrink-0 text-[#168AAD]"
              aria-hidden="true"
            />
            <span>{resolved.displayValue}</span>
          </span>
        )}
      </dd>
    </div>
  );
}
