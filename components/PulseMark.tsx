// A heartbeat built from blocks, the same idea as the 3D scene.
export function PulseMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 32" className={className} aria-hidden="true">
      <g fill="currentColor">
        <rect x="0" y="16" width="6" height="6" rx="1.2" />
        <rect x="7" y="11" width="6" height="11" rx="1.2" />
        <rect x="21" y="16" width="6" height="13" rx="1.2" />
        <rect x="28" y="16" width="6" height="6" rx="1.2" />
      </g>
      <rect x="14" y="1" width="6" height="21" rx="1.2" fill="var(--color-pulse)" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <PulseMark className="h-7 w-auto shrink-0" />
      innopulsez
    </span>
  );
}
