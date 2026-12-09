import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ExpertisesPage } from './pages/ExpertisesPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { RealisationsPage } from './pages/RealisationsPage';
import { ActualitesPage } from './pages/ActualitesPage';
import { CarrieresPage } from './pages/CarrieresPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { LegalNoticePage } from './pages/LegalNoticePage';
import { AdminPreparationPage } from './pages/AdminPreparationPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <LanguageProvider>
      <ErrorBoundary>
        <BrowserRouter>
          <MainLayout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/a-propos" element={<AboutPage />} />
              <Route path="/expertises" element={<ExpertisesPage />} />
              <Route path="/solutions" element={<SolutionsPage />} />
              <Route path="/realisations" element={<RealisationsPage />} />
              <Route path="/actualites" element={<ActualitesPage />} />
              <Route path="/carrieres" element={<CarrieresPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route
                path="/politique-confidentialite"
                element={<PrivacyPolicyPage />}
              />
              <Route path="/mentions-legales" element={<LegalNoticePage />} />
              <Route path="/admin" element={<AdminPreparationPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </MainLayout>
        </BrowserRouter>
      </ErrorBoundary>
    </LanguageProvider>
  );
}
