import { useState } from 'react';

const SIZE_CLASSES = {
  sm: 'h-10 w-10 text-xs',
  md: 'h-12 w-12 text-sm',
  lg: 'h-16 w-16 text-lg',
};

function getInitials(name, email) {
  const source = (name || email || '?').trim();
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export function Avatar({ src, name, email, size = 'md', className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(src) && !imgFailed;
  const label = name || email || 'User avatar';

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-primary/20 font-semibold text-link select-none ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`}
      aria-label={label}
    >
      {showImage ? (
        <img
          src={src}
          alt={label}
          className="h-full w-full object-cover"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span>{getInitials(name, email)}</span>
      )}
    </div>
  );
}
