import { Link } from 'react-router'
import Card from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import Reveal from '@/components/ui/reveal'
import Section, { Eyebrow, H2, Label } from '@/components/ui/section'
import { inlineLink, textLink } from '@/components/ui/button'
import { POAI_SPEC } from '@/lib/links'

const REQUIRED = ['Graph binding', 'Challenge coverage', 'Data availability', 'Finality delay', 'Verifiable metering'] as const

export default function Soundness() {
  return (
    <Section id="soundness">
      <Reveal>
        <Eyebrow>Proof of AI soundness</Eyebrow>
        <div className="mb-6"><Tag is="Designed" /></div>
        <H2>A wrong product is caught, with a bound.</H2>
        <p className="mt-4 max-w-[64ch] text-xl leading-relaxed text-muted-foreground">The protocol is designed and not active. The error bound is the paper&rsquo;s, and the list beside it is what the rest of the security story still needs.</p>
      </Reveal>
      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        <Reveal className="h-full">
          <Card className="h-full p-6 md:p-8">
            <Label>The check</Label>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              The check, its error bound and its limits are written once, on <Link to="/proof-of-ai" className={inlineLink}>Proof of AI</Link>.
            </p>
          </Card>
        </Reveal>
        <Reveal index={1} className="h-full">
          <Card className="h-full p-6 md:p-8">
            <Label>What production security also requires</Label>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-lg leading-relaxed text-foreground marker:text-muted-foreground">
              {REQUIRED.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">Secure enclave evidence is optional, for confidential workloads. It is not the definition of Proof of AI.</p>
            <a href={POAI_SPEC} className={`${textLink} mt-2`}>Proof of AI spec</a>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
