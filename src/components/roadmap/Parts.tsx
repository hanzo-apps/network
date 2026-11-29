import Card from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import Reveal from '@/components/ui/reveal'
import Section, { Eyebrow, H2 } from '@/components/ui/section'
import { textLink } from '@/components/ui/button'
import { PILLARS } from '@/lib/pillars'

export default function Parts() {
  return (
    <Section id="parts">
      <Reveal>
        <Eyebrow>The six parts</Eyebrow>
        <H2>Where each part stands.</H2>
        <p className="mt-4 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">The status of each part, as its own source shows it. These sources set no gate, so none is listed.</p>
      </Reveal>
      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PILLARS.map((p, i) => (
          <li key={p.title}>
            <Reveal index={i} className="h-full">
              <Card className="flex h-full flex-col items-start p-6">
                <Tag is={p.tag} />
                <h3 className="mt-5 text-balance text-xl font-semibold tracking-[-0.01em]">{p.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{p.text}</p>
                <a href={p.href} className={`${textLink} mt-2`}>{p.link}</a>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
