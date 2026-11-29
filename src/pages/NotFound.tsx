import { Link } from 'react-router'
import { textLink } from '@/components/ui/button'
import { container, Eyebrow, H1 } from '@/components/ui/section'
import { PAGES } from '@/lib/routes'

/** Any address this site does not own. Shell sets its head (noindex) and the host answers 200 on the SPA fallback, so the page says so itself. */
export default function NotFound({ routed }: { routed: readonly string[] }) {
  const links = PAGES.filter((p) => p.path !== '/' && routed.includes(p.path))
  return (
    <div className="pt-[72px] md:pt-32">
      <header className={`${container} pb-[72px] md:pb-32`}>
        <Eyebrow>404</Eyebrow>
        <H1>Page not found</H1>
        <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">
          There is no page at this address. Start from the home page or one of the sections below.
        </p>
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
          <li>
            <Link to="/" className={textLink}>Home</Link>
          </li>
          {links.map((p) => (
            <li key={p.path}>
              <Link to={p.path} className={textLink}>{p.label}</Link>
            </li>
          ))}
        </ul>
      </header>
    </div>
  )
}
