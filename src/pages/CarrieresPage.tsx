import { PageHeader } from '../components/PageHeader';
import { PageBlueprintSection } from '../components/PageBlueprintSection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';

export function CarrieresPage() {
  useDocumentMeta('/carrieres');
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        sectionLabel={t.nav.careers}
        title={t.carrieresPage.headerTitle}
        description={t.carrieresPage.headerDescription}
      />

      <PageBlueprintSection
        introTitle={t.carrieresPage.introTitle}
        introText={t.carrieresPage.introText}
        modules={t.carrieresPage.modules}
        ctaLabel={t.carrieresPage.ctaLabel}
        ctaTo="/contact?type=recruitment"
      />
    </>
  );
}
