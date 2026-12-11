import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { HEADER_GROUPS } from '@/lib/menu'
import Chevron from './Chevron'
import Item from './Item'

const buttonCls =
  'inline-flex h-11 items-center gap-1.5 rounded-sm px-3 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground aria-expanded:text-foreground'

/**
 * The header's five groups from lg up. Each is a button that opens one panel; the panel
 * follows its button in the page, so Tab walks into it. Escape closes and returns focus;
 * leaving by Tab, a click outside or a route change closes. Click alone does everything.
 */
export default function Mega() {
  const [open, setOpen] = useState<string | null>(null)
  const [enter, setEnter] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const { key } = useLocation()

  useEffect(() => setOpen(null), [key])

  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(null)
      nav.current?.querySelector<HTMLElement>(`[data-group="${open}"]`)?.focus()
    }
    const away = (e: PointerEvent) => {
      if (!nav.current?.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener('keydown', esc)
    document.addEventListener('pointerdown', away)
    return () => {
      document.removeEventListener('keydown', esc)
      document.removeEventListener('pointerdown', away)
    }
  }, [open])

  // ArrowDown opens a group and puts focus on its first item.
  useEffect(() => {
    if (!open || !enter) return
    nav.current?.querySelector<HTMLElement>(`#panel-${open} a`)?.focus()
    setEnter(false)
  }, [open, enter])

  return (
    <nav ref={nav} aria-label="Main" className="ml-4 hidden lg:block xl:ml-10">
      <ul className="flex items-center gap-1 xl:gap-2">
        {HEADER_GROUPS.map((g) => {
          const isOpen = open === g.title
          return (
            <li
              key={g.title}
              onBlur={(e) => {
                if (isOpen && !e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(null)
              }}
            >
              <button
                type="button"
                data-group={g.title}
                className={buttonCls}
                aria-expanded={isOpen}
                aria-controls={`panel-${g.title}`}
                onClick={() => setOpen(isOpen ? null : g.title)}
                onKeyDown={(e) => {
                  if (e.key !== 'ArrowDown') return
                  e.preventDefault()
                  setOpen(g.title)
                  setEnter(true)
                }}
              >
                {g.title}
                <Chevron open={isOpen} />
              </button>
              <div
                id={`panel-${g.title}`}
                role="group"
                aria-label={g.title}
                hidden={!isOpen}
                className="absolute inset-x-0 top-full border-b border-border bg-background shadow-lg"
              >
                <ul className="grid gap-1 px-9 py-4 lg:grid-cols-2 xl:grid-cols-3">
                  {g.items.map((item) => (
                    <li key={item.label}>
                      <Item
                        item={item}
                        onGo={() => {
                          // The panel is about to hide with focus inside it: give focus back to its button, not to <body>.
                          nav.current?.querySelector<HTMLElement>(`[data-group="${g.title}"]`)?.focus()
                          setOpen(null)
                        }}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
