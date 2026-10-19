import { useRef } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { experience } from '../data/portfolio'
import { ChapterHeader, Section } from './Chapter'
import { EASE } from '../lib/ease'

function TimelineItem({ role, index }: { role: (typeof experience)[number]; index: number }) {
  const dotRef = useRef<HTMLDivElement>(null)
  // The dot lights when the timeline's fill line reaches it (60% down the viewport).
  const lit = useInView(dotRef, { once: true, margin: '0px 0px -40% 0px' })
  return (
    <motion.li
      className="relative grid grid-cols-[auto_1fr] md:grid-cols-[200px_auto_1fr] gap-x-5 md:gap-x-10"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <p className="hidden md:block pt-1 text-right font-mono text-[13px] text-secondary">{role.dates}</p>

      <div ref={dotRef} className="relative flex justify-center w-4 pt-1.5" aria-hidden="true">
        <span
          className={`relative z-10 h-3.5 w-3.5 rounded-full border-2 transition-colors duration-500 ${
            lit ? 'border-accent bg-accent' : 'border-prose/25 bg-dark'
          }`}
        />
        {lit && (
          <span className="absolute top-1.5 h-3.5 w-3.5 rounded-full bg-accent" style={{ animation: 'ping-soft 1.6s ease-out 1' }} />
        )}
      </div>

      <div className="pb-14 sm:pb-16">
        <p className="md:hidden font-mono text-[12px] text-secondary mb-2">{role.dates}</p>
        <h3 className="font-heading text-[26px] sm:text-[32px] leading-tight tracking-[-0.02em] text-prose">
          {role.company}
        </h3>
        <p className="mt-1 text-[15px] text-accent">{role.title}</p>
        <p className="mt-4 max-w-2xl text-[16px] sm:text-[17px] leading-relaxed text-secondary">{role.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
          {role.stack.map((s) => (
            <li key={s} className="font-mono text-[12px] rounded-full border border-prose/12 px-3 py-1 text-secondary">
              {s}
            </li>
          ))}
        </ul>
        {index === 0 && (
          <p className="mt-5 inline-flex items-center gap-2 font-mono text-[12px] text-signal">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
            Here now
          </p>
        )}
      </div>
    </motion.li>
  )
}

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 60%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 25 })

  return (
    <Section id="experience" label="Experience">
      <ChapterHeader
        index="02"
        kicker="Experience"
        title={
          <>
            From banking APIs
            <br />
            <span className="text-prose/50">to accountable agents.</span>
          </>
        }
        lede="Production software since 2022. The stacks changed, the habit didn’t: if I can’t show what it changed, it isn’t done."
      />

      <div className="relative">
        <div aria-hidden="true" className="absolute top-2 bottom-16 left-[7px] md:left-[247px] w-px bg-prose/10">
          <motion.div className="h-full w-full origin-top bg-accent" style={{ scaleY: reduce ? 1 : fill }} />
        </div>
        <ol ref={listRef}>
          {experience.map((role, i) => (
            <TimelineItem key={role.company} role={role} index={i} />
          ))}
        </ol>
      </div>
    </Section>
  )
}
