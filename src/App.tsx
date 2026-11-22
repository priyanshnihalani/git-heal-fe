import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import GitHubLoginPage from './components/GitHubLoginPage';
import AuthCallbackPage from './components/auth/AuthCallbackPage';
import OnboardingPage from './components/onboarding/OnboardingPage';
import DashboardPage from './components/dashboard/DashboardPage';
import HealedPrsPage from './components/prs/HealedPrsPage';
import RepositoriesPage from './components/repos/RepositoriesPage';
import RepoSettingsPage from './components/repos/RepoSettingsPage';
import RunDetailPage from './components/runs/RunDetailPage';
import SettingsPage from './components/settings/SettingsPage';
import UsagePage from './components/usage/UsagePage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Login Route */}
          <Route path="/login" element={<GitHubLoginPage />} />
          <Route path="/auth/callback" element={<AuthCallbackPage />} />

          {/* Onboarding Route (Protected, with custom focused layout) */}
          <Route
            path="/onboarding"
            element={
              <ProtectedRoute withAppShell={false}>
                <OnboardingPage />
              </ProtectedRoute>
            }
          />

          {/* Authenticated Dashboard Route */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute withAppShell={true}>
                <DashboardPage />
              </ProtectedRoute>
            }
          />

          {/* Authenticated Healed PRs Route */}
          <Route
            path="/prs"
            element={
              <ProtectedRoute withAppShell={true}>
                <HealedPrsPage />
              </ProtectedRoute>
            }
          />

          {/* Authenticated Repositories Route */}
          <Route
            path="/repos"
            element={
              <ProtectedRoute withAppShell={true}>
                <RepositoriesPage />
              </ProtectedRoute>
            }
          />

          {/* Authenticated Individual Repository Settings Routes (Supports ID, FullName acme/repo, and aliases) */}
          <Route
            path="/repos/:id/settings"
            element={
              <ProtectedRoute withAppShell={true}>
                <RepoSettingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/repos/:owner/:repo/settings"
            element={
              <ProtectedRoute withAppShell={true}>
                <RepoSettingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/repos/:id"
            element={
              <ProtectedRoute withAppShell={true}>
                <RepoSettingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/repos/:owner/:repo"
            element={
              <ProtectedRoute withAppShell={true}>
                <RepoSettingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/repo-settings/:id"
            element={
              <ProtectedRoute withAppShell={true}>
                <RepoSettingsPage />
              </ProtectedRoute>
            }
          />

          {/* Authenticated Usage Route */}
          <Route
            path="/usage"
            element={
              <ProtectedRoute withAppShell={true}>
                <UsagePage />
              </ProtectedRoute>
            }
          />

          {/* Authenticated Run Detail Route */}
          <Route
            path="/runs/:id"
            element={
              <ProtectedRoute withAppShell={true}>
                <RunDetailPage />
              </ProtectedRoute>
            }
          />

          {/* Authenticated Settings Route */}
          <Route
            path="/settings"
            element={
              <ProtectedRoute withAppShell={true}>
                <SettingsPage />
              </ProtectedRoute>
            }
          />

          {/* Default Redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
