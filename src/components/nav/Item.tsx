import { Link } from 'react-router'
import type { MenuItem } from '@/lib/menu'

/** One destination in a header panel or the drawer: its label and its one line. */
export default function Item({ item, onGo }: { item: MenuItem; onGo: () => void }) {
  const cls =
    'flex min-h-11 flex-col justify-center rounded-md px-3 py-2 text-foreground no-underline transition-colors duration-150 hover:bg-foreground/5'
  const body = (
    <>
      <span className="text-sm font-medium">
        {item.label}
        {item.kind === 'link' && <span aria-hidden> ↗</span>}
      </span>
      <span className="text-[13px] leading-snug text-muted-foreground">{item.blurb}</span>
    </>
  )
  if (item.kind === 'page')
    return (
      <Link to={item.href} className={cls} onClick={onGo}>
        {body}
      </Link>
    )
  return (
    <a
      href={item.href}
      className={cls}
      onClick={onGo}
      {...(item.kind === 'link' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {body}
    </a>
  )
}
