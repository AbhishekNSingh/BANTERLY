import { createContext, useCallback, useMemo, useState } from 'react';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);

  const clearUser = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isInitializing,
      setUser,
      clearUser,
      setIsInitializing,
    }),
    [user, isInitializing, clearUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
