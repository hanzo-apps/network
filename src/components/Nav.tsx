import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import Drawer from '@/components/nav/Drawer'
import Family from '@/components/nav/Family'
import Mega from '@/components/nav/Mega'
import { buttonClass, navLink } from '@/components/ui/button'
import { CONSOLE, ZOO_FOUNDATION } from '@/lib/links'

/** The header: the wordmark, five groups (a drawer below lg), the Hanzo family, Foundation and Console. */
export default function Nav() {
  const [open, setOpen] = useState(false)
  const { key } = useLocation()
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => setOpen(false), [key])
  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="flex h-[60px] w-full items-center px-5 md:px-8 lg:px-9">
        <Link
          to="/"
          aria-label="Hanzo home"
          data-slot="wordmark"
          className="inline-flex items-center rounded-sm text-foreground no-underline"
          style={{
            fontSize: '28px',
            fontWeight: 700,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            transform: 'translateY(-0.08em)',
          }}
        >
          hanzo
        </Link>
        <Mega />
        <div className="ml-auto hidden items-center gap-3 lg:flex xl:gap-5">
          <Family look="bar" />
          <span aria-hidden className="hidden h-5 w-px bg-border xl:block" />
          <a href={ZOO_FOUNDATION} className={`${navLink} inline-flex h-11 items-center px-1`}>
            Foundation
          </a>
          <a href={CONSOLE} className={buttonClass('small')}>
            Console
          </a>
        </div>
        <div className="ml-auto lg:hidden">
          <button
            ref={toggle}
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
              {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M3 6h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </div>
      {open && <Drawer onGo={() => setOpen(false)} />}
    </header>
  )
}
