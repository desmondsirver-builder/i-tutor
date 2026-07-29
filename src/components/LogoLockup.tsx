interface LogoLockupProps {
  variant?: 'teal' | 'white';
  showWordmark?: boolean;
  className?: string;
}

export function LogoLockup({ variant = 'teal', showWordmark = true, className = '' }: LogoLockupProps) {
  const markColor = variant === 'white' ? '#FFFFFF' : '#009CA1';
  const wordColor = variant === 'white' ? 'text-offwhite' : 'text-ink';

  return (
    <span className={`group inline-flex items-center gap-2.5 ${className}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shrink-0">
        <circle cx="16" cy="16" r="14" stroke={markColor} strokeWidth="2.4" />
        <path
          d="M10 19 L16 12 L22 19"
          stroke={markColor}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5"
        />
      </svg>
      {showWordmark ? (
        <span className={`font-display font-bold tracking-wide text-lg ${wordColor}`}>I-TUTOR</span>
      ) : null}
    </span>
  );
}
