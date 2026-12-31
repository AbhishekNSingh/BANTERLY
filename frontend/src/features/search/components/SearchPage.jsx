import { Avatar } from '../../../shared/components/Avatar';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import { Loader } from '../../../shared/components/Loader';
import { useUserSearch } from '../hooks/useUserSearch';

export function SearchPage() {
  const { query, trimmedQuery, results, isLoading, error, hasSearched, handleQueryChange, clearQuery } =
    useUserSearch();

  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-text">Search</h1>
        <p className="text-sm text-muted">Find people on Banterly by name or email.</p>
      </div>

      <form
        onSubmit={(event) => event.preventDefault()}
        className="flex flex-col gap-2 sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <Input
            id="user-search-input"
            name="search"
            type="search"
            label="Find users"
            placeholder="Search by name or email..."
            autoComplete="off"
            value={query}
            onChange={handleQueryChange}
          />
        </div>
        {query && (
          <Button type="button" variant="ghost" onClick={clearQuery} className="sm:w-auto">
            Clear
          </Button>
        )}
      </form>

      <div className="min-h-[160px] rounded-2xl border border-border bg-surface p-6 sm:p-8">
        {!trimmedQuery ? (
          <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
            <p className="text-sm font-medium text-text">Search for someone</p>
            <p className="text-sm text-muted">
              Start typing a name or email to look up accounts.
            </p>
          </div>
        ) : isLoading ? (
          <div className="flex flex-col items-center justify-center gap-4 py-8 text-center">
            <Loader size="md" label="Searching users..." />
            <p className="text-sm text-muted">Searching users...</p>
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-lg border border-error/40 bg-error/10 px-4 py-3 text-sm text-error"
          >
            {error}
          </div>
        ) : hasSearched && results.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
            <p className="text-sm font-medium text-text">No users found</p>
            <p className="text-sm text-muted">
              No results match &ldquo;{trimmedQuery}&rdquo;. Try another name or email.
            </p>
          </div>
        ) : (
          <ul className="flex flex-col divide-y divide-border">
            {results.map((person) => (
              <li key={person._id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                <Avatar src={person.avatarUrl} name={person.name} email={person.email} size="md" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-text">{person.name}</p>
                  <p className="truncate text-sm text-muted">{person.email}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
