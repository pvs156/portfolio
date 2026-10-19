import { useRef, useState } from 'react'
import type { ProjectLink } from '../data/portfolio'

const linkClass =
  'group inline-flex min-h-11 items-center gap-2 text-prose underline decoration-accent/50 underline-offset-4 hover:decoration-accent cursor-pointer'

function Arrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
      <path d="M7 17L17 7M17 7H8M17 7v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Play() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 4.5v15l13-7.5z" />
    </svg>
  )
}

/** Plays a project video in a modal so visitors stay on the page. */
function VideoLink({ link, title }: { link: ProjectLink; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [open, setOpen] = useState(false)

  const show = () => {
    setOpen(true)
    dialogRef.current?.showModal()
  }
  const close = () => {
    videoRef.current?.pause()
    dialogRef.current?.close()
  }

  return (
    <>
      <button type="button" onClick={show} className={linkClass}>
        <Play />
        {link.label}
      </button>
      <dialog
        ref={dialogRef}
        aria-label={`${title}: ${link.label}`}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[min(1100px,calc(100vw-32px))] max-h-[calc(100dvh-32px)] rounded-[20px] border border-prose/15 bg-surface p-0 text-prose backdrop:bg-dark/85 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-prose/10">
          <p className="font-mono text-[12px] tracking-[0.08em] text-secondary truncate">
            <span className="text-accent">●</span> {title}
          </p>
          <button
            type="button"
            onClick={close}
            aria-label="Close video"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-prose/15 text-secondary hover:text-prose hover:border-prose/40 cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {/* Mounted only while open, so the file isn't fetched until someone asks for it */}
        {open && (
          <video ref={videoRef} src={link.href} controls autoPlay muted playsInline className="block w-full max-h-[calc(100dvh-110px)] object-contain bg-dark" />
        )}
      </dialog>
    </>
  )
}

export default function ProjectLinks({ links, title }: { links: ProjectLink[]; title: string }) {
  return (
    <>
      {links.map((link) => {
        if (link.kind === 'video') return <VideoLink key={link.href} link={link} title={title} />
        if (link.kind === 'case-study')
          return (
            <a key={link.href} href={link.href} className={linkClass}>
              {link.label}
              <Arrow />
            </a>
          )
        return (
          <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {link.label}
            <Arrow />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )
      })}
    </>
  )
}
