export function Loader({ fullScreen = false, size = 'md', label = 'Loading...' }) {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-6 w-6 border-2',
    lg: 'h-10 w-10 border-[3px]',
  };

  const spinner = (
    <span
      role="status"
      aria-label={label}
      className={`inline-block animate-spin rounded-full border-border border-t-link ${sizeClasses[size] || sizeClasses.md}`}
    />
  );

  if (fullScreen) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center gap-4 bg-background p-6">
        {spinner}
        <p className="text-sm text-muted">{label}</p>
      </div>
    );
  }

  return spinner;
}
