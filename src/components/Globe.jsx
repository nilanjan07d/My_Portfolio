import { useEffect, useRef } from 'react'

/* Interactive dotted globe drawn on <canvas> — stands in for the stock-video backdrop. */
export default function Globe() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

    // Fibonacci sphere
    const N = 2800
    const pts = []
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const t = golden * i
      pts.push({ x: Math.cos(t) * r, y, z: Math.sin(t) * r, hot: Math.random() < 0.014, ph: Math.random() * 6.28 })
    }
    const hotIdx = pts.map((p, i) => (p.hot ? i : -1)).filter((i) => i >= 0)

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }

    let ang = 0
    const draw = (time) => {
      ctx.clearRect(0, 0, w, h)
      const mobile = w < 760
      const R = mobile ? Math.min(w * 0.55, h * 0.36) : Math.min(h * 0.5, w * 0.3)
      const cx = mobile ? w * 0.5 : w * 0.7
      const cy = mobile ? h * 0.58 : h * 0.56

      mouse.x += (mouse.tx - mouse.x) * 0.05
      mouse.y += (mouse.ty - mouse.y) * 0.05
      if (!reduce) ang += 0.0022
      const tilt = -0.35 + mouse.y * 0.18
      const yaw = ang + mouse.x * 0.35
      const cY = Math.cos(yaw), sY = Math.sin(yaw), cX = Math.cos(tilt), sX = Math.sin(tilt)

      // atmosphere
      const g = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.35)
      g.addColorStop(0, 'rgba(134,255,92,0.0)')
      g.addColorStop(0.72, 'rgba(134,255,92,0.07)')
      g.addColorStop(1, 'rgba(134,255,92,0)')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(cx, cy, R * 1.35, 0, 6.2832)
      ctx.fill()

      // limb ring
      ctx.strokeStyle = 'rgba(134,255,92,0.16)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(cx, cy, R * 1.0, 0, 6.2832)
      ctx.stroke()
      ctx.strokeStyle = 'rgba(134,255,92,0.07)'
      ctx.beginPath()
      ctx.arc(cx, cy, R * 1.13, 0, 6.2832)
      ctx.stroke()

      const proj = new Array(N)
      for (let i = 0; i < N; i++) {
        const p = pts[i]
        let x = p.x * cY - p.z * sY
        let z = p.x * sY + p.z * cY
        let y = p.y * cX - z * sX
        z = p.y * sX + z * cX
        const persp = 1 / (1.9 - z * 0.45)
        proj[i] = { sx: cx + x * R * persp * 1.9, sy: cy + y * R * persp * 1.9, z }
      }

      // dots
      for (let i = 0; i < N; i++) {
        const q = proj[i]
        const p = pts[i]
        const depth = (q.z + 1) / 2
        if (p.hot && q.z > -0.1) {
          const pulse = 0.6 + 0.4 * Math.sin(time * 0.003 + p.ph)
          ctx.fillStyle = `rgba(134,255,92,${0.35 + depth * 0.65})`
          ctx.beginPath()
          ctx.arc(q.sx, q.sy, 1.8 + pulse * 1.4, 0, 6.2832)
          ctx.fill()
          ctx.strokeStyle = `rgba(134,255,92,${0.25 * pulse * depth})`
          ctx.beginPath()
          ctx.arc(q.sx, q.sy, 5 + pulse * 7, 0, 6.2832)
          ctx.stroke()
        } else {
          const a = 0.14 + depth * depth * 0.8
          ctx.fillStyle = `rgba(205,222,235,${a})`
          const s = 0.9 + depth * 1.1
          ctx.fillRect(q.sx - s / 2, q.sy - s / 2, s, s)
        }
      }

      // network arcs between hot nodes
      ctx.lineWidth = 1
      for (let a = 0; a < hotIdx.length; a++) {
        const A = proj[hotIdx[a]]
        if (A.z < 0) continue
        for (let b = a + 1; b < hotIdx.length; b++) {
          const B = proj[hotIdx[b]]
          if (B.z < 0) continue
          const d = Math.hypot(A.sx - B.sx, A.sy - B.sy)
          if (d < R * 0.75) {
            ctx.strokeStyle = `rgba(134,255,92,${(1 - d / (R * 0.75)) * 0.28})`
            ctx.beginPath()
            const mx = (A.sx + B.sx) / 2, my = (A.sy + B.sy) / 2 - d * 0.18
            ctx.moveTo(A.sx, A.sy)
            ctx.quadraticCurveTo(mx, my, B.sx, B.sy)
            ctx.stroke()
          }
        }
      }
    }

    const loop = (t) => {
      if (visible) draw(t)
      raf = requestAnimationFrame(loop)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 })
    io.observe(canvas)
    if (reduce) draw(0)
    else raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      io.disconnect()
    }
  }, [])

  return <canvas ref={ref} className="globe" aria-hidden="true" />
}
