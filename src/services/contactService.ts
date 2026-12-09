import { siteConfig, resolveConfigField } from '../data/siteConfig';
import type { TranslationDictionary } from '../i18n/types';

export type InquiryType =
  | 'it_project'
  | 'software'
  | 'partnership'
  | 'quote'
  | 'information'
  | 'recruitment';

export interface ContactInquiryPayload {
  readonly fullName: string;
  readonly organization: string;
  readonly email: string;
  readonly inquiryType: InquiryType;
  readonly domain: string;
  readonly message: string;
  readonly consentAccepted: boolean;
}

export interface ContactValidationResult {
  readonly valid: boolean;
  readonly errors: Partial<Record<keyof ContactInquiryPayload, string>>;
}

export interface ContactSubmissionResult {
  readonly status: 'recorded_local_preview' | 'submitted';
  readonly referenceId: string;
  readonly submittedAt: string;
  readonly transportConfigured: boolean;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactInquiry(
  payload: ContactInquiryPayload,
  t: TranslationDictionary,
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactInquiryPayload, string>> = {};

  if (payload.fullName.trim().length < 2) {
    errors.fullName = t.contactPage.validation.fullName;
  }

  if (!EMAIL_PATTERN.test(payload.email.trim())) {
    errors.email = t.contactPage.validation.email;
  }

  if (payload.message.trim().length < 20) {
    errors.message = t.contactPage.validation.message;
  }

  if (!payload.consentAccepted) {
    errors.consentAccepted = t.contactPage.validation.consent;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export async function submitContactInquiry(
  payload: ContactInquiryPayload,
  t: TranslationDictionary,
): Promise<ContactSubmissionResult> {
  const validation = validateContactInquiry(payload, t);
  if (!validation.valid) {
    throw new Error(t.contactPage.validation.genericForm);
  }

  const endpoint = resolveConfigField(siteConfig.contact.formEndpoint, t);
  const referenceId = `SIB-${Date.now().toString(36).toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  if (endpoint.isConfigured && siteConfig.contact.formEndpoint.value) {
    const response = await fetch(siteConfig.contact.formEndpoint.value, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        language: t.languageCode,
        referenceId,
        submittedAt,
      }),
    });

    if (!response.ok) {
      throw new Error(t.contactPage.validation.submitFailed);
    }

    return {
      status: 'submitted',
      referenceId,
      submittedAt,
      transportConfigured: true,
    };
  }

  return {
    status: 'recorded_local_preview',
    referenceId,
    submittedAt,
    transportConfigured: false,
  };
}
