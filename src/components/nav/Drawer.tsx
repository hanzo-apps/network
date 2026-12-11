import { useState } from 'react'
import { buttonClass } from '@/components/ui/button'
import { CONSOLE, ZOO_FOUNDATION } from '@/lib/links'
import { HEADER_GROUPS } from '@/lib/menu'
import Chevron from './Chevron'
import Family from './Family'
import Item from './Item'

/** The header below lg: the Hanzo family, each group a disclosure, then Foundation and Console. */
export default function Drawer({ onGo }: { onGo: () => void }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <nav
      id="menu"
      aria-label="Menu"
      className="max-h-[calc(100dvh-60px)] overflow-y-auto border-t border-border px-5 pb-5 md:px-8 lg:hidden"
    >
      <Family look="list" className="border-b border-border py-3" />
      <ul className="flex flex-col">
        {HEADER_GROUPS.map((g) => {
          const isOpen = open === g.title
          return (
            <li key={g.title} className="border-b border-border">
              <button
                type="button"
                className="flex h-12 w-full items-center justify-between rounded-sm text-base text-foreground"
                aria-expanded={isOpen}
                aria-controls={`drawer-${g.title}`}
                onClick={() => setOpen(isOpen ? null : g.title)}
              >
                {g.title}
                <Chevron open={isOpen} />
              </button>
              <div id={`drawer-${g.title}`} hidden={!isOpen}>
                <ul className="pb-3">
                  {g.items.map((item) => (
                    <li key={item.label}>
                      <Item item={item} onGo={onGo} />
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          )
        })}
      </ul>
      <a
        href={ZOO_FOUNDATION}
        className="flex h-12 items-center rounded-sm text-base text-foreground no-underline"
      >
        Foundation
      </a>
      <a href={CONSOLE} className={`${buttonClass('secondary')} w-full`}>
        Console
      </a>
    </nav>
  )
}
