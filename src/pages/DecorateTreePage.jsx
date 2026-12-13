import confetti from 'canvas-confetti'
import { useEffect, useMemo, useRef, useState } from 'react'
import { OrnamentSvg } from '../components/tree/OrnamentSvg'
import { GlassCard } from '../components/ui/GlassCard'
import { DEFAULT_TREE_ORNAMENTS, ORNAMENT_ITEMS } from '../data/ornamentsData'
import { usePageVisibility } from '../hooks/usePageVisibility'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useSound } from '../hooks/useSound'
import { exportTreeToPng } from '../utils/canvasExport'
import { readStorage, writeStorage } from '../utils/storage'

const STORAGE_KEY = 'tree_state_v1'

const TREE_LIGHTS = [
  { x: 175, y: 156, c: '#e11d48', d: '0s' },
  { x: 210, y: 168, c: '#fbbf24', d: '0.3s' },
  { x: 245, y: 155, c: '#38bdf8', d: '0.6s' },
  { x: 146, y: 245, c: '#f472b6', d: '0.9s' },
  { x: 185, y: 261, c: '#a855f7', d: '0.2s' },
  { x: 232, y: 263, c: '#10b981', d: '0.5s' },
  { x: 274, y: 245, c: '#fbbf24', d: '0.8s' },
  { x: 118, y: 335, c: '#38bdf8', d: '0.4s' },
  { x: 168, y: 355, c: '#e11d48', d: '0.7s' },
  { x: 222, y: 363, c: '#f472b6', d: '1.0s' },
  { x: 274, y: 350, c: '#fbbf24', d: '0.1s' },
  { x: 306, y: 332, c: '#10b981', d: '1.2s' },
]

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val))
}

function getSvgPoint(svgEl, clientX, clientY) {
  const rect = svgEl.getBoundingClientRect()
  const x = ((clientX - rect.left) / rect.width) * 420
  const y = ((clientY - rect.top) / rect.height) * 500
  return {
    x: Math.round(clamp(x, 45, 375)),
    y: Math.round(clamp(y, 32, 435)),
  }
}

export default function DecorateTreePage() {
  const saved = useMemo(
    () => readStorage(STORAGE_KEY, { ornaments: DEFAULT_TREE_ORNAMENTS, lightsOn: true }),
    []
  )

  const [ornaments, setOrnaments] = useState(saved.ornaments || DEFAULT_TREE_ORNAMENTS)
  const [lightsOn, setLightsOn] = useState(saved.lightsOn ?? true)
  const [selectedItemId, setSelectedItemId] = useState(ORNAMENT_ITEMS[0].id)
  const [draggingUid, setDraggingUid] = useState(null)
  const [savedNotice, setSavedNotice] = useState(false)

  const svgRef = useRef(null)
  const isVisible = usePageVisibility()
  const reducedMotion = useReducedMotion()
  const { playPop, playChime, playClick } = useSound()

  const itemMap = useMemo(
    () => new Map(ORNAMENT_ITEMS.map((item) => [item.id, item])),
    []
  )

  useEffect(() => {
    writeStorage(STORAGE_KEY, { ornaments, lightsOn })
  }, [ornaments, lightsOn])

  const addOrnamentAt = (itemId, x, y) => {
    const uid = `orn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setOrnaments((prev) => [...prev, { uid, itemId, x, y }])
    playPop()
  }

  const handleTreeClick = (event) => {
    if (draggingUid || !svgRef.current) return
    if (event.target.closest('[data-placed-ornament="true"]')) return
    const pt = getSvgPoint(svgRef.current, event.clientX, event.clientY)
    addOrnamentAt(selectedItemId, pt.x, pt.y)
  }

  const handleDropFromPalette = (event) => {
    event.preventDefault()
    if (!svgRef.current) return
    const itemId = event.dataTransfer.getData('text/plain') || selectedItemId
    if (!itemMap.has(itemId)) return
    const pt = getSvgPoint(svgRef.current, event.clientX, event.clientY)
    addOrnamentAt(itemId, pt.x, pt.y)
  }

  const handlePlacedPointerDown = (event, uid) => {
    event.stopPropagation()
    setDraggingUid(uid)
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }

  const handleSvgPointerMove = (event) => {
    if (!draggingUid || !svgRef.current) return
    const pt = getSvgPoint(svgRef.current, event.clientX, event.clientY)
    setOrnaments((prev) =>
      prev.map((item) => (item.uid === draggingUid ? { ...item, x: pt.x, y: pt.y } : item))
    )
  }

  const handleSvgPointerUp = () => {
    if (draggingUid) {
      setDraggingUid(null)
      playClick()
    }
  }

  const handleRemoveOrnament = (uid) => {
    setOrnaments((prev) => prev.filter((item) => item.uid !== uid))
    playClick()
  }

  const handleKeyboardAdd = () => {
    // Place gently randomized on tree boughs for keyboard users
    const y = Math.round(130 + Math.random() * 240)
    const halfSpread = ((y - 60) / 360) * 115
    const x = Math.round(210 + (Math.random() * 2 - 1) * halfSpread)
    addOrnamentAt(selectedItemId, x, y)
  }

  const handleSave = () => {
    writeStorage(STORAGE_KEY, { ornaments, lightsOn })
    setSavedNotice(true)
    playChime()
    if (!reducedMotion) {
      confetti({ particleCount: 45, spread: 60, origin: { y: 0.7 } })
    }
    window.setTimeout(() => setSavedNotice(false), 2200)
  }

  const handleDownloadPng = () => {
    playChime()
    exportTreeToPng(ornaments, lightsOn)
  }

  const lightsPaused = !isVisible || reducedMotion || !lightsOn

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gradient-festive sm:text-5xl">
          Decorate the Christmas Tree
        </h1>
        <p className="mt-2 text-sm text-slate-300 sm:text-base">
          Drag ornaments onto the tree, or click an ornament below and tap anywhere on the boughs.
          Click a placed ornament&apos;s remove key or double-click to remove it.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Interactive Tree Canvas */}
        <GlassCard className="flex flex-col items-center justify-between p-4 sm:p-6">
          <div className="mb-3 flex w-full flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
            <span>{ornaments.length} ornaments placed</span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setLightsOn((prev) => !prev)
                  playClick()
                }}
                aria-pressed={lightsOn}
                className={`rounded-xl border px-3 py-1.5 font-semibold transition ${
                  lightsOn
                    ? 'border-gold/50 bg-gold/15 text-amber-200'
                    : 'border-white/15 bg-white/5 text-slate-300'
                }`}
              >
                {lightsOn ? '✨ Lights: On' : '💡 Lights: Off'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setOrnaments((prev) => prev.slice(0, -1))
                  playClick()
                }}
                disabled={ornaments.length === 0}
                className="rounded-xl border border-white/15 bg-white/6 px-3 py-1.5 font-semibold text-slate-200 transition hover:bg-white/12 disabled:opacity-40"
              >
                Undo
              </button>
              <button
                type="button"
                onClick={() => {
                  setOrnaments([])
                  playClick()
                }}
                disabled={ornaments.length === 0}
                className="rounded-xl border border-crimson/35 bg-crimson/12 px-3 py-1.5 font-semibold text-rose-200 transition hover:bg-crimson/20 disabled:opacity-40"
              >
                Clear
              </button>
            </div>
          </div>

          <div
            className={`relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#070d22] via-[#0d1738] to-[#15244d] ${
              lightsPaused ? 'paused-animations' : ''
            }`}
          >
            <svg
              ref={svgRef}
              viewBox="0 0 420 500"
              onClick={handleTreeClick}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDropFromPalette}
              onPointerMove={handleSvgPointerMove}
              onPointerUp={handleSvgPointerUp}
              onPointerCancel={handleSvgPointerUp}
              className="block h-auto w-full touch-none select-none"
              role="img"
              aria-label="Interactive Christmas tree decorating canvas"
            >
              {/* Stars */}
              {[
                [45, 42], [95, 76], [150, 32], [290, 48], [355, 72], [385, 36], [62, 165], [362, 188],
              ].map(([sx, sy], i) => (
                <circle key={i} cx={sx} cy={sy} r="1.6" fill="#fef9c3" opacity="0.65" />
              ))}

              {/* Snow mound */}
              <ellipse cx="210" cy="488" rx="220" ry="45" fill="#e2e8f0" />

              {/* Trunk and festive pot */}
              <rect x="190" y="405" width="40" height="56" rx="3" fill="#78350f" />
              <rect x="174" y="444" width="72" height="28" rx="4" fill="#9f1239" />

              {/* Evergreen layers */}
              <polygon points="210,48 142,158 278,158" fill="#065f46" />
              <polygon points="210,112 112,250 308,250" fill="#047857" />
              <polygon points="210,184 84,338 336,338" fill="#059669" />
              <polygon points="210,260 62,418 358,418" fill="#047857" />

              {/* Garland wire */}
              {lightsOn && (
                <g fill="none" stroke="rgba(253, 224, 71, 0.45)" strokeWidth="2">
                  <path d="M158,145 Q210,172 262,145" />
                  <path d="M124,232 Q210,270 296,232" />
                  <path d="M96,322 Q210,366 324,322" />
                </g>
              )}

              {/* Twinkling garland lights */}
              {lightsOn &&
                TREE_LIGHTS.map((b, idx) => (
                  <circle
                    key={idx}
                    cx={b.x}
                    cy={b.y}
                    r="4.2"
                    fill={b.c}
                    className={lightsPaused ? '' : 'animate-bulb'}
                    style={{ animationDelay: b.d, transformOrigin: `${b.x}px ${b.y}px` }}
                  />
                ))}

              {/* Placed ornaments */}
              {ornaments.map((placed) => {
                const def = itemMap.get(placed.itemId)
                if (!def) return null
                return (
                  <g
                    key={placed.uid}
                    data-placed-ornament="true"
                    transform={`translate(${placed.x}, ${placed.y})`}
                    onPointerDown={(e) => handlePlacedPointerDown(e, placed.uid)}
                    onDoubleClick={(e) => {
                      e.stopPropagation()
                      handleRemoveOrnament(placed.uid)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Delete' || e.key === 'Backspace') {
                        e.preventDefault()
                        handleRemoveOrnament(placed.uid)
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`${def.name} on tree. Drag to move or press Delete to remove.`}
                    className="cursor-grab active:cursor-grabbing focus:outline-none"
                  >
                    <OrnamentSvg item={def} size={30} />
                  </g>
                )
              })}
            </svg>
          </div>
        </GlassCard>

        {/* Ornament Palette & Export Controls */}
        <GlassCard className="flex flex-col justify-between gap-6 p-5 sm:p-6">
          <div>
            <h2 className="text-3xl font-bold text-amber-200">Ornament Box</h2>
            <p className="mt-1 text-xs text-slate-300">
              Drag any item onto the tree, or select one and tap the boughs.
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {ORNAMENT_ITEMS.map((item) => {
                const isSelected = item.id === selectedItemId
                return (
                  <button
                    key={item.id}
                    type="button"
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', item.id)
                      setSelectedItemId(item.id)
                    }}
                    onClick={() => {
                      setSelectedItemId(item.id)
                      playClick()
                    }}
                    aria-pressed={isSelected}
                    className={`flex flex-col items-center gap-1.5 rounded-xl border p-2.5 text-center transition ${
                      isSelected
                        ? 'border-icy-cyan/70 bg-icy-cyan/15 shadow-sm shadow-icy-cyan/20'
                        : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10'
                    }`}
                  >
                    <OrnamentSvg item={item} size={30} />
                    <span className="text-[11px] leading-tight font-medium text-slate-200">
                      {item.name}
                    </span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={handleKeyboardAdd}
              className="mt-4 w-full rounded-xl border border-emerald-festive/40 bg-emerald-festive/15 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-festive/25"
            >
              + Place Selected Ornament on Tree
            </button>
          </div>

          <div className="space-y-2.5 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={handleSave}
              className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/50 transition hover:brightness-110"
            >
              {savedNotice ? '✓ Tree Saved Locally!' : 'Save Tree'}
            </button>

            <button
              type="button"
              onClick={handleDownloadPng}
              className="w-full rounded-xl bg-gradient-to-r from-crimson to-candy-pink px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-crimson/30 transition hover:brightness-110"
            >
              Download Tree as PNG
            </button>

            <button
              type="button"
              onClick={() => {
                setOrnaments(DEFAULT_TREE_ORNAMENTS)
                setLightsOn(true)
                playClick()
              }}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              Restore Classic Starter Tree
            </button>
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
