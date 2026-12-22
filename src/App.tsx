import React, { Suspense, lazy, useEffect, useCallback, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { MarketplaceProvider } from './context/MarketplaceContext';
import { BrandedLoader } from './components/common/BrandedLoader';
import { DemoControlBar } from './components/common/DemoControlBar';
import { ToastContainer } from './components/common/ToastContainer';

// Public Home loaded immediately; other views split into lazy chunks for desktop performance
import { HomePage } from './pages/public/HomePage';

const HowItWorksPage = lazy(() =>
  import('./pages/public/StandalonePublicPages').then((m) => ({ default: m.HowItWorksPage }))
);
const PricingPage = lazy(() =>
  import('./pages/public/StandalonePublicPages').then((m) => ({ default: m.PricingPage }))
);
const FaqPage = lazy(() =>
  import('./pages/public/StandalonePublicPages').then((m) => ({ default: m.FaqPage }))
);
const GlossaryPage = lazy(() =>
  import('./pages/public/StandalonePublicPages').then((m) => ({ default: m.GlossaryPage }))
);
const LegalPage = lazy(() =>
  import('./pages/public/StandalonePublicPages').then((m) => ({ default: m.LegalPage }))
);
const LoginPage = lazy(() =>
  import('./pages/public/StandalonePublicPages').then((m) => ({ default: m.LoginPage }))
);

const ClinicianRegisterPage = lazy(() =>
  import('./pages/registration/ClinicianRegisterPage').then((m) => ({
    default: m.ClinicianRegisterPage,
  }))
);
const CompanyRegisterPage = lazy(() =>
  import('./pages/registration/CompanyRegisterPage').then((m) => ({
    default: m.CompanyRegisterPage,
  }))
);

// Clinician Portal
const ClinicianDashboardPage = lazy(() =>
  import('./pages/clinician/ClinicianDashboardPage').then((m) => ({
    default: m.ClinicianDashboardPage,
  }))
);
const ClinicianInventionsPage = lazy(() =>
  import('./pages/clinician/ClinicianInventionsPage').then((m) => ({
    default: m.ClinicianInventionsPage,
  }))
);
const ClinicianNewInventionPage = lazy(() =>
  import('./pages/clinician/ClinicianInventionsPage').then((m) => ({
    default: m.ClinicianNewInventionPage,
  }))
);
const ClinicianInventionDetailPage = lazy(() =>
  import('./pages/clinician/ClinicianInventionDetailPage').then((m) => ({
    default: m.ClinicianInventionDetailPage,
  }))
);
const ClinicianRequestsPage = lazy(() =>
  import('./pages/clinician/ClinicianRequestsPage').then((m) => ({
    default: m.ClinicianRequestsPage,
  }))
);
const ClinicianVaultPage = lazy(() =>
  import('./pages/clinician/ClinicianVaultPage').then((m) => ({
    default: m.ClinicianVaultPage,
  }))
);
const ClinicianAgreementsPage = lazy(() =>
  import('./pages/clinician/ClinicianAgreementsPage').then((m) => ({
    default: m.ClinicianAgreementsPage,
  }))
);
const ClinicianActivityPage = lazy(() =>
  import('./pages/clinician/ClinicianActivityPage').then((m) => ({
    default: m.ClinicianActivityPage,
  }))
);
const ClinicianProfilePage = lazy(() =>
  import('./pages/clinician/ClinicianProfileSettingsPages').then((m) => ({
    default: m.ClinicianProfilePage,
  }))
);
const ClinicianSettingsPage = lazy(() =>
  import('./pages/clinician/ClinicianProfileSettingsPages').then((m) => ({
    default: m.ClinicianSettingsPage,
  }))
);

// Company Portal
const CompanyDashboardPage = lazy(() =>
  import('./pages/company/CompanyDashboardPage').then((m) => ({
    default: m.CompanyDashboardPage,
  }))
);
const CompanyMarketplacePage = lazy(() =>
  import('./pages/company/CompanyMarketplacePage').then((m) => ({
    default: m.CompanyMarketplacePage,
  }))
);
const CompanyInventionDetailPage = lazy(() =>
  import('./pages/company/CompanyInventionDetailPage').then((m) => ({
    default: m.CompanyInventionDetailPage,
  }))
);
const CompanyFilesPage = lazy(() =>
  import('./pages/company/CompanyFilesPage').then((m) => ({ default: m.CompanyFilesPage }))
);
const CompanySubscriptionPage = lazy(() =>
  import('./pages/company/CompanySubscriptionPage').then((m) => ({
    default: m.CompanySubscriptionPage,
  }))
);
const CompanyRequestsPage = lazy(() =>
  import('./pages/company/CompanyWorkflowPages').then((m) => ({
    default: m.CompanyRequestsPage,
  }))
);
const CompanyConnectionsPage = lazy(() =>
  import('./pages/company/CompanyWorkflowPages').then((m) => ({
    default: m.CompanyConnectionsPage,
  }))
);
const CompanyAgreementsPage = lazy(() =>
  import('./pages/company/CompanyWorkflowPages').then((m) => ({
    default: m.CompanyAgreementsPage,
  }))
);
const CompanyProfilePage = lazy(() =>
  import('./pages/company/CompanyWorkflowPages').then((m) => ({
    default: m.CompanyProfilePage,
  }))
);

// Admin Portal
const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
const AdminCliniciansPage = lazy(() =>
  import('./pages/admin/AdminVerificationInventionsPages').then((m) => ({
    default: m.AdminCliniciansPage,
  }))
);
const AdminVerificationPage = lazy(() =>
  import('./pages/admin/AdminVerificationInventionsPages').then((m) => ({
    default: m.AdminVerificationPage,
  }))
);
const AdminInventionsPage = lazy(() =>
  import('./pages/admin/AdminVerificationInventionsPages').then((m) => ({
    default: m.AdminInventionsPage,
  }))
);
const AdminCompaniesPage = lazy(() =>
  import('./pages/admin/AdminOversightPages').then((m) => ({ default: m.AdminCompaniesPage }))
);
const AdminRequestsPage = lazy(() =>
  import('./pages/admin/AdminOversightPages').then((m) => ({ default: m.AdminRequestsPage }))
);
const AdminAgreementsPage = lazy(() =>
  import('./pages/admin/AdminOversightPages').then((m) => ({ default: m.AdminAgreementsPage }))
);
const AdminSubscriptionsPage = lazy(() =>
  import('./pages/admin/AdminOversightPages').then((m) => ({
    default: m.AdminSubscriptionsPage,
  }))
);
const AdminActivityPage = lazy(() =>
  import('./pages/admin/AdminOversightPages').then((m) => ({ default: m.AdminActivityPage }))
);
const AdminLegalPage = lazy(() =>
  import('./pages/admin/AdminOversightPages').then((m) => ({ default: m.AdminLegalPage }))
);
const AdminSettingsPage = lazy(() =>
  import('./pages/admin/AdminOversightPages').then((m) => ({ default: m.AdminSettingsPage }))
);

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
};

const RouteFallback: React.FC = () => (
  <div className="min-h-screen bg-[#F4F2ED] flex items-center justify-center">
    <div className="text-center">
      <p className="font-serif text-[20px] tracking-[0.22em] text-[#27333A]">INVENDUE</p>
      <div className="mt-3 mx-auto w-24 h-[1px] bg-[#617B86]/50" />
    </div>
  </div>
);

export function App() {
  const [, setLoaderDone] = useState(false);
  const handleLoaderComplete = useCallback(() => setLoaderDone(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <MarketplaceProvider>
        <BrowserRouter>
          <ScrollToTop />
          <BrandedLoader onComplete={handleLoaderComplete} />
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              {/* Public Website */}
              <Route path="/" element={<HomePage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/glossary" element={<GlossaryPage />} />
              <Route path="/privacy" element={<LegalPage variant="privacy" />} />
              <Route path="/terms" element={<LegalPage variant="terms" />} />
              <Route path="/login" element={<LoginPage />} />

              {/* Registration */}
              <Route path="/register/clinician" element={<ClinicianRegisterPage />} />
              <Route path="/register/company" element={<CompanyRegisterPage />} />

              {/* Clinician Experience */}
              <Route path="/clinician" element={<Navigate to="/clinician/dashboard" replace />} />
              <Route path="/clinician/dashboard" element={<ClinicianDashboardPage />} />
              <Route path="/clinician/inventions" element={<ClinicianInventionsPage />} />
              <Route path="/clinician/inventions/new" element={<ClinicianNewInventionPage />} />
              <Route path="/clinician/inventions/:id" element={<ClinicianInventionDetailPage />} />
              <Route path="/clinician/requests" element={<ClinicianRequestsPage />} />
              <Route path="/clinician/vault" element={<ClinicianVaultPage />} />
              <Route path="/clinician/agreements" element={<ClinicianAgreementsPage />} />
              <Route path="/clinician/activity" element={<ClinicianActivityPage />} />
              <Route path="/clinician/profile" element={<ClinicianProfilePage />} />
              <Route path="/clinician/settings" element={<ClinicianSettingsPage />} />

              {/* Company Experience */}
              <Route path="/company" element={<Navigate to="/company/dashboard" replace />} />
              <Route path="/company/dashboard" element={<CompanyDashboardPage />} />
              <Route path="/company/marketplace" element={<CompanyMarketplacePage />} />
              <Route path="/company/saved" element={<CompanyMarketplacePage savedOnly />} />
              <Route path="/company/marketplace/:id" element={<CompanyInventionDetailPage />} />
              <Route path="/company/requests" element={<CompanyRequestsPage />} />
              <Route path="/company/connections" element={<CompanyConnectionsPage />} />
              <Route path="/company/agreements" element={<CompanyAgreementsPage />} />
              <Route path="/company/files" element={<CompanyFilesPage />} />
              <Route path="/company/subscription" element={<CompanySubscriptionPage />} />
              <Route path="/company/profile" element={<CompanyProfilePage />} />

              {/* Admin Experience */}
              <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
              <Route path="/admin/clinicians" element={<AdminCliniciansPage />} />
              <Route path="/admin/verification" element={<AdminVerificationPage />} />
              <Route path="/admin/companies" element={<AdminCompaniesPage />} />
              <Route path="/admin/inventions" element={<AdminInventionsPage />} />
              <Route path="/admin/requests" element={<AdminRequestsPage />} />
              <Route path="/admin/agreements" element={<AdminAgreementsPage />} />
              <Route path="/admin/subscriptions" element={<AdminSubscriptionsPage />} />
              <Route path="/admin/activity" element={<AdminActivityPage />} />
              <Route path="/admin/legal" element={<AdminLegalPage />} />
              <Route path="/admin/settings" element={<AdminSettingsPage />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>

          <DemoControlBar />
          <ToastContainer />
        </BrowserRouter>
      </MarketplaceProvider>
    </MotionConfig>
  );
}

export default App;
