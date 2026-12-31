import { useCallback, useContext, useEffect, useState } from 'react';
import { AuthContext } from '../state/AuthContext';
import { authService } from '../services/authService';
import { getErrorMessage } from '../../../shared/lib/api';

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  const { user, isAuthenticated, isInitializing, setUser, clearUser, setIsInitializing } = context;
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState('');

  const fetchCurrentUser = useCallback(async () => {
    const data = await authService.getMe();
    if (data?.success && data?.user) {
      setUser(data.user);
      return data.user;
    }
    clearUser();
    return null;
  }, [setUser, clearUser]);

  const login = useCallback(
    async ({ email, password }) => {
      await authService.login({ email, password });
      return fetchCurrentUser();
    },
    [fetchCurrentUser]
  );

  const register = useCallback(
    async ({ name, email, password }) => {
      await authService.register({ name, email, password });
      return fetchCurrentUser();
    },
    [fetchCurrentUser]
  );

  const logout = useCallback(async () => {
    setIsLoggingOut(true);
    setLogoutError('');
    try {
      await authService.logout();
      clearUser();
      return true;
    } catch (err) {
      const message = getErrorMessage(err, 'Failed to log out. Please try again.');
      setLogoutError(message);
      return false;
    } finally {
      setIsLoggingOut(false);
    }
  }, [clearUser]);

  return {
    user,
    isAuthenticated,
    isInitializing,
    isLoggingOut,
    logoutError,
    setUser,
    clearUser,
    setIsInitializing,
    fetchCurrentUser,
    login,
    register,
    logout,
  };
}

/**
 * Runs once on app mount to check the existing HTTP-only session cookie
 * via GET /auth/me without showing an error when logged out (401).
 */
export function useAuthInit() {
  const { setUser, clearUser, setIsInitializing } = useAuth();

  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        const data = await authService.getMe();
        if (!active) return;
        if (data?.success && data?.user) {
          setUser(data.user);
        } else {
          clearUser();
        }
      } catch {
        if (active) {
          clearUser();
        }
      } finally {
        if (active) {
          setIsInitializing(false);
        }
      }
    }

    checkSession();

    return () => {
      active = false;
    };
  }, [setUser, clearUser, setIsInitializing]);
}
