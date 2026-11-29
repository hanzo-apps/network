import Card from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import Reveal from '@/components/ui/reveal'
import Section, { Eyebrow, H2, Label } from '@/components/ui/section'
import { textLink } from '@/components/ui/button'
import { GO_VERIFIER, POAI_PDF, WHITEPAPER_PDF } from '@/lib/links'

const math = 'font-mono text-foreground'

const REQUIRED = ['Graph binding', 'Challenge coverage', 'Data availability', 'Finality delay', 'Verifiable metering'] as const

export default function Soundness() {
  return (
    <Section id="soundness">
      <Reveal>
        <Eyebrow>Proof of AI soundness</Eyebrow>
        <div className="mb-6"><Tag is="Designed" /></div>
        <H2>A wrong product is caught, with a bound.</H2>
        <p className="mt-4 max-w-[64ch] text-xl leading-relaxed text-muted-foreground">The protocol is designed and not active. These are the error bounds the paper proves for one check, and what the rest of the security story still needs.</p>
      </Reveal>
      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        <Reveal className="h-full">
          <Card className="h-full p-6 md:p-8">
            <Label>The check</Label>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              After the provider commits <span className={math}>C = A·B</span>, a random vector <span className={math}>r</span> is drawn and a CPU checks <span className={math}>A(Br) = Cr</span> in quadratic work. A wrong product survives with probability at most{' '}
              <span className={math}>1/p</span> per vector, where <span className={math}>p = 2⁶¹ − 1</span>. Two vectors bring that to at most <span className={math}>2⁻¹²²</span>.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">A Go verifier for the matrix checks is published. The check proves one opened product, not a whole model run.</p>
            <p className="mt-2 flex flex-wrap gap-x-6">
              <a href={POAI_PDF} className={textLink}>Proof of AI paper</a>
              <a href={GO_VERIFIER} className={textLink}>Go verifier</a>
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
            <a href={WHITEPAPER_PDF} className={`${textLink} mt-2`}>Whitepaper, section 9.8</a>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
