import { FAMILY, HERE } from '@/lib/family'
import { navLink } from '@/components/ui/button'

/**
 * Apps · Market · Network: the Hanzo family, the same three words on all three sites.
 * `bar` is the header's inline row; `list` puts each one's line under it (the drawer and the footer).
 * Network is this site, marked current. Each opens in the same tab: it is a move between sites, not an aside.
 */
export default function Family({ look, className = '' }: { look: 'bar' | 'list'; className?: string }) {
  return (
    <nav aria-label="Hanzo family" className={className}>
      <ul className={look === 'bar' ? 'flex items-center xl:gap-1' : 'grid gap-1 sm:grid-cols-3'}>
        {FAMILY.map((m) => {
          const here = m.label === HERE
          return (
            <li key={m.label}>
              {look === 'bar' ? (
                <a
                  href={m.href}
                  aria-current={here ? 'true' : undefined}
                  title={m.blurb}
                  className={`${navLink} inline-flex h-11 items-center px-1.5 xl:px-2 ${here ? 'text-foreground' : ''}`}
                >
                  {m.label}
                </a>
              ) : (
                <a
                  href={m.href}
                  aria-current={here ? 'true' : undefined}
                  className="flex min-h-11 flex-col justify-center rounded-md py-2 text-foreground no-underline transition-colors duration-150 hover:bg-foreground/5 sm:px-3"
                >
                  <span className="text-sm font-medium">
                    {m.label}
                    {here && <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">You are here</span>}
                  </span>
                  <span className="text-[13px] leading-snug text-muted-foreground">{m.blurb}</span>
                </a>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
