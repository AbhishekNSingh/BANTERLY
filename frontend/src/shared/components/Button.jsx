import { Loader } from './Loader';

const VARIANT_CLASSES = {
  primary: 'bg-primary text-white hover:bg-primary-hover focus-visible:outline-link',
  ghost:
    'border border-border bg-transparent text-text hover:bg-surface focus-visible:outline-link',
};

export function Button({
  children,
  type = 'button',
  variant = 'primary',
  isLoading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  ...props
}) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading}
      className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {isLoading && <Loader size="sm" label="Submitting..." />}
      <span>{children}</span>
    </button>
  );
}
