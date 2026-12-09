import { useEffect } from 'react';
import { ROUTE_TO_META_KEY, type AppRoutePath } from '../data/navigation';
import { useLanguage } from '../i18n/LanguageContext';

function upsertMetaTag(
  selector: string,
  attribute: 'name' | 'property',
  key: string,
  content: string,
) {
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function useDocumentMeta(routePath: AppRoutePath, customTitle?: string) {
  const { t } = useLanguage();

  useEffect(() => {
    const metaKey = ROUTE_TO_META_KEY[routePath];
    const meta = t.routes[metaKey];
    const title = customTitle ?? meta.seoTitle;
    const description = meta.seoDescription;
    const currentUrl = window.location.origin + window.location.pathname;

    document.title = title;

    upsertMetaTag('meta[name="description"]', 'name', 'description', description);
    upsertMetaTag('meta[property="og:locale"]', 'property', 'og:locale', t.ogLocale);
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      description,
    );
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', currentUrl);
    upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      description,
    );

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);
  }, [routePath, customTitle, t]);
}
