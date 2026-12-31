import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

const TAU = 2 * Math.PI
const { sin, cos, hypot } = Math

// Sample a smooth procedural trefoil-tube manifold with surface normals
// and key curvature anchors for subtle SE(3) spatial instrumentation.
function buildManifold(compact) {
  const rings = compact ? 120 : 320
  const samples = compact ? 18 : 48
  const points = []
  const anchors = []

  for (let i = 0; i < rings; i++) {
    const t = (TAU * i) / rings
    const x = sin(t) + 2 * sin(2 * t)
    const y = cos(t) - 2 * cos(2 * t)
    const z = -sin(3 * t)
    const dx = cos(t) + 4 * cos(2 * t)
    const dy = -sin(t) + 4 * sin(2 * t)
    const dz = -3 * cos(3 * t)
    const d = hypot(dx, dy)
    const length = hypot(d, dz)

    if (!compact && i % 53 === 0) {
      anchors.push({ x, y, z })
    }

    for (let j = 0; j < samples; j++) {
      const a = (TAU * j) / samples
      const nx = (-dy * cos(a) - (dx * dz / length) * sin(a)) / d
      const ny = (dx * cos(a) - (dy * dz / length) * sin(a)) / d
      const nz = (d / length) * sin(a)
      const r = 0.78
      points.push({
        x: x + r * nx,
        y: y + r * ny,
        z: z + r * nz,
        nx,
        ny,
        nz,
        tint: 0.5 + 0.5 * cos(t * 1.5 + 0.6),
      })
    }
  }
  return { points, anchors }
}

// Luminous dark-stage palette: midnight cobalt -> glacier cyan -> ice white
function buildPalette() {
  const stops = [
    [30, 64, 145],
    [14, 128, 178],
    [56, 189, 248],
    [103, 232, 249],
    [224, 247, 255],
  ]
  return Array.from({ length: 16 }, (_, i) => {
    const u = (i / 15) * (stops.length - 1)
    const idx = Math.min(stops.length - 2, Math.floor(u))
    const f = u - idx
    const a = stops[idx]
    const b = stops[idx + 1]
    const r = Math.round(a[0] + (b[0] - a[0]) * f)
    const g = Math.round(a[1] + (b[1] - a[1]) * f)
    const bl = Math.round(a[2] + (b[2] - a[2]) * f)
    return `rgb(${r},${g},${bl})`
  })
}

export default function PointKnot() {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let compact = canvas.clientWidth < 240
    let { points, anchors } = buildManifold(compact)
    const bands = Array.from({ length: 128 }, () => [])
    const palette = buildPalette()

    let frame = 0
    let last = 0
    let elapsed = 0
    let visible = false
    let targetPx = 0
    let targetPy = 0
    let px = 0
    let py = 0

    const onPointerMove = (e) => {
      const hero = canvas.closest('.hero')
      if (!hero) return
      const rect = hero.getBoundingClientRect()
      if (e.clientY > rect.bottom + 80) return
      targetPx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2
      targetPy = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2
    }
    const onPointerLeave = () => {
      targetPx = 0
      targetPy = 0
    }

    function project(wx, wy, wz, size, k, ca, sa, cb, sb, cc, sc) {
      const x = ca * wx - sa * wz
      const z = sa * wx + ca * wz
      const y = cb * wy - sb * z
      const depth = sb * wy + cb * z
      const scale = k * (1 + 0.042 * depth)
      return {
        u: size * 0.5 + scale * (cc * x - sc * y),
        v: size * 0.5 + scale * (sc * x + cc * y - 0.08),
        depth,
        scale,
      }
    }

    function draw() {
      const size = canvas.width
      const k = size / 8.55

      px += (targetPx - px) * 0.06
      py += (targetPy - py) * 0.06

      const a = 0.14 + 0.34 * sin(elapsed * 0.32) + px * 0.36
      const b = -0.1 + 0.26 * cos(elapsed * 0.37) - py * 0.28
      const c = -0.22 + 0.2 * sin(elapsed * 0.19)
      const ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b), cc = cos(c), sc = sin(c)

      ctx.clearRect(0, 0, size, size)

      // 1. Subtle geodesic equatorial reference ring (precision spatial frame)
      if (!compact) {
        ctx.save()
        ctx.strokeStyle = 'rgba(103, 232, 249, 0.13)'
        ctx.lineWidth = Math.max(1, size * 0.0011)
        ctx.beginPath()
        const ringR = 3.85
        for (let i = 0; i <= 96; i++) {
          const theta = (TAU * i) / 96
          const pt = project(ringR * cos(theta), 0, ringR * sin(theta), size, k, ca, sa, cb, sb, cc, sc)
          if (i === 0) ctx.moveTo(pt.u, pt.v)
          else ctx.lineTo(pt.u, pt.v)
        }
        ctx.stroke()

        // Orthogonal secondary faint ring
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)'
        ctx.setLineDash([size * 0.004, size * 0.006])
        ctx.beginPath()
        for (let i = 0; i <= 80; i++) {
          const theta = (TAU * i) / 80
          const pt = project(0, ringR * cos(theta), ringR * sin(theta), size, k, ca, sa, cb, sb, cc, sc)
          if (i === 0) ctx.moveTo(pt.u, pt.v)
          else ctx.lineTo(pt.u, pt.v)
        }
        ctx.stroke()
        ctx.setLineDash([])

        // Subtle SE(3) central triad (X/Y/Z axes)
        const origin = project(0, 0, 0, size, k, ca, sa, cb, sb, cc, sc)
        const axes = [
          { vec: [1.35, 0, 0], color: 'rgba(251, 113, 133, 0.42)' },
          { vec: [0, 1.35, 0], color: 'rgba(52, 211, 153, 0.42)' },
          { vec: [0, 0, 1.35], color: 'rgba(56, 189, 248, 0.5)' },
        ]
        ctx.lineWidth = Math.max(1.2, size * 0.0014)
        for (const axis of axes) {
          const tip = project(axis.vec[0], axis.vec[1], axis.vec[2], size, k, ca, sa, cb, sb, cc, sc)
          ctx.strokeStyle = axis.color
          ctx.beginPath()
          ctx.moveTo(origin.u, origin.v)
          ctx.lineTo(tip.u, tip.v)
          ctx.stroke()
        }
        ctx.restore()
      }

      // 2. Depth-lit volumetric point cloud
      for (const p of points) {
        const x = ca * p.x - sa * p.z
        const z = sa * p.x + ca * p.z
        const y = cb * p.y - sb * z
        const depth = sb * p.y + cb * z
        const nx1 = ca * p.nx - sa * p.nz
        const nz1 = sa * p.nx + ca * p.nz
        const ny1 = cb * p.ny - sb * nz1
        const nz = sb * p.ny + cb * nz1

        // Directional studio key light from upper-left front
        const light = Math.max(0, -0.35 * nx1 - 0.35 * ny1 + 0.86 * nz)
        const scale = k * (1 + 0.042 * depth)
        const u = size * 0.5 + scale * (cc * x - sc * y)
        const v = size * 0.5 + scale * (sc * x + cc * y - 0.08)
        const r = k * (compact ? 2.6 : 1.05) * (0.0135 + 0.0028 * depth + 0.0042 * light)
        const alpha = Math.max(0.08, Math.min(0.98, (0.34 + 0.14 * depth + 0.44 * light) * (nz < -0.15 ? 0.32 : 1)))
        const band = Math.max(0, Math.min(7, Math.floor(alpha * 8)))
        const colorIdx = Math.max(0, Math.min(15, Math.round(15 * (0.42 * p.tint + 0.58 * light))))
        bands[band * 16 + colorIdx].push(u, v, Math.max(0.6, r))
      }

      bands.forEach((dots, i) => {
        if (!dots.length) return
        ctx.fillStyle = palette[i % 16]
        ctx.globalAlpha = (Math.floor(i / 16) + 0.55) / 8
        ctx.beginPath()
        for (let j = 0; j < dots.length; j += 3) {
          ctx.moveTo(dots[j] + dots[j + 2], dots[j + 1])
          ctx.arc(dots[j], dots[j + 1], dots[j + 2], 0, TAU)
        }
        ctx.fill()
        dots.length = 0
      })

      // 3. Subtle spatial anchor reticles on front-facing manifold ridges
      if (!compact && anchors.length) {
        ctx.save()
        ctx.globalAlpha = 0.72
        for (const an of anchors) {
          const pt = project(an.x, an.y, an.z, size, k, ca, sa, cb, sb, cc, sc)
          if (pt.depth < -0.3) continue
          const rad = Math.max(2.5, size * 0.0045)
          ctx.fillStyle = '#e0f7ff'
          ctx.beginPath()
          ctx.arc(pt.u, pt.v, rad * 0.48, 0, TAU)
          ctx.fill()
          ctx.strokeStyle = 'rgba(103, 232, 249, 0.55)'
          ctx.lineWidth = Math.max(1, size * 0.0011)
          ctx.beginPath()
          ctx.arc(pt.u, pt.v, rad * 1.65, 0, TAU)
          ctx.stroke()
        }
        ctx.restore()
      }
      ctx.globalAlpha = 1
    }

    function tick(now) {
      if (now - last >= 1000 / (compact ? 20 : 36)) {
        elapsed += Math.min(now - last, 65) / 1000
        last = now
        draw()
      }
      frame = requestAnimationFrame(tick)
    }

    const resize = new ResizeObserver(() => {
      const nextCompact = canvas.clientWidth < 240
      if (compact !== nextCompact) {
        compact = nextCompact
        const rebuilt = buildManifold(compact)
        points = rebuilt.points
        anchors = rebuilt.anchors
      }
      const size = Math.min(1440, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)))
      if (size) {
        if (size !== canvas.width) canvas.width = canvas.height = size
        draw()
      }
    })

    const sync = () => {
      cancelAnimationFrame(frame)
      if (visible && !reduced && !document.hidden) frame = requestAnimationFrame(tick)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })

    observer.observe(canvas)
    resize.observe(canvas)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)
    document.addEventListener('visibilitychange', sync)

    return () => {
      resize.disconnect()
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', sync)
      cancelAnimationFrame(frame)
    }
  }, [reduced])

  return <canvas ref={ref} width="1" height="1" className="point-knot" aria-hidden="true" />
}

