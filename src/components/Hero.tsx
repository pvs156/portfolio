import { useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { contact, projects } from '../data/portfolio'
import { useTypewriter } from '../hooks/useMedia'
import { EASE } from '../lib/ease'

const TAGS = ['AI Engineer', 'RAG', 'Agents', 'Production']

const LINE_1 = ['I', 'build', 'AI', 'systems']

const INTRO =
  'The first working version is only the beginning. I work across retrieval, agent workflows, evaluations, and Python services—figuring out what breaks, why it breaks, and what it takes to make the system dependable.'
const LINE_2 = ['beyond', 'the']

function Word({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
      <motion.span
        className="inline-block"
        initial={{ y: '105%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const { displayed, done } = useTypewriter(
    INTRO,
    22,
    1300,
    !!reduce
  )
  const [copied, setCopied] = useState(false)

  const { scrollY } = useScroll()
  const lift = useTransform(scrollY, [0, 700], [0, -120])
  const fade = useTransform(scrollY, [0, 500], [1, 0])

  const metrics = projects.filter((p) => p.metric)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative z-[1] min-h-[100svh] flex flex-col justify-end md:justify-center px-5 sm:px-8 md:px-12 pt-28 pb-10 md:pb-0"
    >
      <motion.div
        className="relative z-10 max-w-[1200px] mx-auto w-full"
        style={reduce ? undefined : { y: lift, opacity: fade }}
      >
        <motion.p
          className="font-mono text-[12px] sm:text-[13px] tracking-[0.14em] uppercase text-secondary mb-7 sm:mb-9 flex flex-wrap items-center gap-x-3 gap-y-2"
          initial={{ opacity: 0, filter: 'blur(6px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.1 }}
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inset-0 rounded-full bg-signal" style={{ animation: 'ping-soft 2s ease-out infinite' }} />
            <span className="relative h-2 w-2 rounded-full bg-signal" />
          </span>
          {TAGS.map((tag, i) => (
            <span key={tag} className="inline-flex items-center gap-x-3 whitespace-nowrap">
              {i > 0 && <span className="text-faint" aria-hidden="true">·</span>}
              <span>{tag}</span>
            </span>
          ))}
        </motion.p>

        <h1
          className="font-heading text-prose tracking-[-0.04em] max-w-[13ch] sm:max-w-none"
          style={{ fontSize: 'clamp(46px, 7.4vw, 116px)', lineHeight: 0.95 }}
          aria-label="I build AI systems beyond the happy path."
        >
          <span aria-hidden="true" className="block">
            {LINE_1.map((w, i) => (
              <span key={w + i}>
                <Word delay={0.15 + i * 0.07}>{w}</Word>{' '}
              </span>
            ))}
          </span>
          <span aria-hidden="true" className="block text-prose/55">
            {LINE_2.map((w, i) => (
              <span key={w + i}>
                <Word delay={0.5 + i * 0.07}>{w}</Word>{' '}
              </span>
            ))}
            <span className="relative inline-block text-accent">
              <Word delay={0.64}>happy</Word>{' '}
              <Word delay={0.71}>path.</Word>
              <svg
                aria-hidden="true"
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
                className="absolute left-0 -bottom-[0.16em] w-full h-[0.12em] overflow-visible"
              >
                <motion.path
                  d="M2 12 C 70 17, 170 5, 298 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, delay: 1.3, ease: EASE }}
                />
              </svg>
            </span>
          </span>
        </h1>

        <motion.p
          aria-hidden="true"
          className="font-mono text-[12px] sm:text-[13px] text-faint mt-6 sm:mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
        >
          <span className="text-accent/80">{'//'}</span> every number here is from shipped work
        </motion.p>

        <p className="sr-only">{INTRO}</p>
        <p
          aria-hidden="true"
          className="mt-6 sm:mt-8 max-w-[36rem] text-[17px] sm:text-[19px] leading-[1.55] text-prose/80 grid"
        >
          {/* Invisible full text reserves the final height, so nothing below jumps while it types */}
          <span className="invisible [grid-area:1/1]">{INTRO}</span>
          <span className="[grid-area:1/1]">
            {displayed}
            {!done && (
              <span
                className="inline-block w-[2px] h-[1.05em] bg-accent align-[-0.15em] ml-[2px]"
                style={{ animation: 'blink 1s step-end infinite' }}
              />
            )}
          </span>
        </p>

        <motion.div
          className="mt-8 flex flex-wrap items-center gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, ease: EASE }}
        >
          <a
            href="#work"
            className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-prose px-6 text-[15px] text-dark transition-colors duration-200 hover:bg-accent"
          >
            See the work
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5">
              <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href={contact.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 items-center gap-2.5 rounded-full border border-prose/25 px-6 text-[15px] text-prose backdrop-blur-sm transition-colors duration-200 hover:bg-prose hover:text-dark"
          >
            View resume
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              <path d="M7 17L17 7M17 7H8M17 7v9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="hidden sm:inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-[14px] text-secondary hover:text-prose transition-colors duration-200 cursor-pointer"
          >
            <span className="font-mono">{copied ? 'Copied. Talk soon.' : 'Copy email'}</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {copied ? (
                <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <>
                  <rect x="9" y="9" width="11" height="11" rx="2" />
                  <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                </>
              )}
            </svg>
          </button>
          <span className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
        </motion.div>

        <motion.dl
          className="mt-10 sm:mt-12 grid grid-cols-3 max-w-2xl border-t border-prose/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
        >
          {metrics.map((p) => (
            <div key={p.id} className="pt-4 pr-3 sm:pr-6">
              <dt className="sr-only">{p.title}</dt>
              <dd>
                <span className="block font-heading text-[26px] sm:text-[34px] leading-none text-prose tracking-tight">
                  {p.metric!.value}
                </span>
                <span className="mt-2 block text-[12px] sm:text-[13px] leading-snug text-secondary">
                  {p.metric!.label}
                  <span className="hidden sm:inline text-faint"> · {p.company}</span>
                </span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.a
        href="#work"
        aria-label="Scroll to selected work"
        className="absolute bottom-8 right-5 sm:right-8 md:right-12 z-10 hidden md:flex items-center gap-3 font-mono text-[12px] tracking-[0.18em] uppercase text-secondary hover:text-prose transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-prose/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-accent"
            animate={reduce ? undefined : { y: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>

      {/* Hand-off into the first chapter */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-dark/70" />
    </section>
  )
}
