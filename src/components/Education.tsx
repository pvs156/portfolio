import { motion } from 'motion/react'
import { credentials, education } from '../data/portfolio'
import { ChapterHeader, Section } from './Chapter'
import { EASE } from '../lib/ease'

export default function Education() {
  return (
    <Section id="education" label="Education">
      <ChapterHeader index="03" kicker="Education" title={<>Education and credentials.</>} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="font-mono text-[12px] tracking-[0.16em] uppercase text-accent mb-6">Degrees</p>
          <ul className="space-y-6">
            {education.map((e) => (
              <li key={e.school}>
                <p className="font-heading text-[22px] tracking-[-0.01em] text-prose">{e.degree}</p>
                <p className="mt-1 text-[15px] text-secondary">{e.school}</p>
                <p className="mt-1 font-mono text-[12px] text-faint">
                  {e.dates}
                  {e.gpa && ` · GPA ${e.gpa}`}
                </p>
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
        >
          <p className="font-mono text-[12px] tracking-[0.16em] uppercase text-accent mb-6">Credentials & one trophy</p>
          <ul className="space-y-6">
            {credentials.map((c) => (
              <li key={c.name}>
                <p className="font-heading text-[22px] tracking-[-0.01em] text-prose">{c.name}</p>
                <p className="mt-1 text-[15px] text-secondary">{c.issuer}</p>
                <p className="mt-1 font-mono text-[12px] text-faint">{c.date}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  )
}
