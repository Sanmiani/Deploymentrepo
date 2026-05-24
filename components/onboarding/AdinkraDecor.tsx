interface AdinkraDecorProps {
  className?: string;
  size?: number;
}

export function AdinkraDecor({ className = "", size = 80 }: AdinkraDecorProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
    >
      {/* Outer ring */}
      <circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      {/* Inner ring */}
      <circle cx="40" cy="40" r="24" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      {/* Outer diamond */}
      <path d="M40 4L76 40L40 76L4 40Z" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      {/* Inner diamond */}
      <path
        d="M40 22L58 40L40 58L22 40Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.08"
        opacity="0.8"
      />
      {/* Center dot */}
      <circle cx="40" cy="40" r="4" fill="currentColor" opacity="0.6" />
      {/* Cardinal small dots */}
      <circle cx="40" cy="6"  r="2.5" fill="currentColor" opacity="0.45" />
      <circle cx="74" cy="40" r="2.5" fill="currentColor" opacity="0.45" />
      <circle cx="40" cy="74" r="2.5" fill="currentColor" opacity="0.45" />
      <circle cx="6"  cy="40" r="2.5" fill="currentColor" opacity="0.45" />
      {/* Dashed cross */}
      <line x1="40" y1="6"  x2="40" y2="74" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 5" opacity="0.25" />
      <line x1="6"  y1="40" x2="74" y2="40" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 5" opacity="0.25" />
    </svg>
  );
}
