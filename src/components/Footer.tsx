import { Link } from 'react-router'
import {
  AUP,
  BLUESKY,
  DISCORD,
  FACEBOOK,
  GITHUB_ORG,
  INSTAGRAM,
  LINKEDIN,
  PRIVACY,
  REDDIT,
  TELEGRAM,
  TERMS,
  TIKTOK,
  X,
} from '@/lib/links'
import { FOOTER_GROUPS, HANZO_GROUP, type MenuGroup, type MenuItem } from '@/lib/menu'
import { PrivacyChoicesIcon } from './Consent'

type FooterLink = { label: string; href: string; external?: boolean }

const linkCls =
  'flex min-h-6 min-w-6 items-center py-0.5 text-[13px] leading-[1.38] text-muted-foreground no-underline transition-colors duration-150 hover:text-foreground'

function Entry({ item }: { item: MenuItem }) {
  const cls = `${linkCls}${item.secondary ? ' text-[12px]' : ''}`
  if (item.kind === 'page')
    return (
      <Link to={item.href} className={cls}>
        {item.label}
      </Link>
    )
  return (
    <a
      href={item.href}
      className={cls}
      {...(item.kind === 'link' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {item.label}
      {item.kind === 'link' && !item.secondary ? ' \u2197' : ''}
    </a>
  )
}

function Column({ group }: { group: MenuGroup }) {
  return (
    <nav aria-label={group.title} className="flex min-w-0 flex-col gap-0.5">
      <h2 className="inline-flex min-h-6 items-center pb-1 text-[13.5px] font-semibold text-foreground">{group.title}</h2>
      <ul className="flex flex-col">
        {group.items.map((item) => (
          <li key={item.label}>
            <Entry item={item} />
          </li>
        ))}
      </ul>
    </nav>
  )
}

const SOCIALS: FooterLink[] = [
  { label: 'Discord', href: DISCORD, external: true },
  { label: 'Telegram', href: TELEGRAM, external: true },
  { label: 'X', href: X, external: true },
  { label: 'GitHub', href: GITHUB_ORG, external: true },
  { label: 'LinkedIn', href: LINKEDIN, external: true },
  { label: 'Facebook', href: FACEBOOK, external: true },
  { label: 'Bluesky', href: BLUESKY, external: true },
  { label: 'Reddit', href: REDDIT, external: true },
  { label: 'TikTok', href: TIKTOK, external: true },
  { label: 'Instagram', href: INSTAGRAM, external: true },
]

export default function Footer() {
  return (
    <footer
      data-slot="footer"
      className="flex w-full flex-col gap-3.5 overflow-hidden border-t border-border bg-background px-[clamp(20px,2.5vw,36px)] pt-[clamp(28px,3vw,40px)] pb-[18px]"
    >
      <div className="grid w-full grid-cols-2 gap-x-3 gap-y-6 min-[390px]:grid-cols-3 sm:gap-x-6 lg:grid-cols-7 lg:gap-x-5">
        {[...FOOTER_GROUPS, HANZO_GROUP].map((g) => (
          <Column key={g.title} group={g} />
        ))}
      </div>

      <div className="flex w-full flex-col border-t border-border pt-3">
        <nav
          aria-label="Hanzo Social Channels"
          data-slot="footer-socials"
          className="flex w-full flex-wrap items-center gap-x-5 gap-y-2 md:justify-between md:gap-x-4"
        >
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-6 min-w-6 items-center py-0.5 text-[13px] leading-[1.35] text-muted-foreground no-underline transition-colors duration-150 hover:text-foreground"
            >
              {s.label} ↗
            </a>
          ))}
        </nav>
      </div>

      <div className="flex min-h-[30px] w-full flex-wrap items-center gap-x-4 gap-y-2 pt-0.5 pr-[36px] sm:pr-[42px]">
        <span className="text-[13px] text-muted-foreground">© {new Date().getFullYear()} Hanzo AI Inc</span>
        <nav aria-label="Terms & Policies" className="flex min-w-0 flex-wrap items-center gap-x-[22px] gap-y-2 sm:ml-auto">
          <a href={TERMS} className="inline-flex min-h-6 items-center text-[13px] leading-[1.35] text-muted-foreground no-underline transition-colors duration-150 hover:text-foreground">
            Terms
          </a>
          <a href={PRIVACY} className="inline-flex min-h-6 items-center text-[13px] leading-[1.35] text-muted-foreground no-underline transition-colors duration-150 hover:text-foreground">
            Privacy
          </a>
          <a href={AUP} className="inline-flex min-h-6 items-center text-[13px] leading-[1.35] text-muted-foreground no-underline transition-colors duration-150 hover:text-foreground">
            Usage policy
          </a>
          {/* The cookie sheet: components/Consent.tsx answers #choices. */}
          <a href="#choices" className="inline-flex min-h-6 items-center gap-1.5 text-[13px] leading-[1.35] text-muted-foreground no-underline transition-colors duration-150 hover:text-foreground">
            <PrivacyChoicesIcon height={12} />
            Privacy choices
          </a>
        </nav>
      </div>
    </footer>
  )
}
