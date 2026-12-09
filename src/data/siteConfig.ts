import type { TranslationDictionary } from '../i18n/types';

export interface ConfigurableField {
  readonly value: string | null;
  readonly configKey: string;
  readonly placeholderKey: keyof TranslationDictionary['configPlaceholders'];
}

export interface SiteConfig {
  readonly company: {
    readonly name: string;
    readonly shortName: string;
    readonly websiteDomain: ConfigurableField;
  };
  readonly contact: {
    readonly email: ConfigurableField;
    readonly phone: ConfigurableField;
    readonly whatsapp: ConfigurableField;
    readonly address: ConfigurableField;
    readonly officeHours: ConfigurableField;
    readonly formEndpoint: ConfigurableField;
  };
  readonly legal: {
    readonly legalForm: ConfigurableField;
    readonly registrationNumber: ConfigurableField;
    readonly taxIdentifier: ConfigurableField;
    readonly publishingDirector: ConfigurableField;
    readonly hostProvider: ConfigurableField;
    readonly dpoEmail: ConfigurableField;
  };
  readonly institutionalRecords: {
    readonly clientReferencesConfigured: boolean;
    readonly certificationsConfigured: boolean;
    readonly partnershipsConfigured: boolean;
    readonly socialChannelsConfigured: boolean;
  };
  readonly social: {
    readonly linkedin: ConfigurableField;
    readonly x: ConfigurableField;
    readonly github: ConfigurableField;
  };
}

/**
 * Configuration centrale de SIBICO TECHNOLOGIES.
 * Les valeurs non encore communiquées restent explicitement à `null`
 * afin de ne jamais afficher d'information fictive.
 */
export const siteConfig: SiteConfig = {
  company: {
    name: 'SIBICO TECHNOLOGIES',
    shortName: 'SIBICO',
    websiteDomain: {
      value: null,
      configKey: 'SITE_CONFIG.company.websiteDomain',
      placeholderKey: 'websiteDomain',
    },
  },
  contact: {
    email: {
      value: 'hawsow848@gmail.com',
      configKey: 'SITE_CONFIG.contact.email',
      placeholderKey: 'email',
    },
    phone: {
      value: '+20 110 268 7597 - +224 622 68 77 71',
      configKey: 'SITE_CONFIG.contact.phone',
      placeholderKey: 'phone',
    },
    whatsapp: {
      value: '+20 110 268 7597 - +224 622 68 77 71',
      configKey: 'SITE_CONFIG.contact.whatsapp',
      placeholderKey: 'whatsapp',
    },
    address: {
      value: null,
      configKey: 'SITE_CONFIG.contact.address',
      placeholderKey: 'address',
    },
    officeHours: {
      value: null,
      configKey: 'SITE_CONFIG.contact.officeHours',
      placeholderKey: 'officeHours',
    },
    formEndpoint: {
      value: null,
      configKey: 'SITE_CONFIG.contact.formEndpoint',
      placeholderKey: 'formEndpoint',
    },
  },
  legal: {
    legalForm: {
      value: null,
      configKey: 'SITE_CONFIG.legal.legalForm',
      placeholderKey: 'legalForm',
    },
    registrationNumber: {
      value: null,
      configKey: 'SITE_CONFIG.legal.registrationNumber',
      placeholderKey: 'registrationNumber',
    },
    taxIdentifier: {
      value: null,
      configKey: 'SITE_CONFIG.legal.taxIdentifier',
      placeholderKey: 'taxIdentifier',
    },
    publishingDirector: {
      value: null,
      configKey: 'SITE_CONFIG.legal.publishingDirector',
      placeholderKey: 'publishingDirector',
    },
    hostProvider: {
      value: null,
      configKey: 'SITE_CONFIG.legal.hostProvider',
      placeholderKey: 'hostProvider',
    },
    dpoEmail: {
      value: null,
      configKey: 'SITE_CONFIG.legal.dpoEmail',
      placeholderKey: 'dpoEmail',
    },
  },
  institutionalRecords: {
    clientReferencesConfigured: false,
    certificationsConfigured: false,
    partnershipsConfigured: false,
    socialChannelsConfigured: false,
  },
  social: {
    linkedin: {
      value: null,
      configKey: 'SITE_CONFIG.social.linkedin',
      placeholderKey: 'linkedin',
    },
    x: {
      value: null,
      configKey: 'SITE_CONFIG.social.x',
      placeholderKey: 'x',
    },
    github: {
      value: null,
      configKey: 'SITE_CONFIG.social.github',
      placeholderKey: 'github',
    },
  },
};

export function resolveConfigField(
  field: ConfigurableField,
  t: TranslationDictionary,
): {
  isConfigured: boolean;
  displayValue: string;
} {
  if (field.value && field.value.trim().length > 0) {
    return {
      isConfigured: true,
      displayValue: field.value,
    };
  }

  return {
    isConfigured: false,
    displayValue: `[${t.common.configPrefix} : ${t.configPlaceholders[field.placeholderKey]}]`,
  };
}

export interface DirectContactLink {
  readonly display: string;
  readonly digits: string;
  readonly href: string;
}

export function parseWhatsAppLinks(
  rawValue: string | null,
  prefillMessage?: string,
): readonly DirectContactLink[] {
  if (!rawValue || rawValue.trim().length === 0) {
    return [];
  }

  const encodedMessage = prefillMessage
    ? `?text=${encodeURIComponent(prefillMessage)}`
    : '';

  return rawValue
    .split(/\s*-\s*|\s*\/\s*|\s*,\s*/)
    .map((segment) => segment.trim())
    .filter((segment) => segment.length > 0)
    .map((display) => {
      const digits = display.replace(/\D/g, '');
      return {
        display,
        digits,
        href: `https://wa.me/${digits}${encodedMessage}`,
      };
    })
    .filter((item) => item.digits.length >= 6);
}

export function parsePhoneLinks(
  rawValue: string | null,
): readonly DirectContactLink[] {
  if (!rawValue || rawValue.trim().length === 0) {
    return [];
  }

  return rawValue
    .split(/\s*-\s*|\s*\/\s*|\s*,\s*/)
    .map((segment) => segment.trim())
    .filter((segment) => segment.length > 0)
    .map((display) => {
      const digits = display.replace(/\D/g, '');
      return {
        display,
        digits,
        href: `tel:+${digits}`,
      };
    })
    .filter((item) => item.digits.length >= 6);
}

