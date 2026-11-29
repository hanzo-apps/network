import Card from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import Reveal from '@/components/ui/reveal'
import Section, { Eyebrow, H2, Label } from '@/components/ui/section'
import { textLink } from '@/components/ui/button'
import { GATED } from '@/lib/roadmap'

export default function Gated() {
  return (
    <Section id="gates">
      <Reveal>
        <Eyebrow>Proof of AI activation</Eyebrow>
        <H2>Each phase opens when its gates pass.</H2>
        <p className="mt-4 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">Mining stays disabled until every gate on this list has passed. A gate is a test, an audit or a governance decision, never a calendar.</p>
      </Reveal>
      <ol className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2">
        {GATED.map((p, i) => (
          <li key={p.title}>
            <Reveal index={i} className="h-full">
              <Card className="flex h-full flex-col items-start p-6">
                <div className="flex w-full flex-wrap items-center justify-between gap-2">
                  <Label>{p.label}</Label>
                  <Tag is={p.tag} />
                </div>
                <h3 className="mt-5 text-balance text-xl font-semibold tracking-[-0.01em]">{p.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{p.text}</p>
                <Label className="mt-6">Gate</Label>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-foreground marker:text-muted-foreground">
                  {p.gates.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
                <p className="mt-4 flex flex-wrap gap-x-6">
                  <a href={p.source.href} className={textLink}>{p.source.name}</a>
                  {p.also && <a href={p.also.href} className={textLink}>{p.also.name}</a>}
                </p>
              </Card>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
