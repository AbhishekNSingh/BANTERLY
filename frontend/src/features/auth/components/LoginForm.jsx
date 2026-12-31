import { Link } from 'react-router-dom';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import { useLoginForm } from '../hooks/useLoginForm';
import { AuthLayout } from './AuthLayout';

export function LoginForm() {
  const { values, fieldErrors, serverError, isLoading, handleChange, handleSubmit } =
    useLoginForm();

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue to Banterly.">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
        {serverError && (
          <div
            role="alert"
            className="rounded-lg border border-error/40 bg-error/10 px-4 py-3 text-sm text-error"
          >
            {serverError}
          </div>
        )}

        <div className="flex flex-col gap-4">
          <Input
            id="login-email"
            name="email"
            type="email"
            label="Email"
            placeholder="you@example.com"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            error={fieldErrors.email}
            disabled={isLoading}
          />

          <Input
            id="login-password"
            name="password"
            type="password"
            label="Password"
            placeholder="Enter your password"
            autoComplete="current-password"
            value={values.password}
            onChange={handleChange}
            error={fieldErrors.password}
            disabled={isLoading}
          />
        </div>

        <Button type="submit" fullWidth isLoading={isLoading}>
          {isLoading ? 'Signing in...' : 'Sign in'}
        </Button>

        <p className="text-center text-sm text-muted">
          New to Banterly?{' '}
          <Link to="/register" className="font-medium text-link hover:underline">
            Create an account
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
