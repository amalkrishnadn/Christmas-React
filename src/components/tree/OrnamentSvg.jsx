export function OrnamentSvg({ item, size = 28 }) {
  if (!item) return null

  return (
    <svg
      width={size}
      height={size}
      viewBox="-20 -20 40 40"
      className="overflow-visible select-none"
      aria-hidden="true"
    >
      {item.kind === 'bauble' && (
        <g>
          <rect x="-3" y="-15" width="6" height="4" rx="1" fill="#94a3b8" />
          <circle cx="0" cy="-16" r="2.2" fill="none" stroke="#cbd5e1" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="12" fill={item.color} />
          <circle cx="-4" cy="-4" r="3.6" fill={item.accent} opacity="0.72" />
        </g>
      )}

      {item.kind === 'candy' && (
        <g>
          <path
            d="M-4,12 L-4,-5 A6,6 0 0,1 8,-5"
            fill="none"
            stroke="#ffffff"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M-4,12 L-4,-5 A6,6 0 0,1 8,-5"
            fill="none"
            stroke="#ef4444"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="4 4"
          />
        </g>
      )}

      {item.kind === 'bell' && (
        <g>
          <path
            d="M-10,7 Q-8,-10 0,-11 Q8,-10 10,7 Z"
            fill={item.color}
          />
          <rect x="-11" y="6" width="22" height="3" rx="1.5" fill={item.accent} />
          <circle cx="0" cy="11" r="3.2" fill="#f59e0b" />
        </g>
      )}

      {item.kind === 'snowflake' && (
        <g stroke={item.accent} strokeWidth="2.4" strokeLinecap="round">
          <line x1="0" y1="-12" x2="0" y2="12" />
          <line x1="-10.4" y1="-6" x2="10.4" y2="6" />
          <line x1="-10.4" y1="6" x2="10.4" y2="-6" />
          <circle cx="0" cy="0" r="3.2" fill={item.color} stroke="none" />
        </g>
      )}

      {item.kind === 'light' && (
        <g>
          <circle cx="0" cy="0" r="14" fill="rgba(253, 224, 71, 0.35)" />
          <rect x="-3" y="-11" width="6" height="4" rx="1" fill="#475569" />
          <ellipse cx="0" cy="0" rx="5.8" ry="8.5" fill="#fef08a" />
        </g>
      )}

      {item.kind === 'star' && (
        <g>
          <circle cx="0" cy="0" r="18" fill="rgba(251, 191, 36, 0.25)" />
          <polygon
            points="0,-17 4.8,-6 16.5,-5.4 7.5,2.4 10.2,14 0,7.8 -10.2,14 -7.5,2.4 -16.5,-5.4 -4.8,-6"
            fill={item.color}
          />
        </g>
      )}
    </svg>
  )
}
