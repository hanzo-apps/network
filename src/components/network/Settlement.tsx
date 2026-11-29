import { Link } from 'react-router'
import Card from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import Reveal from '@/components/ui/reveal'
import Section, { Eyebrow, H2, Label } from '@/components/ui/section'
import { inlineLink, textLink } from '@/components/ui/button'
import { POAI_SPEC } from '@/lib/links'

const STAGES = [
  { name: 'A-Chain', role: 'Admits and validates', text: 'It fixes the job, its consumer, reward and destination, then validates that the bound work was performed and finalizes one receipt. It is the only mining authority.' },
  { name: 'Z-Chain', role: 'Settles', text: 'It batches the finalized receipt through P3Q, a Plonky3-derived, pairing-free STARK/FRI settlement rollup. It does not admit mining work.' },
  { name: 'Lux Quasar', role: 'Finalizes', text: 'It orders and finalizes the A-Chain and Z-Chain state.' },
  { name: 'Destination', role: 'Pays out', text: 'Warp/Teleport, a native boundary or an authenticated relay carries the receipt to the chain named before mining. The destination consumes it exactly once and never mines.' },
] as const

/** The designed settlement path as an ordered list. Each stage is real text; the rule between them is drawn by CSS. */
export default function Settlement() {
  return (
    <Section id="settlement" glow>
      <Reveal>
        <Eyebrow>Settlement</Eyebrow>
        <div className="flex flex-wrap items-center gap-4">
          <H2>How Proof of AI settles.</H2>
          <Tag is="Designed" />
        </div>
        <p className="mt-4 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">
          This is the design in the Proof of AI spec, not a live system. Proof of AI consensus exists only on the A-Chain; the other stages carry its decision.
        </p>
      </Reveal>
      <ol className="mt-12 grid gap-4 md:mt-16 md:grid-cols-4">
        {STAGES.map((s, i) => (
          <li key={s.name} className="relative">
            <Reveal index={i} className="h-full">
              <Card className="h-full p-6">
                <Label>
                  Stage {i + 1}
                </Label>
                <h3 className="mt-3 text-2xl font-semibold">{s.name}</h3>
                <p className="mt-1 font-mono text-sm uppercase tracking-[0.12em] text-foreground">{s.role}</p>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{s.text}</p>
              </Card>
            </Reveal>
            {i < STAGES.length - 1 && (
              <span aria-hidden className="absolute -bottom-4 left-1/2 h-4 w-px bg-border-strong md:-right-4 md:bottom-auto md:left-auto md:top-1/2 md:h-px md:w-4" />
            )}
          </li>
        ))}
      </ol>
      <Reveal className="mt-10">
        <p className="max-w-[70ch] text-lg leading-relaxed text-muted-foreground">
          "Mine into any chain" means choosing the payout destination on the A-Chain job. It never means another chain can mine or mint on its own. The seven steps, and what is implemented, are on{' '}
          <Link to="/proof-of-ai" className={inlineLink}>Proof of AI</Link>.
        </p>
        <a href={POAI_SPEC} className={`${textLink} mt-2`}>The spec on GitHub</a>
      </Reveal>
    </Section>
  )
}
