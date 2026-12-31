import { Link } from 'react-router-dom';
import { Button } from '../../../shared/components/Button';
import { Input } from '../../../shared/components/Input';
import { useRegisterForm } from '../hooks/useRegisterForm';
import { AuthLayout } from './AuthLayout';

export function RegisterForm() {
  const { values, fieldErrors, serverError, isLoading, handleChange, handleSubmit } =
    useRegisterForm();

  return (
    <AuthLayout title="Create your account" subtitle="Join Banterly in a few seconds.">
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
            id="register-name"
            name="name"
            type="text"
            label="Name"
            placeholder="Your name"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            error={fieldErrors.name}
            disabled={isLoading}
          />

          <Input
            id="register-email"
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
            id="register-password"
            name="password"
            type="password"
            label="Password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            value={values.password}
            onChange={handleChange}
            error={fieldErrors.password}
            helperText={!fieldErrors.password ? 'Minimum 8 characters.' : undefined}
            disabled={isLoading}
          />
        </div>

        <Button type="submit" fullWidth isLoading={isLoading}>
          {isLoading ? 'Creating account...' : 'Create account'}
        </Button>

        <p className="text-center text-sm text-muted">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-link hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
