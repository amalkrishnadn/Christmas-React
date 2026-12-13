import confetti from 'canvas-confetti'
import { useEffect, useMemo, useState } from 'react'
import { GlassCard } from '../components/ui/GlassCard'
import { CARD_THEMES, SAMPLE_MESSAGES } from '../data/cardThemesData'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useSound } from '../hooks/useSound'
import { exportWishCardToPng } from '../utils/canvasExport'
import { readStorage, writeStorage } from '../utils/storage'

const DRAFT_KEY = 'wish_card_draft_v1'

export default function WishCardPage() {
  const initialDraft = useMemo(
    () =>
      readStorage(DRAFT_KEY, {
        themeId: CARD_THEMES[0].id,
        recipient: 'Alex',
        message: SAMPLE_MESSAGES[0],
        sender: 'Your Winter Friend',
      }),
    []
  )

  const [themeId, setThemeId] = useState(initialDraft.themeId || CARD_THEMES[0].id)
  const [recipient, setRecipient] = useState(initialDraft.recipient ?? 'Alex')
  const [message, setMessage] = useState(initialDraft.message ?? SAMPLE_MESSAGES[0])
  const [sender, setSender] = useState(initialDraft.sender ?? 'Your Winter Friend')
  const [downloadedNotice, setDownloadedNotice] = useState(false)

  const reducedMotion = useReducedMotion()
  const { playChime, playClick } = useSound()

  const activeTheme = useMemo(
    () => CARD_THEMES.find((t) => t.id === themeId) || CARD_THEMES[0],
    [themeId]
  )

  useEffect(() => {
    writeStorage(DRAFT_KEY, { themeId, recipient, message, sender })
  }, [themeId, recipient, message, sender])

  const handleInspire = () => {
    const nextIdx = (SAMPLE_MESSAGES.indexOf(message) + 1) % SAMPLE_MESSAGES.length
    setMessage(SAMPLE_MESSAGES[nextIdx])
    playClick()
  }

  const handleDownload = () => {
    exportWishCardToPng({ theme: activeTheme, recipient, message, sender })
    playChime()
    setDownloadedNotice(true)
    if (!reducedMotion) {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.65 } })
    }
    window.setTimeout(() => setDownloadedNotice(false), 2200)
  }

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gradient-festive sm:text-5xl">
          Wish Card Maker
        </h1>
        <p className="mt-1 text-sm text-slate-300">
          Choose a storybook theme, write your personal holiday note, preview it live, and download as PNG.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
        {/* Controls */}
        <GlassCard className="space-y-5 p-5 sm:p-6">
          <div>
            <p className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              1. Choose Theme
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              {CARD_THEMES.map((theme) => {
                const selected = theme.id === activeTheme.id
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => {
                      setThemeId(theme.id)
                      playClick()
                    }}
                    aria-pressed={selected}
                    className={`rounded-xl border px-3 py-2.5 text-left transition ${
                      selected
                        ? 'border-icy-cyan bg-icy-cyan/15 shadow-sm shadow-icy-cyan/20'
                        : 'border-white/12 bg-white/5 hover:border-white/25 hover:bg-white/10'
                    }`}
                  >
                    <span className={`block h-2 w-10 rounded-full bg-gradient-to-r ${theme.previewBg} ring-1 ring-white/25`} />
                    <span className="mt-2 block text-xs font-semibold text-white">{theme.name}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label htmlFor="card-recipient" className="block text-xs font-semibold tracking-wider text-slate-300 uppercase">
                2. Recipient (To)
              </label>
              <input
                id="card-recipient"
                type="text"
                maxLength={40}
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Friend or family member"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-icy-cyan focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="card-message" className="block text-xs font-semibold tracking-wider text-slate-300 uppercase">
                  3. Holiday Message
                </label>
                <button
                  type="button"
                  onClick={handleInspire}
                  className="text-xs font-semibold text-icy-cyan hover:underline"
                >
                  Inspire me
                </button>
              </div>
              <textarea
                id="card-message"
                rows={4}
                maxLength={220}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a warm holiday wish..."
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-icy-cyan focus:outline-none"
              />
              <p className="mt-1 text-right text-[11px] text-slate-400">{message.length} / 220</p>
            </div>

            <div>
              <label htmlFor="card-sender" className="block text-xs font-semibold tracking-wider text-slate-300 uppercase">
                4. Signed By (From)
              </label>
              <input
                id="card-sender"
                type="text"
                maxLength={40}
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-icy-cyan focus:outline-none"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownload}
            className="w-full rounded-xl bg-gradient-to-r from-crimson to-candy-pink px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-crimson/30 transition hover:brightness-110"
          >
            {downloadedNotice ? '✓ Wish Card Downloaded!' : 'Download Wish Card (PNG)'}
          </button>
        </GlassCard>

        {/* Live Card Preview */}
        <GlassCard className="flex flex-col justify-center p-4 sm:p-8">
          <p className="mb-3 text-center text-xs font-semibold tracking-widest text-slate-400 uppercase">
            Live Card Preview
          </p>
          <div
            className={`relative overflow-hidden rounded-3xl border-2 bg-gradient-to-br p-7 text-center shadow-2xl sm:p-10 ${activeTheme.previewBg}`}
            style={{ borderColor: activeTheme.border }}
          >
            {/* Inner dashed frame */}
            <div className="pointer-events-none absolute inset-3 rounded-2xl border border-white/20" aria-hidden="true" />

            {/* Decorative corner stars */}
            <svg viewBox="0 0 24 24" className="mx-auto mb-3 h-8 w-8" aria-hidden="true">
              <polygon
                points="12,2 14.8,8.8 22,9.4 16.5,14.2 18.2,21.4 12,17.6 5.8,21.4 7.5,14.2 2,9.4 9.2,8.8"
                fill={activeTheme.accent}
              />
            </svg>

            <h2
              className="font-display text-4xl font-bold sm:text-5xl"
              style={{ color: activeTheme.accent }}
            >
              {activeTheme.heading}
            </h2>

            <p className="mt-5 text-base font-semibold text-white sm:text-lg">
              Dear {recipient.trim() || 'Friend'},
            </p>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-100 sm:text-base">
              {message.trim() || 'Wishing you warmth, joy, and a magical holiday season!'}
            </p>

            <p
              className="mt-7 font-display text-2xl font-bold"
              style={{ color: activeTheme.accent }}
            >
              With love, {sender.trim() || 'Santa’s Helper'}
            </p>
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
