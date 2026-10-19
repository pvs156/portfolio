import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { skills, type Skill } from '../data/portfolio'
import { ChapterHeader, Section } from './Chapter'
import { EASE } from '../lib/ease'

const GROUPS: Skill['group'][] = ['Agents', 'Retrieval & evals', 'Platform']

/** Small radial graph: the selected skill at the centre, wired to where it was used. */
function EvidenceGraph({ skill }: { skill: Skill }) {
  const reduce = useReducedMotion()
  const n = skill.evidence.length
  const R = 104
  const pts = skill.evidence.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n + (n === 2 ? Math.PI / 2 : 0)
    return { x: 160 + Math.cos(a) * R, y: 110 + Math.sin(a) * R * 0.75 }
  })
  return (
    <svg viewBox="0 0 320 220" className="w-full h-auto" aria-hidden="true">
      <circle cx={160} cy={110} r={44} fill="none" stroke="rgba(196,144,61,0.18)" />
      <motion.circle
        cx={160}
        cy={110}
        r={60}
        fill="none"
        stroke="rgba(196,144,61,0.12)"
        animate={reduce ? undefined : { r: [56, 66, 56], opacity: [0.8, 0.2, 0.8] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      {pts.map((p, i) => (
        <g key={skill.evidence[i]}>
          <motion.line
            x1={160}
            y1={110}
            x2={p.x}
            y2={p.y}
            stroke="#C4903D"
            strokeOpacity={0.55}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: EASE }}
          />
          <motion.circle
            cx={p.x}
            cy={p.y}
            r={5}
            fill="#08080C"
            stroke="#C4903D"
            strokeWidth={1.5}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4 + i * 0.08, type: 'spring', stiffness: 300, damping: 18 }}
          />
          {!reduce && (
            <motion.circle
              r={2.5}
              fill="#EDEBE8"
              initial={{ cx: 160, cy: 110, opacity: 0 }}
              animate={{ cx: [160, p.x], cy: [110, p.y], opacity: [0, 1, 0] }}
              transition={{ duration: 1.6, delay: 0.8 + i * 0.3, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' }}
            />
          )}
        </g>
      ))}
      <circle cx={160} cy={110} r={30} fill="#C4903D" />
    </svg>
  )
}

export default function Expertise() {
  const [selected, setSelected] = useState(0)
  const skill = skills[selected]

  return (
    <Section id="expertise" label="Engineering expertise">
      <ChapterHeader
        index="04"
        kicker="Engineering expertise"
        title={<>Skills and tools.</>}
        lede="Pick one to see the projects behind it."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-7 space-y-10">
          {GROUPS.map((g, gi) => (
            <motion.div
              key={g}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: gi * 0.08, ease: EASE }}
            >
              <p className="font-mono text-[12px] tracking-[0.16em] uppercase text-faint mb-3">{g}</p>
              <ul className="flex flex-wrap gap-x-1 gap-y-1 -ml-3 sm:-ml-4">
                {skills.map((s, i) =>
                  s.group !== g ? null : (
                    <li key={s.name}>
                      <button
                        type="button"
                        onClick={() => setSelected(i)}
                        onMouseEnter={() => setSelected(i)}
                        aria-pressed={selected === i}
                        aria-controls="skill-evidence"
                        className={`relative min-h-11 px-3 sm:px-4 py-1 rounded-full font-heading tracking-[-0.02em] leading-tight cursor-pointer transition-colors duration-300 text-[clamp(19px,3.4vw,40px)] ${
                          selected === i ? 'text-dark' : 'text-prose/60 hover:text-prose'
                        }`}
                      >
                        {selected === i && (
                          <motion.span
                            layoutId="skill-pill"
                            className="absolute inset-0 rounded-full bg-accent"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          />
                        )}
                        <span className="relative">{s.name}</span>
                      </button>
                    </li>
                  )
                )}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="lg:col-span-5">
          <div
            id="skill-evidence"
            aria-live="polite"
            className="lg:sticky lg:top-28 rounded-[24px] border border-prose/10 bg-surface/80 backdrop-blur-md p-6 sm:p-8"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-accent">{skill.group}</p>
                <h3 className="mt-2 font-heading text-[30px] sm:text-[34px] tracking-[-0.02em] text-prose">{skill.name}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-secondary">{skill.blurb}</p>
                <div className="mx-auto max-w-[320px] my-4">
                  <EvidenceGraph skill={skill} />
                </div>
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-faint mb-3">Where I used it</p>
                <ul className="space-y-2">
                  {skill.evidence.map((e, i) => (
                    <li key={e} className="flex items-center gap-3 text-[15px] text-prose">
                      <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, '0')}</span>
                      {e}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  )
}
