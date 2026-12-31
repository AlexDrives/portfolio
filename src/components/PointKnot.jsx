import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

const TAU = 2 * Math.PI
const { sin, cos, hypot } = Math

// Sample a tube around a trefoil. Its normal frame follows the tangent,
// so each cross-section stays circular as the curve turns.
function knot(compact) {
  const rings = compact ? 130 : 360
  const samples = compact ? 20 : 52
  const points = []
  for (let i = 0; i < rings; i++) {
    const t = TAU * i / rings
    const x = sin(t) + 2 * sin(2*t)
    const y = cos(t) - 2 * cos(2*t)
    const z = -sin(3*t)
    const dx = cos(t) + 4 * cos(2*t)
    const dy = -sin(t) + 4 * sin(2*t)
    const dz = -3 * cos(3*t)
    const d = hypot(dx, dy)
    const length = hypot(d, dz)
    for (let j = 0; j < samples; j++) {
      const a = TAU * j / samples
      const nx = (-dy * cos(a) - dx * dz / length * sin(a)) / d
      const ny = (dx * cos(a) - dy * dz / length * sin(a)) / d
      const nz = d / length * sin(a)
      const r = .77
      points.push({ x: x + r * nx, y: y + r * ny, z: z + r * nz, nx, ny, nz, tint: .5 + .5 * cos(t + .7) })
    }
  }
  return points
}

export default function PointKnot() {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let compact = canvas.clientWidth < 200
    let points = knot(compact)
    // Reuse eight depth bands per color instead of painting every dot separately.
    const bands = Array.from({ length: 128 }, () => [])
    const palette = Array.from({ length: 16 }, (_, i) =>
      'rgb(' + (15 - i) + ',' + (36 + 7 * i) + ',' + (66 + 5 * i) + ')')
    let frame, last = 0, elapsed = 0, visible = false
    let targetX = 0, targetY = 0, curX = 0, curY = 0

    const onPointerMove = (e) => {
      if (compact) return
      targetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 0.28
      targetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 0.22
    }
    const onPointerLeave = () => { targetX = 0; targetY = 0 }

    function draw() {
      const size = canvas.width
      const k = size / 8.65
      curX += (targetX - curX) * 0.05
      curY += (targetY - curY) * 0.05
      const a = .08 + .28 * sin(elapsed * .34) + curX
      const b = -.06 + .25 * cos(elapsed * .39) - curY
      const c = -.27 + .22 * sin(elapsed * .21)
      const ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b), cc = cos(c), sc = sin(c)
      ctx.clearRect(0, 0, size, size)
      for (const p of points) {
        const x = ca*p.x - sa*p.z
        const z = sa*p.x + ca*p.z
        const y = cb*p.y - sb*z
        const depth = sb*p.y + cb*z
        const nz = sb*p.ny + cb*(sa*p.nx + ca*p.nz)
        const scale = k * (1 + .035 * depth)
        const u = size * .5 + scale * (cc*x - sc*y)
        const v = size * .5 + scale * (sc*x + cc*y - .23)
        const r = k * (compact ? 2.7 : 1) * (.015 + .0026*depth + .003*nz)
        const alpha = (.62 + .12*depth) * (nz < 0 ? .35 : 1)
        const band = Math.max(0, Math.min(7, Math.floor(alpha * 8)))
        bands[band * 16 + Math.round(15 * p.tint)].push(u, v, r)
      }
      bands.forEach((dots, i) => {
        if (!dots.length) return
        ctx.fillStyle = palette[i % 16]
        ctx.globalAlpha = (Math.floor(i / 16) + .5) / 8
        ctx.beginPath()
        for (let j = 0; j < dots.length; j += 3) {
          ctx.moveTo(dots[j] + dots[j+2], dots[j+1])
          ctx.arc(dots[j], dots[j+1], dots[j+2], 0, TAU)
        }
        ctx.fill()
        dots.length = 0
      })
    }
    function tick(now) {
      if (now - last >= 1000 / (compact ? 16 : 24)) {
        elapsed += Math.min(now - last, 65) / 1000
        last = now
        draw()
      }
      frame = requestAnimationFrame(tick)
    }
    const resize = new ResizeObserver(() => {
      if (compact !== (canvas.clientWidth < 200)) {
        compact = canvas.clientWidth < 200
        points = knot(compact)
      }
      const size = Math.min(1320, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)))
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
