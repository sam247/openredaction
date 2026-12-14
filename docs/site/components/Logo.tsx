// Brand lockup: three-bar mark (green middle bar = the redacted line) + wordmark.
// Mirrors components/Logo.tsx on openredaction.com so docs and site match.
export default function Logo() {
  return (
    <span className="or-logo">
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="4" width="14" height="3" fill="#ededef" />
        <rect x="2" y="10.5" width="20" height="3" fill="#4ade80" />
        <rect x="2" y="17" width="10" height="3" fill="#ededef" />
      </svg>
      <span>
        <span className="or-logo-muted">open</span>redaction
      </span>
    </span>
  );
}
