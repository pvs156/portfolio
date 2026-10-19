import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { EASE } from '../lib/ease'

/**
 * Chapter header shared by every section. The vertical "thread" draws in as
 * the section scrolls into view, so each chapter visibly picks up where the
 * last one ended. This is the connective tissue of the page.
 */
export function ChapterHeader({
  index,
  kicker,
  title,
  lede,
}: {
  index: string
  kicker: string
  title: ReactNode
  lede?: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 40%'] })
  const thread = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div ref={ref} className="relative mb-14 sm:mb-20">
      <div aria-hidden="true" className="absolute -top-24 sm:-top-32 left-0 h-20 sm:h-28 w-px overflow-hidden">
        <motion.div
          className="h-full w-full origin-top bg-gradient-to-b from-transparent via-accent/60 to-accent"
          style={{ scaleY: reduce ? 1 : thread }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <p className="font-mono text-[12px] sm:text-[13px] tracking-[0.18em] uppercase text-accent mb-5 flex items-center gap-3">
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="absolute inset-0 rounded-full bg-accent" />
          </span>
          <span>{index}</span>
          <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
          <span>{kicker}</span>
        </p>
        <h2
          className="font-heading text-prose tracking-[-0.025em] max-w-4xl"
          style={{ fontSize: 'clamp(34px, 5.6vw, 72px)', lineHeight: 1.02 }}
        >
          {title}
        </h2>
        {lede && (
          <p className="mt-6 max-w-2xl text-[17px] sm:text-lg leading-relaxed text-secondary">{lede}</p>
        )}
      </motion.div>
    </div>
  )
}

export function Section({
  id,
  label,
  children,
  className = '',
}: {
  id: string
  label: string
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`relative z-[2] px-5 sm:px-8 md:px-12 py-24 sm:py-28 lg:py-32 ${className}`}
    >
      <div className="max-w-[1200px] mx-auto">{children}</div>
    </section>
  )
}
