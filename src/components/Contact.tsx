import { useState } from 'react'
import { motion } from 'motion/react'
import { contact } from '../data/portfolio'
import { ChapterHeader, Section } from './Chapter'
import { EASE } from '../lib/ease'

const LINKS = [
  { label: 'LinkedIn', handle: 'in/venkatasaiprashanth', href: contact.linkedin },
  { label: 'GitHub', handle: 'pvs156', href: contact.github },
  { label: 'Resume', handle: 'PDF', href: contact.resume },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  return (
    <Section id="contact" label="Contact" className="pb-16 sm:pb-20 lg:pb-24">
      <ChapterHeader
        index="06"
        kicker="Contact"
        title={
          <>
            Bring me the agent
            <br />
            <span className="text-accent">you don&apos;t trust yet.</span>
          </>
        }
        lede="I’m open to AI engineering roles, and always up for a good conversation about getting agents into production without crossing your fingers. Email is the fastest way to reach me. I reply."
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: EASE }}
        className="flex flex-col sm:flex-row sm:items-center gap-4"
      >
        <a
          href={`mailto:${contact.email}`}
          className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-accent pl-6 pr-5 text-[15px] sm:text-[17px] text-dark transition-colors duration-200 hover:bg-accent-hover max-w-full"
        >
          <span className="truncate">{contact.email}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" className="shrink-0 transition-transform duration-300 group-hover:translate-x-1">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-prose/20 px-6 text-[15px] text-prose transition-colors duration-200 hover:bg-prose hover:text-dark cursor-pointer"
        >
          {copied ? 'Copied. Talk soon.' : 'Copy address'}
        </button>
        <span className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
      </motion.div>

      <ul className="mt-20 sm:mt-24 border-b border-prose/10">
        {LINKS.map((l, i) => (
          <motion.li
            key={l.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
          >
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-between gap-4 border-t border-prose/10 py-6 sm:py-8"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-[-1px] h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
              />
              <span className="font-heading text-[clamp(32px,6vw,72px)] leading-none tracking-[-0.03em] text-prose transition-[color,transform] duration-500 group-hover:text-accent group-hover:translate-x-2">
                {l.label}
              </span>
              <span className="flex items-center gap-4">
                <span className="hidden sm:inline font-mono text-[13px] text-secondary">{l.handle}</span>
                <span className="grid h-11 w-11 sm:h-14 sm:w-14 place-items-center rounded-full border border-prose/15 text-prose transition-colors duration-300 group-hover:bg-accent group-hover:border-accent group-hover:text-dark">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="transition-transform duration-500 group-hover:rotate-45">
                    <path d="M7 17L17 7M17 7H8M17 7v9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}
