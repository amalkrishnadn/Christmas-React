import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { usePageVisibility } from '../../hooks/usePageVisibility'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function SantaSleigh() {
  const [flyKey, setFlyKey] = useState(0)
  const [isFlying, setIsFlying] = useState(false)
  const [targetX, setTargetX] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth + 280 : 1600
  )
  const reducedMotion = useReducedMotion()
  const isVisible = usePageVisibility()

  useEffect(() => {
    if (reducedMotion || !isVisible) {
      return undefined
    }

    const triggerFlyby = () => {
      setTargetX(window.innerWidth + 280)
      setFlyKey((k) => k + 1)
      setIsFlying(true)
    }

    // Initial gentle appearance shortly after arrival, then every 30 seconds
    const initialTimer = window.setTimeout(triggerFlyby, 3500)
    const interval = window.setInterval(triggerFlyby, 30000)

    return () => {
      window.clearTimeout(initialTimer)
      window.clearInterval(interval)
    }
  }, [isVisible, reducedMotion])

  if (reducedMotion || !isVisible) {
    return null
  }

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-16 z-20 overflow-hidden sm:top-20"
      aria-hidden="true"
    >
      <AnimatePresence>
        {isFlying && (
          <motion.div
            key={flyKey}
            initial={{ x: -280, y: 18, opacity: 0 }}
            animate={{
              x: targetX,
              y: [18, -10, 12, -8],
              opacity: [0, 1, 1, 0],
            }}
            transition={{ duration: 8.5, ease: 'linear' }}
            onAnimationComplete={() => setIsFlying(false)}
            className="w-52 sm:w-64"
          >
            <svg viewBox="0 0 240 72" className="h-auto w-full drop-shadow-[0_0_14px_rgba(251,191,36,0.45)]">
              {/* Magic sparkle wake */}
              <circle cx="14" cy="46" r="2.2" fill="#fbbf24" opacity="0.7" />
              <circle cx="28" cy="52" r="1.6" fill="#38bdf8" opacity="0.8" />
              <circle cx="42" cy="42" r="2" fill="#f472b6" opacity="0.7" />

              {/* Sleigh runners */}
              <path
                d="M46,56 Q62,62 94,58 Q106,56 112,48"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Sleigh body */}
              <path
                d="M48,36 L88,36 Q98,36 102,48 L52,50 Q42,48 48,36 Z"
                fill="#e11d48"
              />
              {/* Gift sack */}
              <circle cx="62" cy="31" r="9" fill="#10b981" />
              <circle cx="71" cy="29" r="7" fill="#a855f7" />
              {/* Santa */}
              <circle cx="84" cy="28" r="6" fill="#fde68a" />
              <path d="M77,26 Q84,14 92,26 Z" fill="#e11d48" />
              <circle cx="93" cy="24" r="2.4" fill="#ffffff" />

              {/* Reins */}
              <path
                d="M100,40 Q132,44 166,34"
                fill="none"
                stroke="rgba(251, 191, 36, 0.65)"
                strokeWidth="1.2"
              />

              {/* Reindeer 1 */}
              <g transform="translate(136, 24)">
                <ellipse cx="14" cy="18" rx="11" ry="6" fill="#92400e" />
                <rect x="20" y="8" width="6" height="10" rx="3" fill="#92400e" />
                <circle cx="26" cy="9" r="4.5" fill="#b45309" />
                <path d="M24,5 L21,0 M26,5 L29,0" stroke="#fde68a" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M7,22 L4,30 M20,22 L24,30" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" />
              </g>

              {/* Lead Reindeer (Rudolph) */}
              <g transform="translate(182, 18)">
                <ellipse cx="14" cy="18" rx="11" ry="6" fill="#b45309" />
                <rect x="20" y="8" width="6" height="10" rx="3" fill="#b45309" />
                <circle cx="26" cy="9" r="4.5" fill="#d97706" />
                <path d="M24,5 L21,0 M26,5 L29,0" stroke="#fde68a" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M7,22 L4,30 M20,22 L24,30" stroke="#92400e" strokeWidth="2.2" strokeLinecap="round" />
                {/* Glowing red nose */}
                <circle cx="31.5" cy="9.5" r="2.6" fill="#ef4444" />
                <circle cx="31.5" cy="9.5" r="5" fill="#ef4444" opacity="0.35" />
              </g>
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
