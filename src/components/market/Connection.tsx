import { Link } from 'react-router'
import Card from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import Reveal from '@/components/ui/reveal'
import Section, { Eyebrow, H2, Label } from '@/components/ui/section'
import { inlineLink, textLink } from '@/components/ui/button'
import { FAMILY } from '@/lib/family'
import { ALIKE, AREAS, FLOWS, type More } from '@/lib/market'

const market = FAMILY.find((m) => m.label === 'Market')!

function Read({ more }: { more: More }) {
  const cls = `${inlineLink} mt-3 inline-flex min-h-11 items-center text-sm`
  return more.href.startsWith('/') ? (
    <Link to={more.href} className={cls}>{more.label}</Link>
  ) : (
    <a href={more.href} className={cls}>{more.label}</a>
  )
}

/** How hanzo.market's work and payments relate to the network: compute, verification, settlement, each part tagged from lib/market.ts. */
export default function Connection() {
  return (
    <Section id="market">
      <Reveal>
        <Eyebrow>Market</Eyebrow>
        <H2>hanzo.market and the network.</H2>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
          {market.blurb} This is how that work and its payments relate to the network, and how real each part is today.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-3">
        {AREAS.map((area, a) => (
          <div key={area.name} data-area={area.name}>
            <Label as="p" tone="strong">{area.name}</Label>
            <ul className="mt-4 grid gap-4">
              {area.parts.map((p, i) => (
                <li key={p.title} data-part={p.title}>
                  <Reveal index={a + i} className="h-full">
                    <Card className="h-full p-6">
                      <Tag is={p.tag} />
                      <h3 className="mt-3 text-xl font-semibold">{p.title}</h3>
                      <p className="mt-2 text-muted-foreground">{p.text}</p>
                      {p.more && <Read more={p.more} />}
                    </Card>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Reveal className="mt-12 md:mt-16">
        <p className="max-w-[60ch] text-lg leading-relaxed text-muted-foreground">{ALIKE}</p>
        <ul aria-label="On hanzo.market" className="mt-4 flex flex-wrap gap-x-6">
          {FLOWS.map((f) => (
            <li key={f.href}>
              <a href={f.href} className={textLink}>{f.label}</a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
