export function Input({
  id,
  label,
  type = 'text',
  error,
  helperText,
  multiline = false,
  rows = 4,
  className = '',
  ...props
}) {
  const inputId = id || props.name;
  const baseClasses =
    'w-full rounded-lg border bg-background px-4 py-2 text-sm text-text placeholder:text-muted transition-colors focus:outline-none focus:ring-2';
  const stateClasses = error
    ? 'border-error focus:border-error focus:ring-error/30'
    : 'border-border focus:border-link focus:ring-link/30';

  return (
    <div className="flex w-full flex-col gap-2">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-text">
          {label}
        </label>
      )}
      {multiline ? (
        <textarea
          id={inputId}
          rows={rows}
          aria-invalid={Boolean(error)}
          className={`${baseClasses} min-h-[96px] resize-y py-3 ${stateClasses} ${className}`}
          {...props}
        />
      ) : (
        <input
          id={inputId}
          type={type}
          aria-invalid={Boolean(error)}
          className={`${baseClasses} min-h-[44px] ${stateClasses} ${className}`}
          {...props}
        />
      )}
      {error ? (
        <p role="alert" className="text-xs text-error">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-xs text-muted">{helperText}</p>
      ) : null}
    </div>
  );
}
