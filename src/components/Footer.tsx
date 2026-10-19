import { profile } from '../data/portfolio'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="relative z-[2] px-5 sm:px-8 md:px-12 pb-10">
      <div className="max-w-[1200px] mx-auto">
        <p
          aria-hidden="true"
          className="font-heading text-prose/[0.06] tracking-[-0.05em] leading-[0.8] select-none whitespace-nowrap overflow-hidden"
          style={{ fontSize: 'clamp(64px, 17vw, 236px)' }}
        >
          Prashanth
        </p>
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[12px] text-faint">
          <p>&copy; {YEAR} {profile.name}</p>
          <a href="#hero" className="inline-flex min-h-11 items-center hover:text-prose transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
