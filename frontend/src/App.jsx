import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CrmProvider } from './context/CrmContext';

// Route Guards
import { ProtectedRoute, PublicRoute } from './components/common/RouteGuards';

// Layout
import AppLayout from './components/layout/AppLayout';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';

// Main Application Pages
import DashboardPage from './pages/dashboard/DashboardPage';
import PropertiesPage from './pages/properties/PropertiesPage';
import PropertyDetailsPage from './pages/properties/PropertyDetailsPage';
import LeadsPage from './pages/leads/LeadsPage';
import LeadDetailsPage from './pages/leads/LeadDetailsPage';
import FollowupsPage from './pages/followups/FollowupsPage';
import SiteVisitsPage from './pages/siteVisits/SiteVisitsPage';
import NotificationsPage from './pages/notifications/NotificationsPage';
import SettingsPage from './pages/settings/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';
import LandingPage from './pages/public/LandingPage';

// Global Styles
import './styles/global.css';
import './styles/layout.css';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CrmProvider>
          <Routes>
            {/* Public Auth Routes (Redirects to dashboard if already authenticated) */}
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <LoginPage />
                </PublicRoute>
              }
            />
            <Route
              path="/register"
              element={
                <PublicRoute>
                  <RegisterPage />
                </PublicRoute>
              }
            />
            <Route
              path="/forgot-password"
              element={
                <PublicRoute>
                  <ForgotPasswordPage />
                </PublicRoute>
              }
            />

            {/* Authenticated CRM Application Shell (Guarded by ProtectedRoute) */}
            <Route path="/" element={<PublicRoute><LandingPage /></PublicRoute>} />
            <Route
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >

              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/properties" element={<PropertiesPage />} />
              <Route path="/properties/:id" element={<PropertyDetailsPage />} />
              <Route path="/leads" element={<LeadsPage />} />
              <Route path="/leads/:id" element={<LeadDetailsPage />} />
              <Route path="/follow-ups" element={<FollowupsPage />} />
              <Route path="/site-visits" element={<SiteVisitsPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </CrmProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
