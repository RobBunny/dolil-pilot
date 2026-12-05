import { useEffect } from "react";
import { HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { DemoProvider } from "./context/DemoContext";
import { LanguageProvider } from "./i18n/LanguageContext";
import { AnalysisPage } from "./pages/AnalysisPage";
import { CompanyPage } from "./pages/CompanyPage";
import { DashboardPage } from "./pages/DashboardPage";
import { FormPage } from "./pages/FormPage";
import { LandingPage } from "./pages/LandingPage";
import { PricingPage } from "./pages/PricingPage";
import { ReportPage } from "./pages/ReportPage";
import { VaultPage } from "./pages/VaultPage";
import { HistoryPage } from "./pages/HistoryPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <LanguageProvider>
      <DemoProvider>
        <HashRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route element={<AppShell />}>
              <Route path="/app" element={<DashboardPage />} />
              <Route path="/app/company" element={<CompanyPage />} />
              <Route path="/app/vault" element={<VaultPage />} />
              <Route path="/app/analysis" element={<AnalysisPage />} />
              <Route path="/app/report" element={<ReportPage />} />
              <Route path="/app/form" element={<FormPage />} />
              <Route path="/app/pricing" element={<PricingPage />} />
              <Route path="/app/history" element={<HistoryPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </HashRouter>
      </DemoProvider>
    </LanguageProvider>
  );
}
