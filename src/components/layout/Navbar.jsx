import { useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { usePageVisibility } from '../../hooks/usePageVisibility'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSound } from '../../hooks/useSound'

const NAV_ITEMS = [
  { to: '/', label: 'Village', end: true },
  { to: '/tree', label: 'Tree' },
  { to: '/advent', label: 'Advent' },
  { to: '/game', label: 'Catch Gifts' },
  { to: '/gift', label: 'Secret Gift' },
  { to: '/card', label: 'Wish Card' },
]

const STRING_BULBS = [
  { x: 40, y: 12, color: '#e11d48', delay: '0s' },
  { x: 100, y: 16, color: '#fbbf24', delay: '0.35s' },
  { x: 160, y: 13, color: '#10b981', delay: '0.7s' },
  { x: 220, y: 10, color: '#38bdf8', delay: '1.05s' },
  { x: 280, y: 15, color: '#f472b6', delay: '0.2s' },
  { x: 340, y: 16, color: '#a855f7', delay: '0.55s' },
  { x: 400, y: 11, color: '#fbbf24', delay: '0.9s' },
  { x: 460, y: 12, color: '#e11d48', delay: '1.25s' },
  { x: 520, y: 16, color: '#38bdf8', delay: '0.15s' },
  { x: 580, y: 14, color: '#10b981', delay: '0.5s' },
  { x: 640, y: 10, color: '#f472b6', delay: '0.85s' },
  { x: 700, y: 15, color: '#fbbf24', delay: '1.2s' },
  { x: 760, y: 16, color: '#a855f7', delay: '0.3s' },
  { x: 820, y: 12, color: '#e11d48', delay: '0.65s' },
  { x: 880, y: 11, color: '#38bdf8', delay: '1.0s' },
  { x: 940, y: 16, color: '#10b981', delay: '1.35s' },
  { x: 1000, y: 15, color: '#fbbf24', delay: '0.45s' },
  { x: 1060, y: 11, color: '#f472b6', delay: '0.8s' },
  { x: 1120, y: 13, color: '#a855f7', delay: '1.15s' },
  { x: 1165, y: 16, color: '#e11d48', delay: '0.25s' },
]

function StringLights({ paused }) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 -bottom-5 h-6 overflow-hidden ${paused ? 'paused-animations' : ''}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 26"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path
          d="M0,4 Q120,20 240,6 T480,8 T720,6 T960,8 T1200,5"
          fill="none"
          stroke="rgba(148, 163, 184, 0.45)"
          strokeWidth="1.5"
        />
        {STRING_BULBS.map((bulb, idx) => (
          <g
            key={idx}
            transform={`translate(${bulb.x}, ${bulb.y})`}
          >
            <rect x="-2" y="-4" width="4" height="4" rx="1" fill="#475569" />
            <circle
              cx="0"
              cy="4"
              r="7"
              fill={bulb.color}
              opacity="0.24"
              className={paused ? '' : 'animate-bulb'}
              style={{ animationDelay: bulb.delay, transformOrigin: '0px 4px' }}
            />
            <ellipse
              cx="0"
              cy="4"
              rx="3.2"
              ry="4.4"
              fill={bulb.color}
              className={paused ? '' : 'animate-bulb'}
              style={{ animationDelay: bulb.delay, transformOrigin: '0px 4px' }}
            />
          </g>
        ))}
      </svg>
    </div>
  )
}

export function Navbar() {
  const [openPath, setOpenPath] = useState(null)
  const location = useLocation()
  const isVisible = usePageVisibility()
  const reducedMotion = useReducedMotion()
  const { muted, musicPlaying, toggleMute, toggleMusic, playClick } = useSound()

  const mobileOpen = openPath === location.pathname
  const lightsPaused = !isVisible || reducedMotion

  return (
    <header className="glass-nav sticky top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <NavLink
          to="/"
          onClick={() => playClick()}
          className="group flex items-center gap-2.5 rounded-xl px-1 py-0.5 focus-visible:outline-2"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-crimson/80 via-magic-purple/80 to-icy-cyan/80 p-1.5 shadow-lg shadow-magic-purple/25 transition-transform duration-200 group-hover:scale-105">
            <svg viewBox="0 0 32 32" className="h-full w-full text-amber-200" aria-hidden="true">
              <polygon
                points="16,2 19.6,10.8 29,11.6 21.8,17.8 24,27 16,22 8,27 10.2,17.8 3,11.6 12.4,10.8"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="font-display text-2xl font-bold tracking-wide text-gradient-festive sm:text-3xl">
            Winter Wonderland
          </span>
        </NavLink>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => playClick()}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white/14 text-amber-200 shadow-inner shadow-icy-cyan/20 ring-1 ring-icy-cyan/40'
                    : 'text-slate-200 hover:bg-white/8 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Audio controls + mobile trigger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={musicPlaying ? 'Pause Jingle Bells melody' : 'Play Jingle Bells melody'}
            aria-pressed={musicPlaying}
            title={musicPlaying ? 'Pause Jingle Bells' : 'Play Jingle Bells'}
            className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-all duration-200 sm:px-3 ${
              musicPlaying
                ? 'border-gold/50 bg-gold/15 text-amber-200 shadow-sm shadow-gold/20'
                : 'border-white/15 bg-white/6 text-slate-200 hover:bg-white/12'
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M9 18V5l12-2v13" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
            <span className="hidden sm:inline">{musicPlaying ? 'Jingle On' : 'Jingle'}</span>
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute sound effects and music' : 'Mute sound effects and music'}
            aria-pressed={!muted}
            className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-all duration-200 sm:px-3 ${
              muted
                ? 'border-white/15 bg-white/6 text-slate-300 hover:bg-white/12 hover:text-white'
                : 'border-emerald-festive/50 bg-emerald-festive/15 text-emerald-200 shadow-sm shadow-emerald-festive/20'
            }`}
          >
            {muted ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M11 5L6 9H2v6h4l5 4V5z" strokeLinejoin="round" />
                <line x1="23" y1="9" x2="17" y2="15" strokeLinecap="round" />
                <line x1="17" y1="9" x2="23" y2="15" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M11 5L6 9H2v6h4l5 4V5z" strokeLinejoin="round" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" strokeLinecap="round" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" strokeLinecap="round" />
              </svg>
            )}
            <span>{muted ? 'Muted' : 'Sound'}</span>
          </button>

          <button
            type="button"
            onClick={() => setOpenPath((prev) => (prev === location.pathname ? null : location.pathname))}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/6 text-slate-200 transition hover:bg-white/12 lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#070c1e]/95 px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => {
                  playClick()
                  setOpenPath(null)
                }}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2.5 text-center text-sm font-medium transition ${
                    isActive
                      ? 'bg-white/14 text-amber-200 ring-1 ring-icy-cyan/40'
                      : 'bg-white/5 text-slate-200 hover:bg-white/10'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}

      <StringLights paused={lightsPaused} />
    </header>
  )
}
