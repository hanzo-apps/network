import { Link } from 'react-router'
import Reveal from '@/components/ui/reveal'
import Section, { Eyebrow, H2, Label } from '@/components/ui/section'
import Tag from '@/components/ui/tag'
import { textLink } from '@/components/ui/button'
import { CO_OWN, FOUNDATIONS } from '@/lib/foundations'

/** What the headline rests on: five rows, each with how real it is today, then the one sentence on "co-own". */
export default function Foundations() {
  return (
    <Section id="foundations">
      <Reveal>
        <Eyebrow>Co-create, co-own</Eyebrow>
        <H2>What that rests on.</H2>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
          The headline names a direction. These five things are what it stands on, each tagged with how real it is today.
        </p>
      </Reveal>
      <ul className="mt-12 border-b border-border md:mt-16">
        {FOUNDATIONS.map((f, i) => (
          <li key={f.name} className="border-t border-border">
            <Reveal index={i} className="grid gap-x-8 gap-y-3 py-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,9fr)_minmax(0,4fr)] lg:py-7">
              <div className="flex flex-col items-start gap-3">
                <h3 className="text-2xl font-semibold tracking-[-0.01em]">{f.name}</h3>
                <Tag is={f.tag} />
              </div>
              <p className="text-base leading-relaxed text-muted-foreground">{f.text}</p>
              <p className="flex flex-wrap content-start gap-x-6 lg:justify-end">
                {f.links.map((l) => (
                  <Link key={l.to} to={l.to} className={textLink}>
                    {l.label}
                  </Link>
                ))}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal className="mt-10 max-w-[72ch]">
        <Label as="p" tone="strong">
          Co-own, today
        </Label>
        <p className="mt-3 text-lg leading-relaxed text-foreground">{CO_OWN}</p>
      </Reveal>
    </Section>
  )
}
