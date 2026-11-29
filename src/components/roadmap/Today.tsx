import Card from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import Section, { Eyebrow, H2, Label } from '@/components/ui/section'
import { textLink } from '@/components/ui/button'
import { RUNNING } from '@/lib/roadmap'

/** The first section of the page: no entrance animation. */
export default function Today() {
  return (
    <Section id="today">
      <Eyebrow>Running today</Eyebrow>
      <H2>What is already live.</H2>
      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {RUNNING.map((r) => (
          <li key={r.title}>
            <Card className="flex h-full flex-col items-start p-6">
              <div className="flex w-full flex-wrap items-center justify-between gap-2">
                <Label>{r.label}</Label>
                <Tag is={r.tag} />
              </div>
              <h3 className="mt-5 text-balance text-xl font-semibold tracking-[-0.01em]">{r.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{r.text}</p>
              <a href={r.source.href} className={`${textLink} mt-2`}>{r.source.name}</a>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  )
}
