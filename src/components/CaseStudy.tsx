import { caseStudy } from '../data/caseStudy'
import { contact, profile } from '../data/portfolio'

export default function CaseStudy() {
  return (
    <div className="min-h-screen bg-dark">
      <header className="sticky top-0 z-50 border-b border-divider bg-dark/80 backdrop-blur-xl">
        <nav aria-label="Case study" className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8 md:px-12">
          <a href="/#work" className="inline-flex min-h-11 items-center gap-2 text-[15px] text-secondary hover:text-prose transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to work
          </a>
          <a href="/" className="font-heading text-[21px] tracking-tight text-prose">
            {profile.short} <span className="text-accent" aria-hidden="true">&#10035;</span>
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-[760px] px-5 sm:px-8 pt-14 sm:pt-20 pb-24">
        <p className="font-mono text-[12px] sm:text-[13px] tracking-[0.14em] uppercase text-accent">{caseStudy.kicker}</p>
        <h1
          className="mt-5 font-heading text-prose tracking-[-0.03em]"
          style={{ fontSize: 'clamp(36px, 6vw, 64px)', lineHeight: 1.02 }}
        >
          {caseStudy.title}
        </h1>
        <p className="mt-6 text-[18px] sm:text-[20px] leading-[1.55] text-prose/80">{caseStudy.oneLine}</p>

        <figure className="mt-10 sm:mt-12 overflow-hidden rounded-[20px] border border-prose/10 bg-surface">
          <video
            src={caseStudy.video.src}
            controls
            muted
            playsInline
            preload="metadata"
            aria-label={caseStudy.video.alt}
            className="block w-full bg-dark"
          />
          <figcaption className="px-5 py-3 text-[13px] text-faint border-t border-prose/10">
            Fictional data and abstract diagrams. No client code or screens.
          </figcaption>
        </figure>

        {caseStudy.sections.map((s) => (
          <section key={s.heading} className="mt-14 sm:mt-16">
            <h2 className="font-heading text-[26px] sm:text-[30px] tracking-[-0.02em] text-prose">{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="mt-4 text-[17px] leading-[1.7] text-secondary">
                {p}
              </p>
            ))}
          </section>
        ))}

        <section className="mt-14 sm:mt-16">
          <h2 className="font-mono text-[12px] tracking-[0.16em] uppercase text-faint">Stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {caseStudy.stack.map((t) => (
              <li key={t} className="font-mono text-[12px] rounded-full border border-prose/12 px-3 py-1.5 text-secondary">
                {t}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16 flex flex-wrap gap-3 border-t border-prose/10 pt-10">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex min-h-12 items-center rounded-full bg-prose px-6 text-[15px] text-dark hover:bg-accent transition-colors"
          >
            Email me
          </a>
          <a
            href="/#work"
            className="inline-flex min-h-12 items-center rounded-full border border-prose/25 px-6 text-[15px] text-prose hover:bg-prose hover:text-dark transition-colors"
          >
            See more work
          </a>
        </div>
      </main>
    </div>
  )
}
