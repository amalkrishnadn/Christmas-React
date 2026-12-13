import { ORNAMENT_ITEMS } from '../data/ornamentsData'

function triggerCanvasDownload(canvas, filename) {
  const link = document.createElement('a')
  link.download = filename
  link.href = canvas.toDataURL('image/png')
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

function drawStar(ctx, cx, cy, spikes, outerR, innerR, fillStyle) {
  let rot = (Math.PI / 2) * 3
  const step = Math.PI / spikes
  ctx.beginPath()
  ctx.moveTo(cx, cy - outerR)
  for (let i = 0; i < spikes; i += 1) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR)
    rot += step
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR)
    rot += step
  }
  ctx.closePath()
  ctx.fillStyle = fillStyle
  ctx.fill()
}

function drawOrnamentCanvas(ctx, item, x, y, scale = 1) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)

  if (item.kind === 'bauble') {
    ctx.fillStyle = '#94a3b8'
    ctx.fillRect(-3, -15, 6, 4)
    ctx.beginPath()
    ctx.arc(0, 0, 12, 0, Math.PI * 2)
    ctx.fillStyle = item.color
    ctx.fill()
    ctx.beginPath()
    ctx.arc(-4, -4, 3.5, 0, Math.PI * 2)
    ctx.fillStyle = item.accent
    ctx.globalAlpha = 0.75
    ctx.fill()
  } else if (item.kind === 'candy') {
    ctx.lineCap = 'round'
    ctx.lineWidth = 6
    ctx.strokeStyle = '#ffffff'
    ctx.beginPath()
    ctx.moveTo(-4, 12)
    ctx.lineTo(-4, -5)
    ctx.arc(2, -5, 6, Math.PI, 0, false)
    ctx.stroke()

    ctx.setLineDash([4, 4])
    ctx.strokeStyle = '#ef4444'
    ctx.stroke()
    ctx.setLineDash([])
  } else if (item.kind === 'bell') {
    ctx.fillStyle = item.color
    ctx.beginPath()
    ctx.moveTo(-10, 7)
    ctx.quadraticCurveTo(-8, -10, 0, -11)
    ctx.quadraticCurveTo(8, -10, 10, 7)
    ctx.closePath()
    ctx.fill()
    ctx.beginPath()
    ctx.arc(0, 10, 3.2, 0, Math.PI * 2)
    ctx.fillStyle = '#f59e0b'
    ctx.fill()
  } else if (item.kind === 'snowflake') {
    ctx.strokeStyle = item.accent
    ctx.lineWidth = 2.4
    ctx.lineCap = 'round'
    for (let i = 0; i < 3; i += 1) {
      const a = (i * Math.PI) / 3
      ctx.beginPath()
      ctx.moveTo(Math.cos(a) * -12, Math.sin(a) * -12)
      ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.arc(0, 0, 3.5, 0, Math.PI * 2)
    ctx.fillStyle = item.color
    ctx.fill()
  } else if (item.kind === 'light') {
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 18)
    glow.addColorStop(0, 'rgba(253, 224, 71, 0.85)')
    glow.addColorStop(1, 'rgba(253, 224, 71, 0)')
    ctx.fillStyle = glow
    ctx.beginPath()
    ctx.arc(0, 0, 18, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#fef08a'
    ctx.beginPath()
    ctx.ellipse(0, 0, 5.5, 8, 0, 0, Math.PI * 2)
    ctx.fill()
  } else if (item.kind === 'star') {
    const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 28)
    glow.addColorStop(0, 'rgba(251, 191, 36, 0.65)')
    glow.addColorStop(1, 'rgba(251, 191, 36, 0)')
    ctx.fillStyle = glow
    ctx.beginPath()
    ctx.arc(0, 0, 28, 0, Math.PI * 2)
    ctx.fill()
    drawStar(ctx, 0, 0, 5, 18, 8, '#fbbf24')
  }

  ctx.restore()
}

export function exportTreeToPng(ornaments, lightsOn) {
  const scale = 2
  const width = 420
  const height = 500
  const canvas = document.createElement('canvas')
  canvas.width = width * scale
  canvas.height = height * scale
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  ctx.scale(scale, scale)

  // Midnight sky backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, height)
  bg.addColorStop(0, '#060a18')
  bg.addColorStop(0.6, '#0d1633')
  bg.addColorStop(1, '#16244f')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, width, height)

  // Subtle stars
  ctx.fillStyle = '#fef9c3'
  const starPts = [
    [45, 42], [95, 76], [150, 32], [290, 48], [355, 72], [385, 36], [62, 165], [362, 188],
  ]
  starPts.forEach(([sx, sy]) => {
    ctx.globalAlpha = 0.65
    ctx.beginPath()
    ctx.arc(sx, sy, 1.6, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.globalAlpha = 1

  // Snowy ground
  ctx.fillStyle = '#e2e8f0'
  ctx.beginPath()
  ctx.ellipse(210, 488, 220, 45, 0, 0, Math.PI * 2)
  ctx.fill()

  // Trunk & pot
  ctx.fillStyle = '#78350f'
  ctx.fillRect(190, 405, 40, 56)
  ctx.fillStyle = '#9f1239'
  ctx.fillRect(174, 444, 72, 28)

  // Tree layers
  const layers = [
    { pts: [[210, 48], [142, 158], [278, 158]], color: '#065f46' },
    { pts: [[210, 112], [112, 250], [308, 250]], color: '#047857' },
    { pts: [[210, 184], [84, 338], [336, 338]], color: '#059669' },
    { pts: [[210, 260], [62, 418], [358, 418]], color: '#047857' },
  ]
  layers.forEach(({ pts, color }) => {
    ctx.beginPath()
    ctx.moveTo(pts[0][0], pts[0][1])
    ctx.lineTo(pts[1][0], pts[1][1])
    ctx.lineTo(pts[2][0], pts[2][1])
    ctx.closePath()
    ctx.fillStyle = color
    ctx.fill()
  })

  // Garland string lights
  if (lightsOn) {
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)'
    ctx.lineWidth = 2
    const garlands = [
      [158, 145, 210, 172, 262, 145],
      [124, 232, 210, 270, 296, 232],
      [96, 322, 210, 366, 324, 322],
    ]
    garlands.forEach(([x1, y1, cx, cy, x2, y2]) => {
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.quadraticCurveTo(cx, cy, x2, y2)
      ctx.stroke()
    })
  }

  // Placed ornaments
  const itemMap = new Map(ORNAMENT_ITEMS.map((i) => [i.id, i]))
  ornaments.forEach((placed) => {
    const def = itemMap.get(placed.itemId)
    if (def) {
      drawOrnamentCanvas(ctx, def, placed.x, placed.y, 1)
    }
  })

  // Signature watermark
  ctx.font = 'bold 14px Georgia, serif'
  ctx.fillStyle = 'rgba(254, 240, 138, 0.85)'
  ctx.textAlign = 'center'
  ctx.fillText('Winter Wonderland', 210, 492)

  triggerCanvasDownload(canvas, 'winter-wonderland-tree.png')
}

export function exportWishCardToPng({ theme, recipient, message, sender }) {
  const width = 900
  const height = 560
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Theme background
  const bg = ctx.createLinearGradient(0, 0, width, height)
  bg.addColorStop(0, theme.canvasBg[0])
  bg.addColorStop(1, theme.canvasBg[1])
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, width, height)

  // Decorative stars/snowflakes
  ctx.fillStyle = theme.accent
  for (let i = 0; i < 28; i += 1) {
    ctx.globalAlpha = 0.2 + ((i % 5) * 0.12)
    const sx = (i * 137) % width
    const sy = (i * 89) % height
    ctx.beginPath()
    ctx.arc(sx, sy, 1.5 + (i % 3), 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1

  // Border frame
  ctx.strokeStyle = theme.border
  ctx.lineWidth = 4
  ctx.strokeRect(24, 24, width - 48, height - 48)

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)'
  ctx.lineWidth = 1.5
  ctx.strokeRect(36, 36, width - 72, height - 72)

  // Corner stars
  drawStar(ctx, 64, 64, 5, 14, 6, theme.accent)
  drawStar(ctx, width - 64, 64, 5, 14, 6, theme.accent)

  // Title
  ctx.textAlign = 'center'
  ctx.fillStyle = theme.accent
  ctx.font = 'bold 46px Georgia, serif'
  ctx.fillText(theme.heading, width / 2, 118)

  // Recipient
  ctx.fillStyle = '#f8fafc'
  ctx.font = '600 24px sans-serif'
  ctx.fillText(`Dear ${recipient.trim() || 'Friend'},`, width / 2, 178)

  // Wrapped message
  ctx.fillStyle = '#e2e8f0'
  ctx.font = '22px sans-serif'
  const words = (message.trim() || 'Wishing you warmth, joy, and a magical holiday season!').split(/\s+/)
  const lines = []
  let current = ''
  words.forEach((word) => {
    const test = current ? `${current} ${word}` : word
    if (ctx.measureText(test).width > width - 180) {
      lines.push(current)
      current = word
    } else {
      current = test
    }
  })
  if (current) lines.push(current)

  const lineHeight = 36
  const startY = 240
  lines.slice(0, 5).forEach((line, idx) => {
    ctx.fillText(line, width / 2, startY + idx * lineHeight)
  })

  // Sender
  ctx.fillStyle = theme.accent
  ctx.font = 'italic 600 24px Georgia, serif'
  ctx.fillText(`With love, ${sender.trim() || 'Santa’s Helper'}`, width / 2, height - 92)

  ctx.fillStyle = 'rgba(226, 232, 240, 0.65)'
  ctx.font = '14px sans-serif'
  ctx.fillText('Created at Winter Wonderland', width / 2, height - 54)

  triggerCanvasDownload(canvas, 'winter-wonderland-wish-card.png')
}
