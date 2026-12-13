import { useEffect, useRef } from 'react'
import { usePageVisibility } from '../../hooks/usePageVisibility'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const SPARKLE_COLORS = ['#fbbf24', '#38bdf8', '#f472b6', '#fde68a', '#a855f7']

function createSnowflake(width, height, layer, randomY = true) {
  // layer: 0 = far, 1 = mid, 2 = near
  const radiusByLayer = [1.2, 2.1, 3.1]
  const speedByLayer = [22, 42, 68]
  const alphaByLayer = [0.32, 0.58, 0.85]

  const baseRadius = radiusByLayer[layer]
  const baseSpeed = speedByLayer[layer]

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -10 - Math.random() * 20,
    radius: baseRadius + Math.random() * 0.9,
    speedY: baseSpeed + Math.random() * 14,
    driftAmp: 8 + layer * 8 + Math.random() * 6,
    driftFreq: 0.6 + Math.random() * 0.8,
    phase: Math.random() * Math.PI * 2,
    alpha: alphaByLayer[layer],
    layer,
  }
}

export function SnowAndSparkleCanvas() {
  const canvasRef = useRef(null)
  const snowRef = useRef([])
  const sparklesRef = useRef([])
  const rafRef = useRef(null)
  const lastTimeRef = useRef(0)
  const elapsedRef = useRef(0)
  const sizeRef = useRef({ width: 0, height: 0, isMobile: false })
  const lastSpawnRef = useRef({ time: 0, x: -999, y: -999 })

  const reducedMotion = useReducedMotion()
  const isVisible = usePageVisibility()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const isFinePointer = window.matchMedia
      ? window.matchMedia('(pointer: fine)').matches
      : false

    const initParticles = (width, height, isMobile) => {
      const snowCount = isMobile ? 50 : 120
      const list = []
      for (let i = 0; i < snowCount; i += 1) {
        const layer = i % 3 === 0 ? 2 : i % 2 === 0 ? 1 : 0
        list.push(createSnowflake(width, height, layer, true))
      }
      snowRef.current = list
      sparklesRef.current = []
    }

    const handleResize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      const isMobile = width < 768
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const prevMobile = sizeRef.current.isMobile
      sizeRef.current = { width, height, isMobile }

      if (snowRef.current.length === 0 || prevMobile !== isMobile) {
        initParticles(width, height, isMobile)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize, { passive: true })

    const drawStaticFrame = () => {
      const { width, height } = sizeRef.current
      ctx.clearRect(0, 0, width, height)
      const flakes = snowRef.current
      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i]
        ctx.globalAlpha = f.alpha
        ctx.fillStyle = '#e2f1ff'
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    if (reducedMotion) {
      drawStaticFrame()
      return () => {
        window.removeEventListener('resize', handleResize)
      }
    }

    const handlePointerMove = (event) => {
      if (!isFinePointer || sizeRef.current.isMobile) return
      const now = performance.now()
      const dx = event.clientX - lastSpawnRef.current.x
      const dy = event.clientY - lastSpawnRef.current.y
      if (now - lastSpawnRef.current.time < 24 && dx * dx + dy * dy < 144) return

      lastSpawnRef.current = { time: now, x: event.clientX, y: event.clientY }

      // Keep total particles (120 snow + max 30 sparkles) <= 150 on desktop
      const maxSparkles = 30
      const sparkles = sparklesRef.current
      if (sparkles.length >= maxSparkles) {
        sparkles.shift()
      }

      sparkles.push({
        x: event.clientX + (Math.random() - 0.5) * 8,
        y: event.clientY + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 32,
        vy: -14 - Math.random() * 26,
        size: 2.6 + Math.random() * 2.8,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.35,
        color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
      })
    }

    if (isFinePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
    }

    if (!isVisible) {
      return () => {
        window.removeEventListener('resize', handleResize)
        if (isFinePointer) {
          window.removeEventListener('pointermove', handlePointerMove)
        }
      }
    }

    lastTimeRef.current = performance.now()

    const renderFrame = (now) => {
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05)
      lastTimeRef.current = now
      elapsedRef.current += dt

      const { width, height } = sizeRef.current
      ctx.clearRect(0, 0, width, height)

      // 1. Update & draw parallax snowflakes
      const flakes = snowRef.current
      const t = elapsedRef.current
      ctx.fillStyle = '#e8f4ff'

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i]
        f.y += f.speedY * dt
        const swayX = Math.sin(t * f.driftFreq + f.phase) * f.driftAmp * dt
        f.x += swayX

        if (f.y > height + 12) {
          f.y = -10
          f.x = Math.random() * width
        }
        if (f.x > width + 12) f.x = -10
        else if (f.x < -12) f.x = width + 10

        ctx.globalAlpha = f.alpha
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      // 2. Update & draw desktop cursor sparkles
      const sparkles = sparklesRef.current
      for (let i = sparkles.length - 1; i >= 0; i -= 1) {
        const s = sparkles[i]
        s.life += dt
        if (s.life >= s.maxLife) {
          sparkles.splice(i, 1)
          continue
        }
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.vy += 40 * dt // gentle gravity

        const progress = s.life / s.maxLife
        const alpha = (1 - progress) * 0.95
        const r = s.size * (1 - progress * 0.45)

        ctx.globalAlpha = alpha
        ctx.fillStyle = s.color
        ctx.beginPath()
        // 4-point star sparkle
        ctx.moveTo(s.x, s.y - r * 1.4)
        ctx.lineTo(s.x + r * 0.45, s.y - r * 0.45)
        ctx.lineTo(s.x + r * 1.4, s.y)
        ctx.lineTo(s.x + r * 0.45, s.y + r * 0.45)
        ctx.lineTo(s.x, s.y + r * 1.4)
        ctx.lineTo(s.x - r * 0.45, s.y + r * 0.45)
        ctx.lineTo(s.x - r * 1.4, s.y)
        ctx.lineTo(s.x - r * 0.45, s.y - r * 0.45)
        ctx.closePath()
        ctx.fill()
      }

      ctx.globalAlpha = 1
      rafRef.current = window.requestAnimationFrame(renderFrame)
    }

    rafRef.current = window.requestAnimationFrame(renderFrame)

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      window.removeEventListener('resize', handleResize)
      if (isFinePointer) {
        window.removeEventListener('pointermove', handlePointerMove)
      }
    }
  }, [isVisible, reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-30"
      aria-hidden="true"
    />
  )
}
