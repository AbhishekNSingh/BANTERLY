import { useContext, useEffect } from 'react';
import { SearchContext } from '../state/SearchContext';
import { searchService } from '../services/searchService';
import { getErrorMessage } from '../../../shared/lib/api';

const DEBOUNCE_MS = 400;

export function useUserSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useUserSearch must be used within a SearchProvider');
  }

  const {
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
  } = context;

  useEffect(() => {
    const trimmed = query.trim();

    if (!trimmed) {
      clearSearch();
      return;
    }

    const controller = new AbortController();
    setIsLoading(true);
    setError('');

    const timeoutId = window.setTimeout(async () => {
      try {
        const data = await searchService.searchUsers(trimmed, { signal: controller.signal });
        if (controller.signal.aborted) return;

        setResults(Array.isArray(data?.users) ? data.users : []);
        setHasSearched(true);
      } catch (err) {
        if (controller.signal.aborted) return;
        const message = getErrorMessage(err, 'Failed to search users. Please try again.');
        if (message) {
          setError(message);
          setResults([]);
          setHasSearched(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [query, clearSearch, setError, setHasSearched, setIsLoading, setResults]);

  const handleQueryChange = (event) => {
    setQuery(event.target.value);
  };

  return {
    query,
    trimmedQuery: query.trim(),
    results,
    isLoading,
    error,
    hasSearched,
    handleQueryChange,
    clearQuery: () => setQuery(''),
  };
}
