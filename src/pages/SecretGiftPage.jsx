import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { GlassCard } from '../components/ui/GlassCard'
import { SECRET_SURPRISES } from '../data/secretGiftsData'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useSound } from '../hooks/useSound'
import { readStorage, writeStorage } from '../utils/storage'

const UNWRAPPED_KEY = 'gifts_unwrapped_v1'
const TAPS_TO_OPEN = 3

function SurpriseIcon({ icon, color }) {
  return (
    <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill={color} opacity="0.18" />
      {icon === 'star' && (
        <polygon
          points="24,8 28.5,18 39,19 31,26.5 33,37 24,31.5 15,37 17,26.5 9,19 19.5,18"
          fill={color}
        />
      )}
      {icon === 'globe' && (
        <g>
          <circle cx="24" cy="21" r="11" fill="#0f172a" stroke={color} strokeWidth="2.5" />
          <polygon points="24,14 18,24 30,24" fill="#10b981" />
          <rect x="16" y="32" width="16" height="5" rx="2" fill="#fbbf24" />
        </g>
      )}
      {icon === 'mug' && (
        <g>
          <rect x="14" y="18" width="17" height="16" rx="4" fill={color} />
          <path d="M31,21 h4 a3,3 0 0 1 0,8 h-4" fill="none" stroke={color} strokeWidth="2.5" />
          <circle cx="20" cy="14" r="2.2" fill="#f8fafc" />
          <circle cx="25" cy="13" r="2.2" fill="#f8fafc" />
        </g>
      )}
      {icon === 'heart' && (
        <path
          d="M24,37 C14,29 10,23 10,17 A7,7 0 0,1 24,15 A7,7 0 0,1 38,17 C38,23 34,29 24,37 Z"
          fill={color}
        />
      )}
      {icon === 'bell' && (
        <g>
          <path d="M13,30 Q15,13 24,12 Q33,13 35,30 Z" fill={color} />
          <circle cx="24" cy="34" r="3.2" fill="#fde68a" />
        </g>
      )}
      {icon === 'tree' && (
        <g>
          <polygon points="24,10 14,24 34,24" fill={color} />
          <polygon points="24,18 11,33 37,33" fill={color} />
          <rect x="21" y="33" width="6" height="6" fill="#92400e" />
        </g>
      )}
      {icon === 'ticket' && (
        <g>
          <rect x="10" y="16" width="28" height="16" rx="3" fill={color} />
          <line x1="19" y1="16" x2="19" y2="32" stroke="#0f172a" strokeWidth="2" strokeDasharray="3 2" />
        </g>
      )}
    </svg>
  )
}

export default function SecretGiftPage() {
  const [taps, setTaps] = useState(0)
  const [shakeTick, setShakeTick] = useState(0)
  const [surprise, setSurprise] = useState(null)
  const [openedCount, setOpenedCount] = useState(() => readStorage(UNWRAPPED_KEY, 0))

  const reducedMotion = useReducedMotion()
  const { playGiftShake, playGiftBurst, playClick } = useSound()

  const handleBoxTap = () => {
    if (surprise) return
    const nextTaps = taps + 1
    setTaps(nextTaps)
    setShakeTick((k) => k + 1)

    if (nextTaps < TAPS_TO_OPEN) {
      playGiftShake(nextTaps)
      return
    }

    // Burst open with random surprise!
    const picked = SECRET_SURPRISES[Math.floor(Math.random() * SECRET_SURPRISES.length)]
    setSurprise(picked)
    const nextTotal = openedCount + 1
    setOpenedCount(nextTotal)
    writeStorage(UNWRAPPED_KEY, nextTotal)
    playGiftBurst()

    if (!reducedMotion) {
      confetti({ particleCount: 95, spread: 80, origin: { y: 0.58 } })
    }
  }

  const handleReset = () => {
    setTaps(0)
    setSurprise(null)
    playClick()
  }

  const stagePrompt =
    taps === 0
      ? 'Tap the mystery gift box 3 times to shake and burst it open!'
      : taps === 1
        ? 'Hear that sleigh-bell rattle? Tap again!'
        : 'The ribbon is loosening — one more tap!'

  return (
    <section className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gradient-festive sm:text-5xl">
          The Secret Gift
        </h1>
        <p className="mt-2 text-sm text-slate-300 sm:text-base">
          {surprise ? 'Your holiday surprise is unwrapped!' : stagePrompt}
        </p>
      </div>

      <GlassCard className="flex min-h-[390px] flex-col items-center justify-center p-8 text-center">
        <AnimatePresence mode="wait">
          {!surprise ? (
            <motion.div
              key="closed-box"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.18 }}
              className="flex flex-col items-center gap-6"
            >
              <motion.button
                key={shakeTick}
                type="button"
                onClick={handleBoxTap}
                animate={
                  reducedMotion || shakeTick === 0
                    ? {}
                    : {
                        rotate: taps === 1 ? [0, -6, 6, -4, 4, 0] : [0, -11, 11, -9, 9, -5, 0],
                        scale: [1, 1.07, 0.97, 1.04, 1],
                      }
                }
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.42 }}
                aria-label={`Mystery gift box, ${TAPS_TO_OPEN - taps} taps remaining to open`}
                className="group relative rounded-3xl p-4 focus-visible:outline-2"
              >
                <div
                  className="pointer-events-none absolute inset-2 rounded-full bg-gradient-to-tr from-crimson/35 via-gold/25 to-candy-pink/35 blur-2xl transition group-hover:opacity-100"
                  aria-hidden="true"
                />
                <svg viewBox="0 0 180 180" className="relative h-48 w-48 drop-shadow-2xl">
                  {/* Box base */}
                  <rect x="28" y="68" width="124" height="92" rx="12" fill="#e11d48" />
                  <rect x="78" y="68" width="24" height="92" fill="#fbbf24" />
                  {/* Box lid */}
                  <g transform={taps > 0 ? `translate(0, ${-taps * 4})` : undefined}>
                    <rect x="20" y="46" width="140" height="28" rx="8" fill="#be123c" />
                    <rect x="78" y="46" width="24" height="28" fill="#fde047" />
                    {/* Bow */}
                    <ellipse cx="72" cy="36" rx="20" ry="12" fill="none" stroke="#fbbf24" strokeWidth="7" />
                    <ellipse cx="108" cy="36" rx="20" ry="12" fill="none" stroke="#fbbf24" strokeWidth="7" />
                    <circle cx="90" cy="40" r="8" fill="#fde68a" />
                  </g>
                </svg>
              </motion.button>

              <div className="flex items-center gap-2" aria-hidden="true">
                {Array.from({ length: TAPS_TO_OPEN }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-2.5 w-8 rounded-full transition-colors ${
                      idx < taps ? 'bg-gold' : 'bg-white/15'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleBoxTap}
                className="rounded-xl bg-gradient-to-r from-crimson to-candy-pink px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-crimson/30 transition hover:brightness-110"
              >
                {taps === 0 ? 'Shake the Gift Box' : `Shake Again (${TAPS_TO_OPEN - taps} left)`}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="opened-surprise"
              initial={{ opacity: 0, scale: 0.85, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="flex max-w-md flex-col items-center gap-4"
            >
              <SurpriseIcon icon={surprise.icon} color={surprise.color} />
              <span className="rounded-full border border-gold/40 bg-gold/15 px-3 py-1 text-xs font-semibold tracking-wide text-amber-200 uppercase">
                {surprise.category}
              </span>
              <h2 className="text-4xl font-bold text-gradient-festive">{surprise.title}</h2>
              <p className="text-base leading-relaxed text-slate-200">{surprise.message}</p>

              <button
                type="button"
                onClick={handleReset}
                className="mt-3 rounded-xl border border-icy-cyan/45 bg-icy-cyan/15 px-6 py-2.5 text-sm font-semibold text-icy-cyan transition hover:bg-icy-cyan/25"
              >
                Wrap Another Mystery Gift
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>

      <p className="text-center text-xs text-slate-400">
        Gifts unwrapped so far: <span className="font-semibold text-amber-200">{openedCount}</span>
      </p>
    </section>
  )
}
