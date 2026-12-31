import { Navigate, Outlet } from 'react-router-dom';
import { Loader } from '../../../shared/components/Loader';
import { useAuth } from '../hooks/useAuth';

export function GuestRoute() {
  const { isAuthenticated, isInitializing } = useAuth();

  if (isInitializing) {
    return <Loader fullScreen size="lg" label="Checking session..." />;
  }

  if (isAuthenticated) {
    return <Navigate to="/profile" replace />;
  }

  return <Outlet />;
}
