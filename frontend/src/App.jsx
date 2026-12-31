import { BrowserRouter, Navigate, Outlet, Route, Routes, useNavigate } from 'react-router-dom';
import { AuthProvider } from './features/auth/state/AuthContext';
import { useAuth, useAuthInit } from './features/auth/hooks/useAuth';
import { LoginForm } from './features/auth/components/LoginForm';
import { RegisterForm } from './features/auth/components/RegisterForm';
import { ProtectedRoute } from './features/auth/components/ProtectedRoute';
import { GuestRoute } from './features/auth/components/GuestRoute';
import { ProfileProvider } from './features/profile/state/ProfileContext';
import { ProfileCard } from './features/profile/components/ProfileCard';
import { SearchProvider } from './features/search/state/SearchContext';
import { SearchPage } from './features/search/components/SearchPage';
import { Navbar } from './shared/components/Navbar';
import { Loader } from './shared/components/Loader';

function AppShell() {
  const navigate = useNavigate();
  const { user, logout, isLoggingOut, logoutError } = useAuth();

  const handleLogout = async () => {
    const ok = await logout();
    if (ok) {
      navigate('/login', { replace: true });
    }
  };

  return (
    <ProfileProvider key={`profile-${user?._id ?? 'anon'}`}>
      <SearchProvider key={`search-${user?._id ?? 'anon'}`}>
        <div className="flex min-h-screen w-full flex-col bg-background">
          <Navbar
            onLogout={handleLogout}
            isLoggingOut={isLoggingOut}
            logoutError={logoutError}
          />
          <main className="mx-auto w-full max-w-[640px] flex-1 px-4 py-8 sm:px-6 sm:py-12">
            <Outlet />
          </main>
        </div>
      </SearchProvider>
    </ProfileProvider>
  );
}

function AppRoutes() {
  useAuthInit();
  const { isInitializing } = useAuth();

  if (isInitializing) {
    return <Loader fullScreen size="lg" label="Loading Banterly..." />;
  }

  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          <Route path="/profile" element={<ProfileCard />} />
          <Route path="/search" element={<SearchPage />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/profile" replace />} />
      <Route path="*" element={<Navigate to="/profile" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
