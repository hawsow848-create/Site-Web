export type LanguageCode = 'fr' | 'en';

export interface RouteSeoTranslation {
  readonly label: string;
  readonly seoTitle: string;
  readonly seoDescription: string;
}

export interface ActivityTranslation {
  readonly index: string;
  readonly id: string;
  readonly cardCode: string;
  readonly divisionName: string;
  readonly title: string;
  readonly shortDescription: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
}

export interface DemoSolutionTranslation {
  readonly id: string;
  readonly badge: string;
  readonly name: string;
  readonly domain: string;
  readonly description: string;
  readonly statusNote: string;
  readonly discoverLabel: string;
}

export interface RealisationDomainCard {
  readonly id: string;
  readonly title: string;
  readonly sector: string;
  readonly description: string;
  readonly statusLabel: string;
  readonly statusKind: 'prototype' | 'in_progress' | 'completed';
}

export interface NewsPreviewCard {
  readonly id: string;
  readonly category: string;
  readonly title: string;
  readonly summary: string;
  readonly dateLabel: string;
}

export interface ApproachCommitment {
  readonly index: string;
  readonly title: string;
  readonly description: string;
}

export interface BlueprintModuleTranslation {
  readonly index: string;
  readonly title: string;
  readonly purpose: string;
}

export interface TranslationDictionary {
  readonly languageCode: LanguageCode;
  readonly htmlLang: string;
  readonly ogLocale: string;
  readonly company: {
    readonly name: string;
    readonly signature: string;
    readonly nature: string;
    readonly markets: readonly string[];
  };
  readonly common: {
    readonly skipToContent: string;
    readonly requestQuote: string;
    readonly learnMore: string;
    readonly discover: string;
    readonly discoverExpertise: string;
    readonly home: string;
    readonly backToHome: string;
    readonly contactUs: string;
    readonly openMenu: string;
    readonly closeMenu: string;
    readonly languageSwitcherLabel: string;
    readonly configPrefix: string;
    readonly architectureLabel: string;
    readonly accuracyHeading: string;
  };
  readonly nav: {
    readonly home: string;
    readonly about: string;
    readonly expertises: string;
    readonly solutions: string;
    readonly realisations: string;
    readonly actualites: string;
    readonly contact: string;
    readonly careers: string;
    readonly privacy: string;
    readonly legal: string;
  };
  readonly routes: {
    readonly home: RouteSeoTranslation;
    readonly about: RouteSeoTranslation;
    readonly expertises: RouteSeoTranslation;
    readonly solutions: RouteSeoTranslation;
    readonly realisations: RouteSeoTranslation;
    readonly actualites: RouteSeoTranslation;
    readonly carrieres: RouteSeoTranslation;
    readonly contact: RouteSeoTranslation;
    readonly privacy: RouteSeoTranslation;
    readonly legal: RouteSeoTranslation;
    readonly admin: RouteSeoTranslation;
  };
  readonly homePage: {
    readonly heroBadge: string;
    readonly heroTitleStart: string;
    readonly heroTitleHighlight: string;
    readonly heroDescription: string;
    readonly heroPrimaryCta: string;
    readonly heroSecondaryCta: string;
    readonly heroSignatureLabel: string;
    readonly heroImageAlt: string;
    readonly floatingIndicators: readonly {
      readonly title: string;
      readonly subtitle: string;
    }[];
    readonly aboutBadge: string;
    readonly aboutTitleStart: string;
    readonly aboutTitleHighlight: string;
    readonly aboutText: string;
    readonly aboutCommitments: readonly string[];
    readonly aboutCta: string;
    readonly aboutImageAlt: string;
    readonly expertisesTitle: string;
    readonly expertisesSubtitle: string;
    readonly expertisesAllLink: string;
    readonly solutionsBadge: string;
    readonly solutionsTitle: string;
    readonly solutionsSubtitle: string;
    readonly solutionsAllCta: string;
    readonly solutionsDisclaimer: string;
    readonly solutionsDomainLabel: string;
    readonly realisationsBadge: string;
    readonly realisationsTitle: string;
    readonly realisationsSubtitle: string;
    readonly realisationsAllLink: string;
    readonly realisationsDisclaimer: string;
    readonly realisationsCta: string;
    readonly engagementTitle: string;
    readonly engagementSubtitle: string;
    readonly newsTitle: string;
    readonly newsSubtitle: string;
    readonly newsAllLink: string;
    readonly newsReadMore: string;
    readonly newsDisclaimer: string;
    readonly contactBannerTitle: string;
    readonly contactBannerDescription: string;
    readonly contactBannerPrimaryCta: string;
    readonly contactBannerSecondaryCta: string;
    readonly contactBannerCardTitle: string;
    readonly posterShowcase: {
      readonly badge: string;
      readonly titleStart: string;
      readonly titleHighlight: string;
      readonly description: string;
      readonly motto: string;
      readonly pillarsHeading: string;
      readonly pillars: readonly string[];
      readonly marketsLabel: string;
      readonly expandLabel: string;
      readonly closeLabel: string;
      readonly imageAlt: string;
      readonly primaryCta: string;
      readonly secondaryCta: string;
    };
  };
  readonly activities: readonly ActivityTranslation[];
  readonly demoSolutions: readonly DemoSolutionTranslation[];
  readonly realisationCards: readonly RealisationDomainCard[];
  readonly newsCards: readonly NewsPreviewCard[];
  readonly approachCommitments: readonly ApproachCommitment[];
  readonly aboutPage: {
    readonly headerTitle: string;
    readonly headerDescription: string;
    readonly introTitle: string;
    readonly introText: string;
    readonly emptyNote: string;
    readonly ctaLabel: string;
    readonly configTitle: string;
    readonly configSubtitle: string;
    readonly modules: readonly BlueprintModuleTranslation[];
  };
  readonly expertisesPage: {
    readonly headerTitle: string;
    readonly headerDescription: string;
    readonly filterAll: string;
    readonly filterEngineering: string;
    readonly filterIntelligence: string;
    readonly filterAdvisory: string;
    readonly filterAriaLabel: string;
    readonly countSingular: string;
    readonly countPlural: string;
    readonly deliverablesLabel: string;
    readonly requestQuoteLink: string;
  };
  readonly solutionsPage: {
    readonly headerTitle: string;
    readonly headerDescription: string;
    readonly introTitle: string;
    readonly introText: string;
    readonly emptyNote: string;
    readonly ctaLabel: string;
    readonly demoCatalogTitle: string;
    readonly demoCatalogSubtitle: string;
    readonly modules: readonly BlueprintModuleTranslation[];
  };
  readonly realisationsPage: {
    readonly headerTitle: string;
    readonly headerDescription: string;
    readonly introTitle: string;
    readonly introText: string;
    readonly emptyNote: string;
    readonly ctaLabel: string;
    readonly modules: readonly BlueprintModuleTranslation[];
  };
  readonly actualitesPage: {
    readonly headerTitle: string;
    readonly headerDescription: string;
    readonly introTitle: string;
    readonly introText: string;
    readonly emptyNote: string;
    readonly ctaLabel: string;
    readonly modules: readonly BlueprintModuleTranslation[];
  };
  readonly carrieresPage: {
    readonly headerTitle: string;
    readonly headerDescription: string;
    readonly introTitle: string;
    readonly introText: string;
    readonly ctaLabel: string;
    readonly modules: readonly BlueprintModuleTranslation[];
  };
  readonly contactPage: {
    readonly headerTitle: string;
    readonly headerDescription: string;
    readonly formTitle: string;
    readonly formSubtitle: string;
    readonly requiredHint: string;
    readonly fullNameLabel: string;
    readonly organizationLabel: string;
    readonly emailLabel: string;
    readonly inquiryTypeLabel: string;
    readonly inquiryTypes: {
      readonly it_project: string;
      readonly software: string;
      readonly partnership: string;
      readonly quote: string;
      readonly information: string;
      readonly recruitment: string;
    };
    readonly domainLabel: string;
    readonly messageLabel: string;
    readonly consentPrefix: string;
    readonly consentLink: string;
    readonly consentSuffix: string;
    readonly submitIdle: string;
    readonly submitLoading: string;
    readonly successTitle: string;
    readonly successRefLabel: string;
    readonly successConnectedText: string;
    readonly successPreviewText: string;
    readonly sendAnother: string;
    readonly sidebarTitle: string;
    readonly sidebarDescription: string;
    readonly validation: {
      readonly fullName: string;
      readonly email: string;
      readonly message: string;
      readonly consent: string;
      readonly genericForm: string;
      readonly submitFailed: string;
    };
  };
  readonly privacyPage: {
    readonly headerTitle: string;
    readonly headerDescription: string;
    readonly sections: readonly {
      readonly title: string;
      readonly body: string;
    }[];
    readonly controllerLabel: string;
    readonly dpoLabel: string;
  };
  readonly legalPage: {
    readonly headerTitle: string;
    readonly headerDescription: string;
    readonly cardTitle: string;
    readonly cardSubtitle: string;
    readonly fields: {
      readonly companyName: string;
      readonly legalForm: string;
      readonly registrationNumber: string;
      readonly taxIdentifier: string;
      readonly address: string;
      readonly email: string;
      readonly phone: string;
      readonly publishingDirector: string;
      readonly hostProvider: string;
    };
  };
  readonly configFieldLabels: {
    readonly websiteDomain: string;
    readonly address: string;
    readonly email: string;
    readonly phone: string;
    readonly whatsapp: string;
    readonly officeHours: string;
    readonly formEndpoint: string;
    readonly legalForm: string;
    readonly registrationNumber: string;
    readonly linkedin: string;
    readonly x: string;
    readonly github: string;
  };
  readonly configPlaceholders: {
    readonly websiteDomain: string;
    readonly email: string;
    readonly phone: string;
    readonly whatsapp: string;
    readonly address: string;
    readonly officeHours: string;
    readonly formEndpoint: string;
    readonly legalForm: string;
    readonly registrationNumber: string;
    readonly taxIdentifier: string;
    readonly publishingDirector: string;
    readonly hostProvider: string;
    readonly dpoEmail: string;
    readonly linkedin: string;
    readonly x: string;
    readonly github: string;
  };
  readonly footer: {
    readonly shortPresentation: string;
    readonly navHeading: string;
    readonly expertisesHeading: string;
    readonly solutionsHeading: string;
    readonly coordinatesHeading: string;
    readonly socialHeading: string;
    readonly rightsReserved: string;
    readonly adminArchitectureLink: string;
  };
  readonly notFound: {
    readonly code: string;
    readonly title: string;
    readonly description: string;
  };
  readonly errorBoundary: {
    readonly title: string;
    readonly description: string;
    readonly reloadButton: string;
  };
  readonly adminPreparation: {
    readonly sectionLabel: string;
    readonly title: string;
    readonly description: string;
    readonly authStatusTitle: string;
    readonly authStatusDescription: string;
    readonly modulesTitle: string;
    readonly modules: readonly {
      readonly code: string;
      readonly title: string;
      readonly capability: string;
      readonly securityRequirement: string;
    }[];
  };
}
