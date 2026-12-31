import { NavLink } from 'react-router-dom';
import { Button } from './Button';

function navLinkClass({ isActive }) {
  return `inline-flex min-h-[44px] items-center px-2 text-sm font-medium transition-colors ${
    isActive ? 'text-link' : 'text-muted hover:text-text'
  }`;
}

export function Navbar({ onLogout, isLoggingOut, logoutError }) {
  return (
    <header className="w-full border-b border-border bg-surface">
      <div className="mx-auto flex w-full max-w-[640px] flex-col gap-2 px-4 py-2 sm:px-6">
        <div className="flex min-h-[48px] items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span className="text-base font-semibold tracking-tight text-text">Banterly</span>
            <nav aria-label="Primary" className="flex items-center gap-4">
              <NavLink to="/profile" className={navLinkClass}>
                Profile
              </NavLink>
              <NavLink to="/search" className={navLinkClass}>
                Search
              </NavLink>
            </nav>
          </div>

          <Button
            type="button"
            variant="ghost"
            onClick={onLogout}
            isLoading={isLoggingOut}
          >
            {isLoggingOut ? 'Logging out...' : 'Logout'}
          </Button>
        </div>

        {logoutError && (
          <p role="alert" className="pb-2 text-xs text-error">
            {logoutError}
          </p>
        )}
      </div>
    </header>
  );
}
