import { useState } from 'react'
import { usePageVisibility } from '../../hooks/usePageVisibility'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSound } from '../../hooks/useSound'

const STARS = [
  { x: 64, y: 38, r: 1.8, delay: '0s' },
  { x: 142, y: 64, r: 1.4, delay: '0.6s' },
  { x: 225, y: 28, r: 2.1, delay: '1.1s' },
  { x: 310, y: 55, r: 1.5, delay: '0.4s' },
  { x: 398, y: 32, r: 1.9, delay: '1.5s' },
  { x: 472, y: 74, r: 1.4, delay: '0.8s' },
  { x: 560, y: 42, r: 2.2, delay: '0.2s' },
  { x: 650, y: 68, r: 1.6, delay: '1.3s' },
  { x: 740, y: 35, r: 1.8, delay: '0.7s' },
  { x: 860, y: 58, r: 1.5, delay: '1.0s' },
]

export function WinterVillageScene() {
  const [lightsLit, setLightsLit] = useState(true)
  const isVisible = usePageVisibility()
  const reducedMotion = useReducedMotion()
  const { playChime } = useSound()

  const paused = !isVisible || reducedMotion

  const handleToggleLights = () => {
    setLightsLit((prev) => !prev)
    playChime()
  }

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl shadow-midnight/80 ${
        paused ? 'paused-animations' : ''
      }`}
    >
      <svg
        viewBox="0 0 960 390"
        className="block h-auto w-full select-none"
        role="img"
        aria-label="Animated midnight winter village with snow-covered cottages, glowing windows, evergreen trees, and a waving snowman"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070d24" />
            <stop offset="55%" stopColor="#121e47" />
            <stop offset="100%" stopColor="#1c2c5e" />
          </linearGradient>
          <radialGradient id="auroraGlow" cx="35%" cy="22%" r="55%">
            <stop offset="0%" stopColor="rgba(56, 189, 248, 0.24)" />
            <stop offset="55%" stopColor="rgba(168, 85, 247, 0.14)" />
            <stop offset="100%" stopColor="rgba(15, 23, 42, 0)" />
          </radialGradient>
          <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(254, 240, 138, 0.48)" />
            <stop offset="100%" stopColor="rgba(254, 240, 138, 0)" />
          </radialGradient>
          <linearGradient id="snowHillBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e315c" />
            <stop offset="100%" stopColor="#152347" />
          </linearGradient>
          <linearGradient id="snowHillFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dbeafe" />
            <stop offset="100%" stopColor="#93c5fd" />
          </linearGradient>
          <linearGradient id="snowGround" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
          <radialGradient id="lampHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(251, 191, 36, 0.45)" />
            <stop offset="100%" stopColor="rgba(251, 191, 36, 0)" />
          </radialGradient>
        </defs>

        {/* Sky & Aurora */}
        <rect width="960" height="390" fill="url(#skyGrad)" />
        <rect width="960" height="290" fill="url(#auroraGlow)" />

        {/* Moon */}
        <circle cx="810" cy="78" r="78" fill="url(#moonGlow)" />
        <circle cx="810" cy="78" r="30" fill="#fef08a" />
        <circle cx="798" cy="70" r="5" fill="#fde047" opacity="0.5" />
        <circle cx="822" cy="86" r="7" fill="#fde047" opacity="0.4" />

        {/* Twinkling Stars */}
        {STARS.map((s, idx) => (
          <circle
            key={idx}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#fef9c3"
            className={paused ? '' : 'animate-star'}
            style={{ animationDelay: s.delay, transformOrigin: `${s.x}px ${s.y}px` }}
          />
        ))}

        {/* Distant Mountains */}
        <polygon points="0,260 110,145 235,260" fill="url(#snowHillBack)" />
        <polygon points="110,145 78,178 106,174 118,184 142,178" fill="#bfdbfe" opacity="0.7" />
        <polygon points="180,265 330,120 480,265" fill="#182952" />
        <polygon points="330,120 294,158 320,152 340,164 366,158" fill="#dbeafe" opacity="0.75" />
        <polygon points="440,265 620,132 790,265" fill="url(#snowHillBack)" />
        <polygon points="620,132 582,169 612,164 630,174 658,169" fill="#bfdbfe" opacity="0.7" />
        <polygon points="710,265 860,155 960,245 960,275 710,275" fill="#17264d" />

        {/* Rolling Snow Hills */}
        <path
          d="M0,265 Q180,222 360,260 T720,252 T960,258 L960,390 L0,390 Z"
          fill="url(#snowHillFront)"
        />
        <path
          d="M0,305 Q240,272 480,304 T960,295 L960,390 L0,390 Z"
          fill="url(#snowGround)"
        />

        {/* Background Pine Trees */}
        {[
          { x: 56, y: 248, s: 0.8 },
          { x: 94, y: 256, s: 0.65 },
          { x: 325, y: 245, s: 0.78 },
          { x: 645, y: 242, s: 0.85 },
          { x: 895, y: 248, s: 0.82 },
        ].map((t, i) => (
          <g key={i} transform={`translate(${t.x}, ${t.y}) scale(${t.s})`}>
            <rect x="-4" y="22" width="8" height="16" fill="#451a03" />
            <polygon points="0,-32 -22,6 22,6" fill="#065f46" />
            <polygon points="0,-16 -26,24 26,24" fill="#047857" />
            <polygon points="0,-32 -12,-10 12,-10" fill="#e2e8f0" opacity="0.85" />
          </g>
        ))}

        {/* Cottage 1 (Left) */}
        <g transform="translate(135, 224)">
          {/* Chimney & animated smoke */}
          <rect x="64" y="-12" width="14" height="28" rx="2" fill="#991b1b" />
          <circle cx="71" cy="-22" r="5" fill="#cbd5e1" className={paused ? '' : 'animate-smoke'} />
          <circle
            cx="74"
            cy="-28"
            r="6.5"
            fill="#e2e8f0"
            className={paused ? '' : 'animate-smoke'}
            style={{ animationDelay: '1.4s' }}
          />
          <rect x="8" y="24" width="86" height="58" rx="4" fill="#7c2d12" />
          <polygon points="0,28 51,-8 102,28" fill="#475569" />
          {/* Snow on roof */}
          <path d="M-2,27 L51,-11 L104,27 Q92,33 80,26 Q66,32 51,24 Q34,32 20,26 Q8,33 -2,27 Z" fill="#f8fafc" />
          {/* Door */}
          <rect x="42" y="48" width="18" height="34" rx="2" fill="#451a03" />
          <circle cx="56" cy="66" r="1.8" fill="#fbbf24" />
          {/* Windows */}
          <rect x="16" y="42" width="18" height="18" rx="2" fill={lightsLit ? '#fde047' : '#1e293b'} />
          <rect x="68" y="42" width="18" height="18" rx="2" fill={lightsLit ? '#fde047' : '#1e293b'} />
          <path d="M25,42 V60 M16,51 H34 M77,42 V60 M68,51 H86" stroke="#7c2d12" strokeWidth="2" />
        </g>

        {/* Cottage 2 (Center-Right) */}
        <g transform="translate(515, 214)">
          <rect x="20" y="-14" width="14" height="30" rx="2" fill="#881337" />
          <circle
            cx="27"
            cy="-22"
            r="5.5"
            fill="#e2e8f0"
            className={paused ? '' : 'animate-smoke'}
            style={{ animationDelay: '0.7s' }}
          />
          <circle
            cx="30"
            cy="-28"
            r="7"
            fill="#cbd5e1"
            className={paused ? '' : 'animate-smoke'}
            style={{ animationDelay: '2.2s' }}
          />
          <rect x="6" y="26" width="98" height="64" rx="4" fill="#1e3a5f" />
          <polygon points="-2,30 55,-12 112,30" fill="#334155" />
          <path d="M-4,29 L55,-15 L114,29 Q98,35 84,28 Q68,35 55,27 Q38,35 24,28 Q10,35 -4,29 Z" fill="#f8fafc" />
          <rect x="45" y="52" width="20" height="38" rx="9" fill="#9f1239" />
          <rect x="16" y="44" width="20" height="20" rx="3" fill={lightsLit ? '#fbbf24' : '#1e293b'} />
          <rect x="74" y="44" width="20" height="20" rx="3" fill={lightsLit ? '#fbbf24' : '#1e293b'} />
          <path d="M26,44 V64 M16,54 H36 M84,44 V64 M74,54 H94" stroke="#1e3a5f" strokeWidth="2" />
        </g>

        {/* Cottage 3 (Far Right) */}
        <g transform="translate(740, 232)">
          <rect x="8" y="20" width="76" height="52" rx="4" fill="#581c87" />
          <polygon points="0,24 46,-6 92,24" fill="#334155" />
          <path d="M-2,23 L46,-9 L94,23 Q78,28 62,22 Q46,29 30,22 Q14,29 -2,23 Z" fill="#f8fafc" />
          <rect x="37" y="42" width="16" height="30" rx="2" fill="#451a03" />
          <rect x="15" y="38" width="14" height="14" rx="2" fill={lightsLit ? '#fde68a' : '#1e293b'} />
          <rect x="61" y="38" width="14" height="14" rx="2" fill={lightsLit ? '#fde68a' : '#1e293b'} />
        </g>

        {/* Village Square Decorated Christmas Tree */}
        <g
          transform="translate(415, 224)"
          onClick={handleToggleLights}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label="Toggle village lights"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              handleToggleLights()
            }
          }}
        >
          <rect x="-8" y="74" width="16" height="22" rx="2" fill="#78350f" />
          <polygon points="0,-24 -30,16 30,16" fill="#065f46" />
          <polygon points="0,-4 -40,44 40,44" fill="#047857" />
          <polygon points="0,18 -50,76 50,76" fill="#059669" />
          {/* Star topper */}
          <polygon
            points="0,-38 4,-28 14,-28 6,-22 9,-12 0,-18 -9,-12 -6,-22 -14,-28 -4,-28"
            fill={lightsLit ? '#fbbf24' : '#94a3b8'}
          />
          {/* Twinkling ornaments on village tree */}
          {lightsLit &&
            [
              { x: -10, y: 4, c: '#e11d48', d: '0s' },
              { x: 12, y: 10, c: '#38bdf8', d: '0.4s' },
              { x: -18, y: 30, c: '#fbbf24', d: '0.8s' },
              { x: 6, y: 34, c: '#f472b6', d: '0.2s' },
              { x: 22, y: 38, c: '#a855f7', d: '1.1s' },
              { x: -24, y: 58, c: '#38bdf8', d: '0.5s' },
              { x: 0, y: 62, c: '#e11d48', d: '0.9s' },
              { x: 26, y: 60, c: '#fbbf24', d: '0.3s' },
            ].map((b, idx) => (
              <circle
                key={idx}
                cx={b.x}
                cy={b.y}
                r="4"
                fill={b.c}
                className={paused ? '' : 'animate-bulb'}
                style={{ animationDelay: b.d, transformOrigin: `${b.x}px ${b.y}px` }}
              />
            ))}
        </g>

        {/* Glowing Lampposts */}
        {[280, 678].map((lx, idx) => (
          <g key={idx} transform={`translate(${lx}, 268)`}>
            {lightsLit && <circle cx="0" cy="0" r="28" fill="url(#lampHalo)" />}
            <rect x="-2.5" y="4" width="5" height="58" rx="2" fill="#1e293b" />
            <rect x="-7" y="58" width="14" height="6" rx="2" fill="#0f172a" />
            <polygon points="-8,4 8,4 6,-8 -6,-8" fill={lightsLit ? '#fef08a' : '#475569'} />
            <polygon points="-10,-8 10,-8 0,-15" fill="#0f172a" />
          </g>
        ))}

        {/* Cheerful Snowman */}
        <g transform="translate(626, 300)">
          <circle cx="0" cy="36" r="18" fill="#f8fafc" />
          <circle cx="0" cy="12" r="13" fill="#f8fafc" />
          {/* Scarf */}
          <rect x="-11" y="21" width="22" height="5" rx="2.5" fill="#e11d48" />
          <rect x="4" y="23" width="5" height="12" rx="2" fill="#e11d48" />
          {/* Hat */}
          <rect x="-12" y="-3" width="24" height="4" rx="2" fill="#1e293b" />
          <rect x="-8" y="-15" width="16" height="12" rx="2" fill="#0f172a" />
          {/* Face */}
          <circle cx="-4" cy="9" r="1.7" fill="#0f172a" />
          <circle cx="4" cy="9" r="1.7" fill="#0f172a" />
          <polygon points="0,12 10,14 0,16" fill="#f97316" />
        </g>
      </svg>

      {/* Interactive village hint pill */}
      <button
        type="button"
        onClick={handleToggleLights}
        className="absolute right-3 bottom-3 rounded-full border border-white/20 bg-midnight/75 px-3.5 py-1.5 text-xs font-semibold text-amber-200 backdrop-blur-md transition hover:border-gold/50 hover:bg-midnight/90"
      >
        {lightsLit ? '✨ Village Lights: On' : '🌙 Village Lights: Off'}
      </button>
    </div>
  )
}
