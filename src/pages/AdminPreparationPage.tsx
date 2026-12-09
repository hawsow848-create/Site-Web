import { Lock } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';
import { ADMIN_ARCHITECTURE_REGISTRY } from '../admin/adminArchitecture';

export function AdminPreparationPage() {
  useDocumentMeta('/admin');
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        sectionLabel={t.adminPreparation.sectionLabel}
        title={t.adminPreparation.title}
        description={t.adminPreparation.description}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-[#D9E2EC] bg-[#F2F5F8] p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <Lock
                className="mt-0.5 h-5 w-5 shrink-0 text-[#102A43]"
                aria-hidden="true"
              />
              <div>
                <h2 className="font-display text-lg font-bold text-[#102A43]">
                  {t.adminPreparation.authStatusTitle}
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#486581]">
                  {t.adminPreparation.authStatusDescription}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="font-display text-2xl font-bold text-[#102A43]">
              {t.adminPreparation.modulesTitle}
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {t.adminPreparation.modules.map((mod, idx) => {
                const blueprint = ADMIN_ARCHITECTURE_REGISTRY[idx];
                return (
                  <article
                    key={mod.code}
                    className="rounded-lg border border-[#D9E2EC] bg-white p-6"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono-tech text-sm font-medium text-[#168AAD]">
                        {mod.code}.
                      </span>
                      {blueprint && (
                        <span className="font-mono-tech text-xs text-[#486581]">
                          {blueprint.endpointNamespace}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#102A43]">
                      {mod.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#486581]">
                      {mod.capability}
                    </p>
                    <p className="mt-3 border-t border-[#F2F5F8] pt-3 text-xs text-[#102A43]">
                      {mod.securityRequirement}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
