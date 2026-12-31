import { createContext, useCallback, useMemo, useState } from 'react';

export const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const resetFeedback = useCallback(() => {
    setError('');
    setSuccessMessage('');
  }, []);

  const value = useMemo(
    () => ({
      isSaving,
      error,
      successMessage,
      setIsSaving,
      setError,
      setSuccessMessage,
      resetFeedback,
    }),
    [isSaving, error, successMessage, resetFeedback]
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}
