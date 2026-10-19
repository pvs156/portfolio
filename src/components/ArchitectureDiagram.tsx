import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react'
import type { ArchEdge, ArchNode } from '../data/portfolio'
import { useMedia } from '../hooks/useMedia'

const KIND_STYLE: Record<NonNullable<ArchNode['kind']>, string> = {
  input: 'border-prose/25 text-prose',
  agent: 'border-accent/70 text-prose bg-accent/10',
  gate: 'border-signal/60 text-prose',
  store: 'border-prose/15 text-secondary',
  output: 'border-accent text-dark bg-accent',
}

const KIND_LABEL: Record<NonNullable<ArchNode['kind']>, string> = {
  input: 'Input',
  agent: 'Core',
  gate: 'Check',
  store: 'Context',
  output: 'Outcome',
}

type Pt = { x: number; y: number }
type Curve = [Pt, Pt, Pt, Pt]

const bezier = ([p0, p1, p2, p3]: Curve, t: number, k: 'x' | 'y') => {
  const u = 1 - t
  return u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]
}

/** A signal that travels along one edge, computed on the curve itself. */
function Pulse({ curve }: { curve: Curve }) {
  const t = useMotionValue(0)
  const cx = useTransform(t, (v) => bezier(curve, v, 'x'))
  const cy = useTransform(t, (v) => bezier(curve, v, 'y'))
  const opacity = useTransform(t, [0, 0.1, 0.85, 1], [0, 1, 1, 0])
  useEffect(() => {
    const c = animate(t, 1, { duration: 1.1, ease: 'easeInOut' })
    return () => c.stop()
  }, [t])
  return (
    <>
      <motion.circle r={7} fill="rgba(196,144,61,0.25)" style={{ cx, cy, opacity }} />
      <motion.circle r={3} fill="#C4903D" style={{ cx, cy, opacity }} />
    </>
  )
}

/**
 * Interactive architecture preview. Nodes are real buttons laid out on a
 * percentage grid; edges are drawn in pixel space so signals stay crisp.
 * While in view it "runs": stepping through the pipeline with a signal
 * travelling into each stage. Any interaction pins it to the chosen stage.
 * On narrow screens the layout is transposed to flow top → bottom.
 */
export default function ArchitectureDiagram({
  nodes,
  edges,
  title,
}: {
  nodes: ArchNode[]
  edges: ArchEdge[]
  title: string
}) {
  const reduce = useReducedMotion()
  const narrow = useMedia('(max-width: 639px)')
  const wrapRef = useRef<HTMLDivElement>(null)
  const inView = useInView(wrapRef, { amount: 0.5 })
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [active, setActive] = useState(0)
  const [pinned, setPinned] = useState(false)
  const [hovering, setHovering] = useState(false)
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [centers, setCenters] = useState<Pt[] | null>(null)

  const placed = useMemo(
    () => nodes.map((n) => (narrow ? { ...n, x: n.m?.[0] ?? n.y, y: n.m?.[1] ?? n.x } : n)),
    [nodes, narrow]
  )
  const byId = useMemo(() => Object.fromEntries(placed.map((n, i) => [n.id, { ...n, i }])), [placed])

  useLayoutEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      setSize({ w: entry.contentRect.width, h: entry.contentRect.height })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Clamp each node's centre so its label never spills out of the panel.
  useLayoutEffect(() => {
    if (!size.w) return
    const pad = 4
    setCenters(
      placed.map((n, i) => {
        const el = btnRefs.current[i]
        const bw = el?.offsetWidth ?? 0
        const bh = el?.offsetHeight ?? 0
        const x = Math.min(Math.max((n.x / 100) * size.w, bw / 2 + pad), size.w - bw / 2 - pad)
        const y = Math.min(Math.max((n.y / 100) * size.h, bh / 2 + pad), size.h - bh / 2 - pad)
        return { x, y }
      })
    )
  }, [placed, size])

  useEffect(() => {
    if (pinned || hovering || reduce || !inView) return
    // Long enough to read a stage's detail before it moves on
    const t = setInterval(() => setActive((a) => (a + 1) % nodes.length), 5000)
    return () => clearInterval(t)
  }, [pinned, hovering, reduce, inView, nodes.length])

  const pt = (i: number): Pt => centers?.[i] ?? { x: (placed[i].x / 100) * size.w, y: (placed[i].y / 100) * size.h }
  const activeNode = placed[active]

  const select = (i: number) => {
    setActive(i)
    setPinned(true)
  }

  return (
    <div>
      <div
        ref={wrapRef}
        className="relative w-full aspect-[4/5] sm:aspect-[16/10]"
        role="group"
        aria-label={`${title} architecture`}
        onMouseLeave={() => setHovering(false)}
      >
        {/* blueprint grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.5] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(237,235,232,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(237,235,232,0.05) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {size.w > 0 && (
          <svg aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible" width={size.w} height={size.h}>
            {edges.map((e) => {
              const a = byId[e.from]
              const b = byId[e.to]
              if (!a || !b) return null
              const p = pt(a.i)
              const q = pt(b.i)
              const lit = b.i === active || a.i === active
              const mx = (p.x + q.x) / 2
              const my = (p.y + q.y) / 2
              const curve: Curve = narrow
                ? [p, { x: p.x, y: my }, { x: q.x, y: my }, q]
                : [p, { x: mx, y: p.y }, { x: mx, y: q.y }, q]
              const [, c1, c2] = curve
              const d = `M${p.x},${p.y} C${c1.x},${c1.y} ${c2.x},${c2.y} ${q.x},${q.y}`
              const key = `${e.from}-${e.to}`
              return (
                <g key={key}>
                  <path
                    d={d}
                    fill="none"
                    stroke={lit ? '#C4903D' : 'rgba(237,235,232,0.16)'}
                    strokeWidth={lit ? 1.5 : 1}
                    strokeDasharray={e.dashed ? '4 5' : undefined}
                    style={{ transition: 'stroke 0.4s ease' }}
                  />
                  {!reduce && b.i === active && <Pulse key={`${key}-${active}`} curve={curve} />}
                </g>
              )
            })}
          </svg>
        )}

        {placed.map((n, i) => {
          const isActive = i === active
          return (
            <button
              key={n.id}
              ref={(el) => {
                btnRefs.current[i] = el
              }}
              type="button"
              onClick={() => select(i)}
              onMouseEnter={() => {
                setHovering(true)
                setActive(i)
              }}
              onFocus={() => select(i)}
              aria-pressed={isActive}
              aria-label={`${n.label}: ${n.detail}`}
              className={`absolute -translate-x-1/2 -translate-y-1/2 min-h-10 rounded-2xl border px-3 sm:px-3.5 py-2 max-w-[8.5rem] sm:max-w-[10rem] text-center text-[12px] sm:text-[13px] leading-tight backdrop-blur-sm cursor-pointer transition-[box-shadow,transform,border-color,background-color] duration-300 ${
                KIND_STYLE[n.kind ?? 'store']
              } ${n.kind === 'output' ? '' : 'bg-dark/80'} ${
                isActive ? 'scale-[1.06] shadow-[0_0_0_4px_rgba(196,144,61,0.18),0_10px_40px_-10px_rgba(196,144,61,0.6)]' : 'hover:border-accent/60'
              }`}
              style={
                centers ? { left: centers[i].x, top: centers[i].y } : { left: `${n.x}%`, top: `${n.y}%` }
              }
            >
              {n.label}
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex flex-wrap sm:flex-nowrap items-start gap-x-4 gap-y-3 border-t border-prose/10 pt-4 min-h-[92px]">
        <div className="shrink-0 flex flex-row sm:flex-col items-center sm:items-start gap-3 sm:gap-2 mr-auto sm:mr-0">
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-accent">
            {String(active + 1).padStart(2, '0')}/{String(nodes.length).padStart(2, '0')}
          </span>
          <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-faint">
            {KIND_LABEL[activeNode.kind ?? 'store']}
          </span>
        </div>
        <div className="order-last sm:order-none basis-full sm:basis-auto flex-1 min-w-0 min-h-[4.5em]" aria-live={pinned ? 'polite' : 'off'}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={activeNode.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="text-[15px] leading-relaxed text-secondary"
            >
              <span className="text-prose">{activeNode.label}.</span> {activeNode.detail}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="shrink-0 flex gap-1">
          <button
            type="button"
            onClick={() => select((active - 1 + nodes.length) % nodes.length)}
            className="h-11 w-11 grid place-items-center rounded-full border border-prose/15 text-secondary hover:text-prose hover:border-prose/40 transition-colors cursor-pointer"
            aria-label="Previous stage"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button
            type="button"
            onClick={() => select((active + 1) % nodes.length)}
            className="h-11 w-11 grid place-items-center rounded-full border border-prose/15 text-secondary hover:text-prose hover:border-prose/40 transition-colors cursor-pointer"
            aria-label="Next stage"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>
    </div>
  )
}
