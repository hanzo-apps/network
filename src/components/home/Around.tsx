import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import Card from '@/components/ui/card'
import Reveal from '@/components/ui/reveal'
import Section, { Eyebrow, H2, Label } from '@/components/ui/section'
import Tag from '@/components/ui/tag'
import { textLink } from '@/components/ui/button'
import { entry } from '@/lib/ecosystem'

/** Four live entries from the ecosystem list; the rest are on /ecosystem. */
const PICKS = ['Hanzo AI', 'Zen models', 'Docs', 'Chain explorer'].map(entry)

export default function Around() {
  return (
    <Section id="ecosystem">
      <Reveal>
        <Eyebrow>Ecosystem</Eyebrow>
        <H2>Around the network.</H2>
      </Reveal>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 md:gap-6">
        {PICKS.map((e, i) => (
          <li key={e.name}>
            <Reveal index={i} className="h-full">
              <Card className="relative flex h-full flex-col items-start p-6">
                <Tag is={e.tag} />
                <h3 className="mt-4 text-xl font-semibold">
                  <a href={e.href} className="after:absolute after:inset-0 after:content-['']">
                    {e.name}
                  </a>
                </h3>
                <p className="mt-2 flex-1 text-base leading-relaxed text-muted-foreground">{e.text}</p>
                <Label as="span" className="mt-4 flex items-center gap-2 normal-case tracking-normal">
                  {e.host}
                  <ArrowUpRight aria-hidden size={14} className="shrink-0" />
                </Label>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal className="mt-6">
        <Link to="/ecosystem" className={textLink}>
          All of the ecosystem
        </Link>
      </Reveal>
    </Section>
  )
}
