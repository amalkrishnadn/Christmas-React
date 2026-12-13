import confetti from 'canvas-confetti'
import { useCallback, useEffect, useRef, useState } from 'react'
import { GlassCard } from '../components/ui/GlassCard'
import { usePageVisibility } from '../hooks/usePageVisibility'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useSound } from '../hooks/useSound'
import { readStorage, writeStorage } from '../utils/storage'

const HIGH_SCORE_KEY = 'catch_gifts_high_score_v1'
const GAME_W = 760
const GAME_H = 440

const ITEM_TYPES = [
  { kind: 'gift-red', weight: 48, points: 10, color: '#e11d48', ribbon: '#fbbf24', radius: 18 },
  { kind: 'gift-green', weight: 26, points: 15, color: '#10b981', ribbon: '#fef08a', radius: 18 },
  { kind: 'star', weight: 10, points: 30, color: '#fbbf24', ribbon: '#ffffff', radius: 17 },
  { kind: 'coal', weight: 16, points: 0, color: '#334155', ribbon: '#ef4444', radius: 16 },
]

function pickItemType() {
  const total = ITEM_TYPES.reduce((sum, item) => sum + item.weight, 0)
  let roll = Math.random() * total
  for (let i = 0; i < ITEM_TYPES.length; i += 1) {
    roll -= ITEM_TYPES[i].weight
    if (roll <= 0) return ITEM_TYPES[i]
  }
  return ITEM_TYPES[0]
}

function drawFallingItem(ctx, item) {
  ctx.save()
  ctx.translate(item.x, item.y)
  ctx.rotate(item.rot)

  if (item.kind === 'star') {
    ctx.fillStyle = item.color
    ctx.beginPath()
    for (let i = 0; i < 5; i += 1) {
      const outerA = (i * 2 * Math.PI) / 5 - Math.PI / 2
      const innerA = outerA + Math.PI / 5
      const ox = Math.cos(outerA) * item.radius
      const oy = Math.sin(outerA) * item.radius
      const ix = Math.cos(innerA) * (item.radius * 0.45)
      const iy = Math.sin(innerA) * (item.radius * 0.45)
      if (i === 0) ctx.moveTo(ox, oy)
      else ctx.lineTo(ox, oy)
      ctx.lineTo(ix, iy)
    }
    ctx.closePath()
    ctx.fill()
  } else if (item.kind === 'coal') {
    ctx.fillStyle = '#1e293b'
    ctx.beginPath()
    ctx.arc(0, 0, item.radius, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#ef4444'
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.moveTo(-6, -6)
    ctx.lineTo(6, 6)
    ctx.moveTo(6, -6)
    ctx.lineTo(-6, 6)
    ctx.stroke()
  } else {
    const s = item.radius * 1.75
    ctx.fillStyle = item.color
    ctx.fillRect(-s / 2, -s / 2, s, s)
    ctx.fillStyle = item.ribbon
    ctx.fillRect(-3, -s / 2, 6, s)
    ctx.fillRect(-s / 2, -3, s, 6)
  }

  ctx.restore()
}

function drawPlayerSleigh(ctx, x, y, width) {
  ctx.save()
  ctx.translate(x, y)

  // Golden runner
  ctx.strokeStyle = '#fbbf24'
  ctx.lineWidth = 4
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(-width / 2 - 4, 18)
  ctx.quadraticCurveTo(0, 24, width / 2 + 10, 14)
  ctx.stroke()

  // Crimson sleigh basket
  ctx.fillStyle = '#e11d48'
  ctx.beginPath()
  ctx.roundRect(-width / 2, -10, width, 24, 8)
  ctx.fill()

  // Gold trim
  ctx.fillStyle = '#fde68a'
  ctx.fillRect(-width / 2 + 6, -12, width - 12, 5)

  ctx.restore()
}

export default function CatchGiftsPage() {
  const canvasRef = useRef(null)
  const rafRef = useRef(null)
  const lastFrameRef = useRef(0)

  const [hud, setHud] = useState(() => ({
    score: 0,
    lives: 3,
    level: 1,
    highScore: readStorage(HIGH_SCORE_KEY, 0),
    status: 'idle', // idle | playing | paused | gameover
    newRecord: false,
  }))

  const gameRef = useRef({
    status: 'idle',
    playerX: GAME_W / 2,
    playerWidth: 108,
    score: 0,
    lives: 3,
    level: 1,
    highScore: readStorage(HIGH_SCORE_KEY, 0),
    celebratedRecord: false,
    items: [],
    popups: [],
    spawnTimer: 0.4,
    keys: { left: false, right: false },
    pointerX: null,
  })

  const isVisible = usePageVisibility()
  const reducedMotion = useReducedMotion()
  const { playCatchGood, playCatchStar, playCatchCoal, playGameOver, playClick } = useSound()

  const syncHud = useCallback((extra = {}) => {
    const g = gameRef.current
    setHud({
      score: g.score,
      lives: g.lives,
      level: g.level,
      highScore: g.highScore,
      status: g.status,
      newRecord: g.celebratedRecord,
      ...extra,
    })
  }, [])

  const startGame = useCallback(() => {
    const g = gameRef.current
    g.status = 'playing'
    g.playerX = GAME_W / 2
    g.score = 0
    g.lives = 3
    g.level = 1
    g.celebratedRecord = false
    g.items = []
    g.popups = []
    g.spawnTimer = 0.25
    g.pointerX = null
    playClick()
    syncHud()
  }, [playClick, syncHud])

  const togglePause = useCallback(() => {
    const g = gameRef.current
    if (g.status === 'playing') {
      g.status = 'paused'
      syncHud()
    } else if (g.status === 'paused') {
      g.status = 'playing'
      lastFrameRef.current = performance.now()
      syncHud()
    }
  }, [syncHud])

  // Keyboard listeners
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        gameRef.current.keys.left = true
        gameRef.current.pointerX = null
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        gameRef.current.keys.right = true
        gameRef.current.pointerX = null
      } else if (e.key === 'p' || e.key === 'P') {
        togglePause()
      }
    }

    const onKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        gameRef.current.keys.left = false
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        gameRef.current.keys.right = false
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [togglePause])

  // Main delta-time Canvas game loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = GAME_W * dpr
    canvas.height = GAME_H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    // Cache sky gradient once instead of allocating every frame
    const skyGradient = ctx.createLinearGradient(0, 0, 0, GAME_H)
    skyGradient.addColorStop(0, '#050918')
    skyGradient.addColorStop(1, '#101d42')

    const drawScene = () => {
      const g = gameRef.current

      // Night sky
      ctx.fillStyle = skyGradient
      ctx.fillRect(0, 0, GAME_W, GAME_H)

      // Snow floor
      ctx.fillStyle = '#cbd5e1'
      ctx.fillRect(0, GAME_H - 28, GAME_W, 28)

      // Items
      for (let i = 0; i < g.items.length; i += 1) {
        drawFallingItem(ctx, g.items[i])
      }

      // Sleigh
      drawPlayerSleigh(ctx, g.playerX, GAME_H - 42, g.playerWidth)

      // Floating score popups
      ctx.font = 'bold 16px sans-serif'
      ctx.textAlign = 'center'
      for (let i = 0; i < g.popups.length; i += 1) {
        const p = g.popups[i]
        ctx.globalAlpha = Math.max(0, 1 - p.age / p.maxAge)
        ctx.fillStyle = p.color
        ctx.fillText(p.text, p.x, p.y)
      }
      ctx.globalAlpha = 1
    }

    if (!isVisible) {
      drawScene()
      return undefined
    }

    lastFrameRef.current = performance.now()

    const step = (now) => {
      const dt = Math.min((now - lastFrameRef.current) / 1000, 0.05)
      lastFrameRef.current = now

      const g = gameRef.current
      if (g.status === 'playing') {
        const moveSpeed = 480 + (g.level - 1) * 18
        if (g.keys.left) g.playerX -= moveSpeed * dt
        if (g.keys.right) g.playerX += moveSpeed * dt
        if (g.pointerX !== null) {
          const diff = g.pointerX - g.playerX
          g.playerX += diff * Math.min(1, dt * 15)
        }
        const half = g.playerWidth / 2 + 8
        g.playerX = Math.max(half, Math.min(GAME_W - half, g.playerX))

        // Spawn logic scales with level
        g.spawnTimer -= dt
        if (g.spawnTimer <= 0) {
          const spec = pickItemType()
          const baseFall = 145 + (g.level - 1) * 26 + Math.random() * 55
          g.items.push({
            ...spec,
            x: 32 + Math.random() * (GAME_W - 64),
            y: -24,
            vy: baseFall,
            rot: (Math.random() - 0.5) * 0.4,
            vRot: (Math.random() - 0.5) * 1.4,
          })
          g.spawnTimer = Math.max(0.28, 0.92 - (g.level - 1) * 0.065)
        }

        let hudChanged = false
        const catchY = GAME_H - 52
        const halfCatch = g.playerWidth / 2 + 12

        for (let i = g.items.length - 1; i >= 0; i -= 1) {
          const it = g.items[i]
          it.y += it.vy * dt
          it.rot += it.vRot * dt

          // Collision with sleigh
          if (
            it.y + it.radius >= catchY &&
            it.y - it.radius <= catchY + 24 &&
            Math.abs(it.x - g.playerX) <= halfCatch
          ) {
            g.items.splice(i, 1)
            if (it.kind === 'coal') {
              g.lives -= 1
              playCatchCoal()
              g.popups.push({ x: it.x, y: catchY - 12, text: 'Coal! -1 ❤', color: '#fda4af', age: 0, maxAge: 0.8 })
              if (g.lives <= 0) {
                g.status = 'gameover'
                playGameOver()
              }
            } else {
              g.score += it.points
              g.level = 1 + Math.floor(g.score / 80)
              if (it.kind === 'star') {
                playCatchStar()
              } else {
                playCatchGood()
              }
              g.popups.push({
                x: it.x,
                y: catchY - 12,
                text: `+${it.points}`,
                color: it.kind === 'star' ? '#fde047' : '#a7f3d0',
                age: 0,
                maxAge: 0.75,
              })
              if (g.score > g.highScore) {
                g.highScore = g.score
                writeStorage(HIGH_SCORE_KEY, g.highScore)
                if (!g.celebratedRecord) {
                  g.celebratedRecord = true
                  if (!reducedMotion) {
                    confetti({ particleCount: 55, spread: 65, origin: { y: 0.6 } })
                  }
                }
              }
            }
            hudChanged = true
            continue
          }

          // Missed off bottom
          if (it.y > GAME_H + 26) {
            g.items.splice(i, 1)
          }
        }

        for (let i = g.popups.length - 1; i >= 0; i -= 1) {
          const p = g.popups[i]
          p.age += dt
          p.y -= 36 * dt
          if (p.age >= p.maxAge) g.popups.splice(i, 1)
        }

        if (hudChanged) {
          syncHud()
        }
        drawScene()
      }

      rafRef.current = window.requestAnimationFrame(step)
    }

    drawScene()
    rafRef.current = window.requestAnimationFrame(step)
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }
  }, [isVisible, playCatchCoal, playCatchGood, playCatchStar, playGameOver, reducedMotion, syncHud])

  const updatePointerTarget = (clientX) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * GAME_W
    gameRef.current.pointerX = x
  }

  return (
    <section className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gradient-festive sm:text-5xl">
          Catch the Gifts
        </h1>
        <p className="mt-1 text-sm text-slate-300">
          Catch presents (+10 / +15) and golden stars (+30), and dodge fiery lumps of coal!
        </p>
      </div>

      {/* Live HUD */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <GlassCard className="px-4 py-3 text-center">
          <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">Score</p>
          <p className="font-display text-3xl font-bold text-amber-200 tabular-nums">{hud.score}</p>
        </GlassCard>
        <GlassCard className="px-4 py-3 text-center">
          <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">High Score</p>
          <p className="font-display text-3xl font-bold text-icy-cyan tabular-nums">{hud.highScore}</p>
        </GlassCard>
        <GlassCard className="px-4 py-3 text-center">
          <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">Level</p>
          <p className="font-display text-3xl font-bold text-emerald-300 tabular-nums">{hud.level}</p>
        </GlassCard>
        <GlassCard className="px-4 py-3 text-center">
          <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">Lives</p>
          <p className="font-display text-3xl font-bold text-rose-300">
            {'❤'.repeat(Math.max(0, hud.lives)) || '0'}
          </p>
        </GlassCard>
      </div>

      {/* Game Viewport */}
      <GlassCard className="relative overflow-hidden p-3 sm:p-4">
        <div className="relative overflow-hidden rounded-2xl border border-white/10">
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              if (gameRef.current.status === 'playing') {
                e.currentTarget.setPointerCapture?.(e.pointerId)
                updatePointerTarget(e.clientX)
              }
            }}
            onPointerMove={(e) => {
              if (e.buttons > 0 && gameRef.current.status === 'playing') {
                updatePointerTarget(e.clientX)
              }
            }}
            onPointerUp={() => {
              gameRef.current.pointerX = null
            }}
            className="block h-auto w-full touch-none select-none"
            aria-label="Catch the Gifts game canvas"
          />

          {/* Overlay for Idle / Paused / Game Over */}
          {hud.status !== 'playing' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#050918]/78 p-6 text-center backdrop-blur-sm">
              {hud.status === 'idle' && (
                <>
                  <h2 className="text-4xl font-bold text-amber-200 sm:text-5xl">Ready to Ride?</h2>
                  <p className="mt-2 max-w-md text-sm text-slate-200">
                    Use <kbd className="rounded bg-white/15 px-1.5 py-0.5 text-xs">←</kbd>{' '}
                    <kbd className="rounded bg-white/15 px-1.5 py-0.5 text-xs">→</kbd> or{' '}
                    <kbd className="rounded bg-white/15 px-1.5 py-0.5 text-xs">A</kbd>{' '}
                    <kbd className="rounded bg-white/15 px-1.5 py-0.5 text-xs">D</kbd>, drag on the
                    canvas, or tap the buttons below on mobile.
                  </p>
                  <button
                    type="button"
                    onClick={startGame}
                    className="mt-5 rounded-xl bg-gradient-to-r from-crimson to-candy-pink px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-crimson/35 transition hover:brightness-110"
                  >
                    Start Game
                  </button>
                </>
              )}

              {hud.status === 'paused' && (
                <>
                  <h2 className="text-4xl font-bold text-icy-cyan">Game Paused</h2>
                  <div className="mt-4 flex gap-3">
                    <button
                      type="button"
                      onClick={togglePause}
                      className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                    >
                      Resume
                    </button>
                    <button
                      type="button"
                      onClick={startGame}
                      className="rounded-xl border border-white/20 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                    >
                      Restart
                    </button>
                  </div>
                </>
              )}

              {hud.status === 'gameover' && (
                <>
                  <h2 className="text-4xl font-bold text-gradient-festive sm:text-5xl">
                    Sleigh Run Complete!
                  </h2>
                  <p className="mt-2 text-lg font-semibold text-white">
                    Final Score: <span className="text-amber-200">{hud.score}</span>
                  </p>
                  {hud.newRecord && (
                    <p className="mt-1 text-sm font-semibold text-emerald-300">
                      New Personal High Score!
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={startGame}
                    className="mt-5 rounded-xl bg-gradient-to-r from-crimson to-candy-pink px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-crimson/35 transition hover:brightness-110"
                  >
                    Play Again
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Touch & Pause Controls */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button
              type="button"
              onPointerDown={() => {
                gameRef.current.keys.left = true
              }}
              onPointerUp={() => {
                gameRef.current.keys.left = false
              }}
              onPointerLeave={() => {
                gameRef.current.keys.left = false
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') gameRef.current.keys.left = true
              }}
              onKeyUp={() => {
                gameRef.current.keys.left = false
              }}
              className="rounded-xl border border-white/15 bg-white/8 px-5 py-2.5 text-sm font-semibold text-white active:bg-icy-cyan/25"
            >
              ← Move Left
            </button>
            <button
              type="button"
              onPointerDown={() => {
                gameRef.current.keys.right = true
              }}
              onPointerUp={() => {
                gameRef.current.keys.right = false
              }}
              onPointerLeave={() => {
                gameRef.current.keys.right = false
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') gameRef.current.keys.right = true
              }}
              onKeyUp={() => {
                gameRef.current.keys.right = false
              }}
              className="rounded-xl border border-white/15 bg-white/8 px-5 py-2.5 text-sm font-semibold text-white active:bg-icy-cyan/25"
            >
              Move Right →
            </button>
          </div>

          <div className="flex gap-2">
            {(hud.status === 'playing' || hud.status === 'paused') && (
              <button
                type="button"
                onClick={togglePause}
                className="rounded-xl border border-gold/40 bg-gold/15 px-4 py-2 text-xs font-semibold text-amber-200 transition hover:bg-gold/25"
              >
                {hud.status === 'paused' ? 'Resume (P)' : 'Pause (P)'}
              </button>
            )}
            {hud.status === 'playing' && (
              <button
                type="button"
                onClick={startGame}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/12"
              >
                Restart
              </button>
            )}
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
