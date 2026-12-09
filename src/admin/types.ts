import type { LanguageCode } from '../i18n/types';

export type AdminModuleId =
  | 'auth'
  | 'software'
  | 'expertises'
  | 'realisations'
  | 'news'
  | 'contacts'
  | 'i18n'
  | 'media';

export type AdminRole = 'super_admin' | 'editor' | 'reviewer';

export interface LocalizedText {
  readonly fr: string;
  readonly en: string;
}

export interface AdminUserSession {
  readonly userId: string;
  readonly email: string;
  readonly role: AdminRole;
  readonly expiresAt: string;
}

export type PublicationStatus = 'draft' | 'review' | 'published' | 'archived';

export interface SoftwareProductRecord {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly logoMediaId: string | null;
  readonly domain: LocalizedText;
  readonly description: LocalizedText;
  readonly isDemo: boolean;
  readonly status: PublicationStatus;
  readonly updatedAt: string;
}

export interface ExpertiseRecord {
  readonly id: string;
  readonly divisionName: string;
  readonly title: LocalizedText;
  readonly shortDescription: LocalizedText;
  readonly deliverables: readonly LocalizedText[];
  readonly sortOrder: number;
}

export interface RealisationRecord {
  readonly id: string;
  readonly title: LocalizedText;
  readonly clientName: string;
  readonly clientAuthorizedForPublic: boolean;
  readonly sector: LocalizedText;
  readonly summary: LocalizedText;
  readonly mediaIds: readonly string[];
  readonly status: PublicationStatus;
  readonly publishedAt: string | null;
}

export interface NewsArticleRecord {
  readonly id: string;
  readonly slug: string;
  readonly title: LocalizedText;
  readonly excerpt: LocalizedText;
  readonly body: LocalizedText;
  readonly coverMediaId: string | null;
  readonly status: PublicationStatus;
  readonly publishedAt: string | null;
}

export interface ContactMessageRecord {
  readonly id: string;
  readonly referenceId: string;
  readonly fullName: string;
  readonly organization: string;
  readonly email: string;
  readonly inquiryType: string;
  readonly domain: string;
  readonly message: string;
  readonly language: LanguageCode;
  readonly workflowState: 'new' | 'qualified' | 'replied' | 'archived';
  readonly receivedAt: string;
}

export interface MediaDocumentRecord {
  readonly id: string;
  readonly filename: string;
  readonly mimeType: string;
  readonly sizeBytes: number;
  readonly kind: 'image' | 'logo' | 'document';
  readonly altText: LocalizedText;
  readonly storageKey: string;
  readonly uploadedAt: string;
}

/**
 * Contrat d'authentification sécurisée côté serveur.
 * Aucune vérification par mot de passe en dur n'est autorisée côté client.
 */
export interface AdminAuthPort {
  getSession(): Promise<AdminUserSession | null>;
  signOut(): Promise<void>;
}

/**
 * Contrat de persistance et de gestion des contenus administrables.
 */
export interface AdminContentPort {
  listSoftware(): Promise<readonly SoftwareProductRecord[]>;
  saveSoftware(record: SoftwareProductRecord): Promise<SoftwareProductRecord>;
  listExpertises(): Promise<readonly ExpertiseRecord[]>;
  listRealisations(): Promise<readonly RealisationRecord[]>;
  listNews(): Promise<readonly NewsArticleRecord[]>;
  listContactMessages(): Promise<readonly ContactMessageRecord[]>;
  listMedia(): Promise<readonly MediaDocumentRecord[]>;
}
