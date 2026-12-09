import { PageHeader } from '../components/PageHeader';
import { PageBlueprintSection } from '../components/PageBlueprintSection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';

export function RealisationsPage() {
  useDocumentMeta('/realisations');
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        sectionLabel={t.nav.realisations}
        title={t.realisationsPage.headerTitle}
        description={t.realisationsPage.headerDescription}
      />

      <PageBlueprintSection
        introTitle={t.realisationsPage.introTitle}
        introText={t.realisationsPage.introText}
        modules={t.realisationsPage.modules}
        emptyStateNote={t.realisationsPage.emptyNote}
        ctaLabel={t.realisationsPage.ctaLabel}
        ctaTo="/contact?type=quote"
      />
    </>
  );
}
