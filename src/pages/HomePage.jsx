import { motion } from 'framer-motion'
import { Link } from 'react-router'
import { WinterVillageScene } from '../components/home/WinterVillageScene'
import { CountdownTimer } from '../components/ui/CountdownTimer'
import { GlassCard } from '../components/ui/GlassCard'
import { useSound } from '../hooks/useSound'

const EXPERIENCES = [
  {
    to: '/tree',
    title: 'Decorate the Tree',
    desc: 'Drag & drop glowing baubles, candy canes, and twinkling lights, then export as PNG.',
    glow: 'emerald',
    badge: 'Studio',
    badgeColor: 'text-emerald-300 bg-emerald-festive/15 border-emerald-festive/30',
    icon: (
      <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
        <polygon points="18,3 7,17 29,17" fill="#10b981" />
        <polygon points="18,11 5,27 31,27" fill="#059669" />
        <rect x="15" y="27" width="6" height="6" rx="1" fill="#92400e" />
        <circle cx="18" cy="4" r="2.5" fill="#fbbf24" />
        <circle cx="14" cy="20" r="2.2" fill="#e11d48" />
        <circle cx="22" cy="22" r="2.2" fill="#38bdf8" />
      </svg>
    ),
  },
  {
    to: '/advent',
    title: 'Advent Calendar',
    desc: 'Open 25 3D-flipping doors filled with holiday facts, jokes, and cozy challenges.',
    glow: 'gold',
    badge: '25 Days',
    badgeColor: 'text-amber-200 bg-gold/15 border-gold/30',
    icon: (
      <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
        <rect x="5" y="6" width="26" height="24" rx="4" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
        <line x1="5" y1="14" x2="31" y2="14" stroke="#fbbf24" strokeWidth="2" />
        <text x="18" y="26" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="bold">25</text>
      </svg>
    ),
  },
  {
    to: '/game',
    title: 'Catch the Gifts',
    desc: 'Steer Santa’s sleigh across the snowy night sky, dodge coal, and beat your high score.',
    glow: 'cyan',
    badge: 'Arcade',
    badgeColor: 'text-icy-cyan bg-icy-cyan/15 border-icy-cyan/30',
    icon: (
      <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
        <rect x="7" y="13" width="22" height="17" rx="3" fill="#e11d48" />
        <rect x="16" y="13" width="4" height="17" fill="#fbbf24" />
        <rect x="7" y="19" width="22" height="4" fill="#fbbf24" />
        <circle cx="14" cy="10" r="3" fill="none" stroke="#fbbf24" strokeWidth="2" />
        <circle cx="22" cy="10" r="3" fill="none" stroke="#fbbf24" strokeWidth="2" />
      </svg>
    ),
  },
  {
    to: '/gift',
    title: 'Secret Gift',
    desc: 'Tap the ribbon-wrapped mystery box to shake it and burst open a festive surprise.',
    glow: 'pink',
    badge: 'Surprise',
    badgeColor: 'text-candy-pink bg-candy-pink/15 border-candy-pink/30',
    icon: (
      <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
        <polygon points="18,3 22,12 31,13 24,19 26,28 18,23 10,28 12,19 5,13 14,12" fill="#f472b6" />
        <circle cx="18" cy="17" r="4" fill="#fde68a" />
      </svg>
    ),
  },
  {
    to: '/card',
    title: 'Wish Card Maker',
    desc: 'Pick a storybook theme, write a heartfelt holiday note, and download your card.',
    glow: 'purple',
    badge: 'Creator',
    badgeColor: 'text-purple-300 bg-magic-purple/15 border-magic-purple/30',
    icon: (
      <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
        <rect x="4" y="8" width="28" height="20" rx="3" fill="#312e81" stroke="#a855f7" strokeWidth="2" />
        <path d="M5,10 L18,20 L31,10" fill="none" stroke="#f472b6" strokeWidth="2" />
      </svg>
    ),
  },
]

export default function HomePage() {
  const { playClick } = useSound()

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-6 sm:px-6 sm:py-8">
      {/* Hero Banner & Countdown */}
      <section className="space-y-6">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-icy-cyan/30 bg-icy-cyan/10 px-4 py-1 text-xs font-semibold tracking-widest text-icy-cyan uppercase">
            Storybook at Night
          </p>
          <h1 className="mt-3 text-5xl font-bold text-gradient-festive sm:text-6xl lg:text-7xl">
            Winter Wonderland
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Step into a glowing midnight Christmas village. Watch Santa&apos;s sleigh cross the sky,
            toggle the village lights, and count down the moments to Christmas Day.
          </p>
        </div>

        <WinterVillageScene />

        <GlassCard className="p-5 sm:p-7">
          <div className="mb-4 flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="text-2xl font-bold text-amber-200 sm:text-3xl">
                Countdown to 25 December
              </h2>
              <p className="text-xs text-slate-300 sm:text-sm">
                Every second brings more holiday warmth and sleigh bells.
              </p>
            </div>
            <Link
              to="/advent"
              onClick={() => playClick()}
              className="rounded-xl border border-gold/40 bg-gold/15 px-4 py-2 text-xs font-semibold text-amber-200 transition hover:bg-gold/25"
            >
              Open Advent Calendar →
            </Link>
          </div>
          <CountdownTimer />
        </GlassCard>
      </section>

      {/* Experience Portal Cards with scroll reveal */}
      <section aria-labelledby="explore-heading" className="space-y-5">
        <div className="text-center">
          <h2 id="explore-heading" className="text-3xl font-bold text-gradient-aurora sm:text-4xl">
            Explore the Village Activities
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Five festive interactive experiences crafted for desktop and mobile.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCES.map((item, idx) => (
            <motion.div
              key={item.to}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <Link
                to={item.to}
                onClick={() => playClick()}
                className="block h-full focus-visible:outline-none"
              >
                <GlassCard interactive glow={item.glow} className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/8 ring-1 ring-white/15">
                        {item.icon}
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${item.badgeColor}`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-3xl font-bold text-amber-100">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.desc}</p>
                  </div>
                  <p className="mt-5 text-xs font-semibold text-icy-cyan">
                    Enter experience →
                  </p>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
