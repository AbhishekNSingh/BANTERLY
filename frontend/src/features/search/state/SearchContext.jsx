import { createContext, useCallback, useMemo, useState } from 'react';

export const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const clearSearch = useCallback(() => {
    setResults([]);
    setIsLoading(false);
    setError('');
    setHasSearched(false);
  }, []);

  const value = useMemo(
    () => ({
      query,
      results,
      isLoading,
      error,
      hasSearched,
      setQuery,
      setResults,
      setIsLoading,
      setError,
      setHasSearched,
      clearSearch,
    }),
    [query, results, isLoading, error, hasSearched, clearSearch]
  );

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}
