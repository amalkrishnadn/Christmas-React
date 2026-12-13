export function PageLoader() {
  return (
    <div
      className="flex min-h-[82vh] items-center justify-center px-4"
      role="status"
      aria-live="polite"
    >
      <div className="glass-card flex flex-col items-center gap-4 rounded-2xl px-8 py-6 text-center">
        <div className="relative h-12 w-12" aria-hidden="true">
          <svg
            viewBox="0 0 48 48"
            className="h-12 w-12 animate-spin text-icy-cyan"
            style={{ animationDuration: '4s' }}
          >
            <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <line x1="24" y1="4" x2="24" y2="44" />
              <line x1="6.7" y1="14" x2="41.3" y2="34" />
              <line x1="41.3" y1="14" x2="6.7" y2="34" />
            </g>
            <circle cx="24" cy="24" r="4" fill="#fbbf24" />
          </svg>
        </div>
        <p className="font-display text-2xl tracking-wide text-amber-200">
          Sprinkling winter magic...
        </p>
      </div>
    </div>
  )
}
