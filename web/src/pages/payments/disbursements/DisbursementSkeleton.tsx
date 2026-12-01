export function DisbursementSkeletonBlock({ className = '' }: { className?: string }) {
  return <div className={`relative overflow-hidden rounded-md bg-[#bce5f7] ${className}`} aria-hidden="true">
    <div className="absolute inset-0 -translate-x-full animate-shimmer" style={{
      background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.75) 45%, rgba(255, 255, 255, 0.95) 50%, rgba(255, 255, 255, 0.75) 55%, transparent 100%)',
    }} />
  </div>
}

export function NetworkFieldPlaceholder({ label, error, compact = false, message }: {
  label: string; error: boolean; compact?: boolean; message?: string
}) {
  return <div className="dis-field">
    <label>{label}</label>
    {error
      ? <span className={`dis-network-unavailable ${compact ? 'dis-network-unavailable-compact' : ''}`}>Unavailable</span>
      : <div className={`dis-network-placeholder ${compact ? 'dis-network-placeholder-compact' : ''}`} role="status" aria-label={`Loading ${label}`}>
        {message ?? `Please wait while we fetch ${label.toLowerCase()}...`}
      </div>}
  </div>
}
