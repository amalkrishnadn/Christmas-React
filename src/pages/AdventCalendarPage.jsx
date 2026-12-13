import confetti from 'canvas-confetti'
import { useEffect, useState } from 'react'
import { GlassCard } from '../components/ui/GlassCard'
import { ADVENT_DOORS } from '../data/adventData'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useSound } from '../hooks/useSound'
import { readStorage, writeStorage } from '../utils/storage'

const STORAGE_KEY = 'advent_opened_v1'

const TYPE_STYLES = {
  'Fun Fact': 'border-icy-cyan/40 bg-icy-cyan/15 text-icy-cyan',
  'Holiday Joke': 'border-candy-pink/40 bg-candy-pink/15 text-candy-pink',
  'Mini Challenge': 'border-gold/40 bg-gold/15 text-amber-200',
}

export default function AdventCalendarPage() {
  const [openedDays, setOpenedDays] = useState(() => readStorage(STORAGE_KEY, []))
  const [activeDoor, setActiveDoor] = useState(null)
  const reducedMotion = useReducedMotion()
  const { playDoorFlip, playChime, playClick } = useSound()

  useEffect(() => {
    writeStorage(STORAGE_KEY, openedDays)
  }, [openedDays])

  const handleDoorClick = (door) => {
    const alreadyOpen = openedDays.includes(door.day)
    setActiveDoor(door)

    if (!alreadyOpen) {
      const next = [...openedDays, door.day]
      setOpenedDays(next)
      playDoorFlip()

      if (!reducedMotion) {
        confetti({
          particleCount: next.length === 25 ? 90 : 32,
          spread: next.length === 25 ? 80 : 55,
          origin: { y: 0.65 },
        })
      }
      if (next.length === 25) {
        playChime()
      }
    } else {
      playClick()
    }
  }

  const handleOpenAll = () => {
    setOpenedDays(ADVENT_DOORS.map((d) => d.day))
    setActiveDoor(ADVENT_DOORS[24])
    playChime()
    if (!reducedMotion) {
      confetti({ particleCount: 75, spread: 75, origin: { y: 0.65 } })
    }
  }

  const handleReset = () => {
    setOpenedDays([])
    setActiveDoor(null)
    playClick()
  }

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <h1 className="text-4xl font-bold text-gradient-festive sm:text-5xl">
            25-Day Advent Calendar
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Click any numbered door to flip it open and reveal a festive fact, joke, or mini challenge.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xl border border-gold/30 bg-gold/10 px-3.5 py-2 text-xs font-semibold text-amber-200">
            {openedDays.length} / 25 Opened
          </span>
          <button
            type="button"
            onClick={handleOpenAll}
            className="rounded-xl border border-icy-cyan/35 bg-icy-cyan/15 px-3.5 py-2 text-xs font-semibold text-icy-cyan transition hover:bg-icy-cyan/25"
          >
            Open All
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/12 hover:text-white"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Spotlight banner for the latest opened door */}
      {activeDoor && (
        <GlassCard className="border-gold/35 p-5 sm:p-6" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/20 font-display text-2xl font-bold text-amber-200">
                {activeDoor.day}
              </span>
              <div>
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                    TYPE_STYLES[activeDoor.type]
                  }`}
                >
                  {activeDoor.type}
                </span>
                <p className="mt-1 text-base font-medium text-white sm:text-lg">
                  {activeDoor.content}
                </p>
              </div>
            </div>
          </div>
        </GlassCard>
      )}

      {/* 25 3D-Flipping Doors */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
        {ADVENT_DOORS.map((door) => {
          const isOpen = openedDays.includes(door.day)
          return (
            <div key={door.day} className="perspective-1000 h-44 sm:h-48">
              <button
                type="button"
                onClick={() => handleDoorClick(door)}
                aria-expanded={isOpen}
                aria-label={`Day ${door.day}${isOpen ? `, ${door.type}: ${door.content}` : ', closed door'}`}
                className={`preserve-3d relative h-full w-full text-left transition-transform ${
                  reducedMotion ? 'duration-150' : 'duration-500'
                } focus-visible:outline-2 ${isOpen ? 'rotate-y-180' : 'hover:-translate-y-1'}`}
              >
                {/* Front (Closed Door) */}
                <span className="backface-hidden glass-card absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-[#16224a]/90 via-[#0d1633]/95 to-[#1f133b]/90 p-4 shadow-lg">
                  <span className="mb-1 text-xs font-semibold tracking-widest text-icy-cyan/80 uppercase">
                    Dec
                  </span>
                  <span className="font-display text-5xl font-bold text-gradient-festive">
                    {door.day}
                  </span>
                  <span className="mt-2 rounded-full border border-white/15 bg-white/8 px-2.5 py-0.5 text-[11px] text-slate-300">
                    Tap to open
                  </span>
                </span>

                {/* Back (Opened Surprise) */}
                <span className="backface-hidden rotate-y-180 glass-card absolute inset-0 flex flex-col justify-between rounded-2xl border border-gold/40 bg-gradient-to-br from-[#101c3d] to-[#171235] p-3.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-display text-xl font-bold text-amber-200">
                      #{door.day}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase ${
                        TYPE_STYLES[door.type]
                      }`}
                    >
                      {door.type}
                    </span>
                  </div>
                  <p className="line-clamp-5 text-xs leading-relaxed text-slate-100">
                    {door.content}
                  </p>
                </span>
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
