import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'

/**
 * A 3D agent network rendered to canvas: a cluster of nodes on a sphere,
 * a handful of gold "agent hubs", and signals travelling between them.
 * The whole graph tilts toward the cursor and nodes near the pointer light up.
 *
 * It is fixed behind the page: bright in the hero, then it dims and drifts as
 * you scroll, so every section sits on the same living system.
 */

type Node3 = { x: number; y: number; z: number; hub: boolean; phase: number }
type Pulse = { a: number; b: number; t: number; speed: number }

const GOLD = [196, 144, 61] as const
const IVORY = [237, 235, 232] as const

function buildGraph(count: number) {
  const nodes: Node3[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    // Pseudo-random but deterministic radius jitter → organic, not a perfect ball
    const jitter = 0.62 + 0.38 * Math.abs(Math.sin(i * 12.9898) * 0.5 + Math.sin(i * 4.1414) * 0.5)
    nodes.push({
      x: Math.cos(theta) * r * jitter,
      y: y * jitter,
      z: Math.sin(theta) * r * jitter,
      hub: i % 11 === 0,
      phase: (i * 0.618) % 1,
    })
  }

  const edges: [number, number][] = []
  for (let i = 0; i < count; i++) {
    const near: { j: number; d: number }[] = []
    for (let j = 0; j < count; j++) {
      if (i === j) continue
      const dx = nodes[i].x - nodes[j].x
      const dy = nodes[i].y - nodes[j].y
      const dz = nodes[i].z - nodes[j].z
      near.push({ j, d: dx * dx + dy * dy + dz * dz })
    }
    near.sort((p, q) => p.d - q.d)
    const k = nodes[i].hub ? 6 : 2
    for (let n = 0; n < k; n++) {
      const j = near[n].j
      if (i < j || !edges.some(([a, b]) => a === j && b === i)) edges.push([i, j])
    }
  }
  return { nodes, edges }
}

export default function NeuralField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 40, damping: 18, mass: 0.8 })
  const sy = useSpring(py, { stiffness: 40, damping: 18, mass: 0.8 })

  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, (v) => {
    const h = typeof window === 'undefined' ? 800 : window.innerHeight
    return Math.max(0.28, 1 - (v / h) * 0.72)
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let mobile = false
    let graph = buildGraph(110)
    const pulses: Pulse[] = []
    const pointer = { x: -9999, y: -9999 }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      width = document.documentElement.clientWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      const nextMobile = width < 768
      if (nextMobile !== mobile || graph.nodes.length === 0) {
        mobile = nextMobile
        graph = buildGraph(mobile ? 64 : 110)
        pulses.length = 0
      }
    }
    resize()

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      px.set((e.clientX / width) * 2 - 1)
      py.set((e.clientY / height) * 2 - 1)
    }
    const onLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
      px.set(0)
      py.set(0)
    }

    let raf = 0
    let last = performance.now()
    let time = 0

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!reduce) time += dt

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const scrollRot = window.scrollY * 0.0009
      const yaw = time * 0.09 + sx.get() * 0.55 + scrollRot
      const pitch = -0.25 + sy.get() * 0.35 + Math.sin(time * 0.2) * 0.05
      const cy = Math.cos(yaw)
      const syaw = Math.sin(yaw)
      const cp = Math.cos(pitch)
      const sp = Math.sin(pitch)

      const radius = mobile ? Math.min(width * 0.46, height * 0.26) : Math.min(width * 0.27, height * 0.42)
      const cx0 = mobile ? width * 0.62 : width * 0.72
      const cy0 = mobile ? height * 0.27 : height * 0.5
      const focal = 2.6

      const proj = graph.nodes.map((n) => {
        // breathing
        const b = 1 + Math.sin(time * 0.8 + n.phase * Math.PI * 2) * 0.025
        let x = n.x * b
        let y = n.y * b
        let z = n.z * b
        const x1 = x * cy - z * syaw
        const z1 = x * syaw + z * cy
        const y1 = y * cp - z1 * sp
        const z2 = y * sp + z1 * cp
        x = x1; y = y1; z = z2
        const s = focal / (focal + z)
        const X = cx0 + x * radius * s
        const Y = cy0 + y * radius * s
        const dx = X - pointer.x
        const dy = Y - pointer.y
        const near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 180)
        const depth = (1 - z) / 2 // 0 back → 1 front
        return { X, Y, s, depth, near }
      })

      // edges
      ctx.lineWidth = 1
      for (const [a, b] of graph.edges) {
        const p = proj[a]
        const q = proj[b]
        const d = (p.depth + q.depth) / 2
        const glow = Math.max(p.near, q.near)
        const alpha = 0.04 + d * 0.13 + glow * 0.35
        const hub = graph.nodes[a].hub || graph.nodes[b].hub
        const c = hub || glow > 0.2 ? GOLD : IVORY
        ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${alpha})`
        ctx.beginPath()
        ctx.moveTo(p.X, p.Y)
        ctx.lineTo(q.X, q.Y)
        ctx.stroke()
      }

      // signals travelling between agents
      if (!reduce) {
        if (pulses.length < (mobile ? 6 : 12) && Math.random() < 0.08) {
          const [a, b] = graph.edges[Math.floor(Math.random() * graph.edges.length)]
          pulses.push({ a, b, t: 0, speed: 0.5 + Math.random() * 0.7 })
        }
        for (let i = pulses.length - 1; i >= 0; i--) {
          const pl = pulses[i]
          pl.t += dt * pl.speed
          if (pl.t >= 1) {
            pulses.splice(i, 1)
            continue
          }
          const p = proj[pl.a]
          const q = proj[pl.b]
          const X = p.X + (q.X - p.X) * pl.t
          const Y = p.Y + (q.Y - p.Y) * pl.t
          const fade = Math.sin(pl.t * Math.PI)
          ctx.fillStyle = `rgba(${GOLD[0]},${GOLD[1]},${GOLD[2]},${0.9 * fade})`
          ctx.beginPath()
          ctx.arc(X, Y, 1.8, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // nodes, back to front
      const order = proj.map((_, i) => i).sort((i, j) => proj[i].depth - proj[j].depth)
      for (const i of order) {
        const p = proj[i]
        const n = graph.nodes[i]
        const r = (n.hub ? 3.2 : 1.6) * p.s * (1 + p.near * 0.8)
        const alpha = 0.25 + p.depth * 0.65 + p.near * 0.3
        if (n.hub) {
          const g = ctx.createRadialGradient(p.X, p.Y, 0, p.X, p.Y, r * 6)
          g.addColorStop(0, `rgba(${GOLD[0]},${GOLD[1]},${GOLD[2]},${0.28 * p.depth + 0.1})`)
          g.addColorStop(1, 'rgba(196,144,61,0)')
          ctx.fillStyle = g
          ctx.beginPath()
          ctx.arc(p.X, p.Y, r * 6, 0, Math.PI * 2)
          ctx.fill()
        }
        const c = n.hub || p.near > 0.35 ? GOLD : IVORY
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${Math.min(1, alpha)})`
        ctx.beginPath()
        ctx.arc(p.X, p.Y, r, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reduce) raf = requestAnimationFrame(draw)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      last = performance.now()
      raf = requestAnimationFrame(draw)
    }
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else start()
    }
    const onResize = () => {
      resize()
      if (reduce) start()
    }

    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.documentElement.addEventListener('pointerleave', onLeave)
    }
    start()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [reduce, px, py, sx, sy])

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: reduce ? 0.6 : opacity }}
    >
      <canvas ref={canvasRef} className="block" />
      {/* Vignette keeps text side readable and frames the network */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,transparent_0%,rgba(8,8,12,0.35)_55%,rgba(8,8,12,0.9)_100%)]" />
      <div className="absolute inset-0 md:hidden bg-[linear-gradient(180deg,transparent_10%,rgba(8,8,12,0.7)_42%,rgba(8,8,12,0.8)_100%)]" />
      <div className="absolute inset-0 hidden md:block bg-[linear-gradient(90deg,rgba(8,8,12,0.85)_0%,rgba(8,8,12,0.55)_38%,transparent_62%)]" />
    </motion.div>
  )
}
