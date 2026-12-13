import { useEffect, useState } from 'react'

function getTimeLeft(now = new Date()) {
  const year = now.getFullYear()
  const month = now.getMonth() // 0-indexed, December = 11
  const date = now.getDate()

  if (month === 11 && date === 25) {
    return { isChristmas: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  const targetYear = month === 11 && date > 25 ? year + 1 : year
  const target = new Date(targetYear, 11, 25, 0, 0, 0, 0)
  const diffMs = Math.max(0, target.getTime() - now.getTime())

  const totalSeconds = Math.floor(diffMs / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return { isChristmas: false, days, hours, minutes, seconds }
}

function padTwo(val) {
  return String(val).padStart(2, '0')
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft())

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft())
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  if (timeLeft.isChristmas) {
    return (
      <div className="rounded-2xl border border-gold/40 bg-gradient-to-r from-crimson/25 via-gold/20 to-emerald-festive/25 px-6 py-4 text-center shadow-lg shadow-gold/15">
        <p className="font-display text-3xl font-bold text-amber-200 sm:text-4xl">
          Merry Christmas! Today is December 25!
        </p>
      </div>
    )
  }

  const units = [
    { label: 'Days', value: timeLeft.days, accent: 'text-amber-200 border-gold/30' },
    { label: 'Hours', value: padTwo(timeLeft.hours), accent: 'text-icy-cyan border-icy-cyan/30' },
    { label: 'Minutes', value: padTwo(timeLeft.minutes), accent: 'text-candy-pink border-candy-pink/30' },
    { label: 'Seconds', value: padTwo(timeLeft.seconds), accent: 'text-emerald-300 border-emerald-festive/30' },
  ]

  return (
    <div aria-label="Countdown to Christmas" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {units.map((unit) => (
        <div
          key={unit.label}
          className={`glass-card flex flex-col items-center rounded-2xl border px-4 py-3 ${unit.accent}`}
        >
          <span className="font-display text-4xl font-bold tabular-nums sm:text-5xl">
            {unit.value}
          </span>
          <span className="mt-0.5 text-xs font-semibold tracking-wider text-slate-300 uppercase">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  )
}
