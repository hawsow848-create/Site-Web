import { PageHeader } from '../components/PageHeader';
import { PageBlueprintSection } from '../components/PageBlueprintSection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';

export function ActualitesPage() {
  useDocumentMeta('/actualites');
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        sectionLabel={t.nav.actualites}
        title={t.actualitesPage.headerTitle}
        description={t.actualitesPage.headerDescription}
      />

      <PageBlueprintSection
        introTitle={t.actualitesPage.introTitle}
        introText={t.actualitesPage.introText}
        modules={t.actualitesPage.modules}
        emptyStateNote={t.actualitesPage.emptyNote}
        ctaLabel={t.actualitesPage.ctaLabel}
        ctaTo="/contact"
      />
    </>
  );
}
