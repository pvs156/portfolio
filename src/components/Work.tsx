import { useRef, type PointerEvent } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { projects, type Project } from '../data/portfolio'
import ArchitectureDiagram from './ArchitectureDiagram'
import ProjectLinks from './ProjectLinks'
import { ChapterHeader, Section } from './Chapter'
import { EASE } from '../lib/ease'
import { useMedia } from '../hooks/useMedia'

function ArchPanel({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const fine = useMedia('(pointer: fine)')

  // Scroll-in: the panel lies back in space, then stands up as it arrives.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 55%'] })
  const enterX = useTransform(scrollYProgress, [0, 1], [18, 0])
  const enterY = useTransform(scrollYProgress, [0, 1], [80, 0])

  // Pointer: a small tilt toward the cursor.
  const tx = useMotionValue(0)
  const ty = useMotionValue(0)
  const rx = useSpring(useTransform(ty, [-0.5, 0.5], [4, -4]), { stiffness: 150, damping: 20 })
  const ry = useSpring(useTransform(tx, [-0.5, 0.5], [-5, 5]), { stiffness: 150, damping: 20 })
  const rotateX = useTransform(() => enterX.get() + rx.get())

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!fine || reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    tx.set((e.clientX - r.left) / r.width - 0.5)
    ty.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    tx.set(0)
    ty.set(0)
  }

  return (
    <div ref={ref} className="[perspective:1400px]">
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={reduce ? undefined : { rotateX, rotateY: ry, y: enterY, transformStyle: 'preserve-3d' }}
        className="relative rounded-[22px] sm:rounded-[28px] border border-prose/10 bg-surface/80 backdrop-blur-md p-4 sm:p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] bg-[radial-gradient(600px_circle_at_var(--x,70%)_0%,rgba(196,144,61,0.14),transparent_45%)]"
        />
        <div className="relative flex items-center justify-between gap-3 mb-3 sm:mb-4">
          <p className="font-mono text-[11px] sm:text-[12px] tracking-[0.08em] text-faint truncate">
            <span className="text-accent">●</span> {project.id}.architecture
          </p>
          <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-faint shrink-0">
            Poke around
          </p>
        </div>
        <div className="relative">
          <ArchitectureDiagram nodes={project.arch!.nodes} edges={project.arch!.edges} title={project.title} />
        </div>
      </motion.div>
    </div>
  )
}

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1
  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center" aria-labelledby={`${project.id}-title`}>
      <motion.div
        className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <p className="font-mono text-[12px] tracking-[0.12em] uppercase text-secondary flex flex-wrap items-center gap-x-3 gap-y-1 mb-6">
          <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>
          <span>{project.company}</span>
          <span className="text-faint" aria-hidden="true">/</span>
          <span>{project.year}</span>
          <span className="text-faint" aria-hidden="true">/</span>
          <span className="text-faint">{project.type}</span>
        </p>

        <h3
          id={`${project.id}-title`}
          className="font-heading text-prose tracking-[-0.025em]"
          style={{ fontSize: 'clamp(30px, 3.6vw, 46px)', lineHeight: 1.04 }}
        >
          {project.title}
        </h3>

        <p className="mt-5 text-[17px] leading-relaxed text-prose/80">{project.summary}</p>

        {project.metric && (
          <div className="mt-8 flex items-end gap-4 border-y border-prose/10 py-5">
            <span
              className="font-heading text-accent leading-[0.85] tracking-[-0.04em]"
              style={{ fontSize: 'clamp(56px, 7vw, 88px)' }}
            >
              {project.metric.value}
            </span>
            <span className="pb-1.5 text-[15px] leading-snug text-prose">
              {project.metric.label}
              <span className="block text-secondary text-[14px] mt-1">{project.result}</span>
            </span>
          </div>
        )}

        <div className="mt-6">
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-faint mb-2">What I did</p>
          <p className="text-[15px] leading-relaxed text-secondary">{project.role}</p>
        </div>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((t) => (
            <li key={t} className="font-mono text-[12px] rounded-full border border-prose/12 px-3 py-1.5 text-secondary">
              {t}
            </li>
          ))}
        </ul>

        {project.links && (
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1 text-[14px]">
            <ProjectLinks links={project.links} title={project.title} />
          </div>
        )}
        {project.note && <p className="mt-2 text-[14px] text-faint">{project.note}</p>}
      </motion.div>

      <div className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
        <ArchPanel project={project} />
      </div>
    </article>
  )
}

function OtherBuild({ project, index }: { project: Project; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: EASE }}
      className="group relative grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 border-t border-prose/10 py-8 md:py-10"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
      />
      <div className="md:col-span-4">
        <p className="font-mono text-[12px] tracking-[0.12em] uppercase text-faint mb-2">
          {project.type}
          {project.year ? ` · ${project.year}` : ''}
        </p>
        <h4 className="font-heading text-[26px] sm:text-[30px] leading-tight tracking-[-0.02em] text-prose transition-colors duration-300 group-hover:text-accent">
          {project.title}
        </h4>
      </div>
      <p className="md:col-span-5 text-[16px] leading-relaxed text-secondary">{project.summary}</p>
      <div className="md:col-span-3 md:text-right">
        <p className="text-[15px] text-prose">{project.result}</p>
        <p className="mt-2 font-mono text-[12px] text-faint">{project.technologies.join(' · ')}</p>
        {project.links && (
          <div className="mt-3 flex flex-wrap md:justify-end gap-x-5 text-[14px]">
            <ProjectLinks links={project.links} title={project.title} />
          </div>
        )}
      </div>
    </motion.li>
  )
}

export default function Work() {
  const featured = projects.filter((p) => p.featured)
  const other = projects.filter((p) => !p.featured)

  return (
    <Section id="work" label="Selected work">
      <ChapterHeader
        index="01"
        kicker="Selected work"
        title={
          <>
            Shipped work,
            <br />
            <span className="text-prose/50">and what it changed.</span>
          </>
        }
        lede="Three production systems, the plumbing behind each one, and the number it moved. Click any stage to see what it’s on the hook for."
      />

      <div className="space-y-28 sm:space-y-36 lg:space-y-44">
        {featured.map((p, i) => (
          <FeaturedProject key={p.id} project={p} index={i} />
        ))}
      </div>

      <div className="mt-32 sm:mt-40">
        <p className="font-mono text-[12px] tracking-[0.18em] uppercase text-accent mb-8">Built for fun (and a trophy)</p>
        <ul>
          {other.map((p, i) => (
            <OtherBuild key={p.id} project={p} index={i} />
          ))}
        </ul>
      </div>
    </Section>
  )
}
