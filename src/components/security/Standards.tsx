import Card from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import Reveal from '@/components/ui/reveal'
import Section, { Eyebrow, H2, Label } from '@/components/ui/section'
import { textLink } from '@/components/ui/button'
import { SECURITY_HIPS } from '@/lib/security'

export default function Standards() {
  return (
    <Section id="standards">
      <Reveal>
        <Eyebrow>Security standards</Eyebrow>
        <H2>The proposals behind the keys.</H2>
        <p className="mt-4 max-w-[64ch] text-xl leading-relaxed text-muted-foreground">
          Each HIP&rsquo;s implementation field is shown as written. The tag is ours: In progress when the HIP reports an implementation we have not confirmed on this chain, Designed when it reports none.
        </p>
      </Reveal>
      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SECURITY_HIPS.map((h, i) => (
          <li key={h.id}>
            <Reveal index={i} className="h-full">
              <Card className="flex h-full flex-col items-start p-6">
                <div className="flex w-full flex-wrap items-center justify-between gap-2">
                  <Label>{h.id}</Label>
                  <Tag is={h.tag} />
                </div>
                <h3 className="mt-5 text-balance text-xl font-semibold tracking-[-0.01em]">{h.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {h.implementation ? `Implementation: ${h.implementation}.` : 'No implementation stated.'}
                </p>
                {h.note && <p className="mt-2 text-base leading-relaxed text-muted-foreground">{h.note}</p>}
                <a href={h.href} className={`${textLink} mt-2`}>{h.id}</a>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
