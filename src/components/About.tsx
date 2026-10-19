import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { about, profile } from '../data/portfolio'
import { ChapterHeader, Section } from './Chapter'
import { EASE } from '../lib/ease'
import profilePhoto from '../assets/profile.jpg'

function ScrollWord({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <motion.span style={{ opacity }} className="inline">
      {word}{' '}
    </motion.span>
  )
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = about.statement.split(' ')

  return (
    <Section id="about" label="About me">
      <ChapterHeader index="05" kicker="About" title={<>A little about me.</>} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Photo sits above the text on mobile, to its right on desktop */}
        <motion.figure
          className="lg:order-last lg:col-span-4 w-44 sm:w-56 lg:w-full max-w-[340px] lg:justify-self-end"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <img
            src={profilePhoto}
            alt="Prashanth Pilla"
            width={400}
            height={400}
            loading="lazy"
            className="aspect-square w-full rounded-[24px] border border-prose/10 object-cover shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
          />
        </motion.figure>

        <div className="lg:col-span-8">
          <p
            ref={ref}
            className="font-heading text-prose tracking-[-0.02em]"
            style={{ fontSize: 'clamp(26px, 3.4vw, 46px)', lineHeight: 1.18 }}
          >
            {reduce
              ? about.statement
              : words.map((w, i) => (
                  <ScrollWord
                    key={i}
                    word={w}
                    progress={scrollYProgress}
                    range={[i / words.length, Math.min(1, (i + 3) / words.length)]}
                  />
                ))}
          </p>

          <motion.p
            className="mt-10 sm:mt-14 max-w-2xl text-[17px] sm:text-[19px] leading-[1.6] text-secondary"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            {about.outside}
          </motion.p>

          <p className="mt-8 font-mono text-[13px] text-secondary">
            {profile.location} · {profile.relocation}
          </p>
        </div>
      </div>
    </Section>
  )
}
