interface LogoProps {
  /** Hide the wordmark and render the bar mark only. */
  markOnly?: boolean;
  className?: string;
}

/** Three redaction bars; the middle one is the redacted line. Scales with font-size. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={`h-[1.4em] w-[1.4em] shrink-0 ${className}`}
    >
      <rect x="6" y="8" width="14" height="4" rx="1" fill="currentColor" />
      <rect x="6" y="14" width="20" height="4" rx="1" className="fill-signal" />
      <rect x="6" y="20" width="10" height="4" rx="1" fill="currentColor" />
    </svg>
  );
}

export default function Logo({ markOnly = false, className = "" }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-mono font-semibold tracking-tight text-fg ${className}`}
    >
      <LogoMark />
      {markOnly ? (
        <span className="sr-only">OpenRedaction</span>
      ) : (
        <span>
          <span className="text-muted">open</span>redaction
        </span>
      )}
    </span>
  );
}
