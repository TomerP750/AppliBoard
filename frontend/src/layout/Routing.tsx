import { Navigate, Routes, Route } from "react-router-dom";
import { Home } from "../features/home/pages/Home";
import { DashboardLayout } from "../features/dashboard/layout/DashboardLayout";
import { LoginPage } from "../features/authentication/pages/LoginPage";
import { SignupPage } from "../features/authentication/pages/SignupPage";
import { AuthPanel } from "../features/authentication/pages/AuthPanel";
import { lazy, Suspense } from "react";
import { NotFoundPage } from "../shared/pages/NotFoundPage";
import { ProtectedRoute } from "../features/authentication/components/ProtectedRoute";
import { AiSummaryPage } from "../features/dashboard/ai_summary/current/pages/AiSummaryPage";
import { AiSummaryHistoryPage } from "../features/dashboard/ai_summary/history/pages/AiSummaryHistoryPage";

const AnalyticsPage = lazy(() => import("../features/dashboard/analytics/pages/AnalyticsPage"));
const SettingsPage = lazy(() => import("../features/dashboard/settings/pages/SettingsPage"));
const ApplicationsPage = lazy(() => import("../features/dashboard/applications/pages/ApplicationsPage"));
const DashboardIndex = lazy(() => import("../features/dashboard/index/pages/DashboardIndex"));
const CvHelperPage = lazy(() => import("../features/cv_helper/pages/CvHelperPage"));
const CreateCvPage = lazy(() => import("../features/cv_helper/pages/CreateCvPage"));
const AdjustCvPage = lazy(() => import("../features/cv_helper/pages/AdjustCvPage"));
const NotificationsPage = lazy(() => import("../features/dashboard/notifications/pages/NotificationsPage"));

export function Routing() {
    return (
        <Routes>

            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<AuthPanel />}>
                <Route path="login" element={<LoginPage />} />
                <Route path="signup" element={<SignupPage />} />
            </Route>

            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<DashboardLayout />}>
                    <Route index element={<SuspenseWrapper><DashboardIndex /></SuspenseWrapper>} />
                    <Route path="analytics" element={<SuspenseWrapper><AnalyticsPage /></SuspenseWrapper>} />
                    <Route path="cv-helper">
                        <Route index element={<SuspenseWrapper><CvHelperPage /></SuspenseWrapper>} />
                        <Route path="create" element={<SuspenseWrapper><CreateCvPage /></SuspenseWrapper>} />
                        <Route path="adjust" element={<SuspenseWrapper><AdjustCvPage /></SuspenseWrapper>} />
                    </Route>
                    <Route path="ai-summary" element={<SuspenseWrapper><AiSummaryPage /></SuspenseWrapper>} />
                    <Route path="ai-summary/history" element={<SuspenseWrapper><AiSummaryHistoryPage /></SuspenseWrapper>} />
                    <Route path="applications" element={<SuspenseWrapper><ApplicationsPage /></SuspenseWrapper>} />
                    <Route path="notifications" element={<SuspenseWrapper><NotificationsPage /></SuspenseWrapper>} />
                    <Route path="settings" element={<SuspenseWrapper><SettingsPage /></SuspenseWrapper>} />
                    {/* Settings used to be split into tabs, so old links to a tab still open the page. */}
                    <Route path="settings/*" element={<Navigate to="/dashboard/settings" replace />} />
                </Route>
            </Route>

            <Route path="*" element={<NotFoundPage />} />

        </Routes>
    )
}

const SuspenseWrapper = ({ children }: { children: React.ReactNode }) => {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            {children}
        </Suspense>
    )
}
