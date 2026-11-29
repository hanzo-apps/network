import type { ReactNode } from 'react'
import { Link } from 'react-router'
import Compare from '@/components/Compare'
import Card from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import Reveal from '@/components/ui/reveal'
import Section, { Eyebrow, H2 } from '@/components/ui/section'
import { inlineLink, textLink } from '@/components/ui/button'
import { HIP_0901, POAI_PDF, POAI_SPEC, WHITEPAPER } from '@/lib/links'
import { CAP, shortAI } from '@/lib/supply'

const math = 'whitespace-nowrap font-mono text-[0.9em] text-foreground'

const STEPS = [
  'A-Chain admits the useful job and fixes its consumer, proof policy, reward, destination chain and destination recipient.',
  'A CPU or GPU provider executes the job and commits the result and transcript.',
  'A-Chain PoAI consensus validates that the bound work was actually performed, consumes the global work nullifier and finalizes one receipt.',
  'Z-Chain batches the finalized receipt transition through P3Q, a Plonky3-derived, pairing-free STARK/FRI settlement rollup. It compresses and settles an A-Chain decision; it does not admit mining work or decide that the job was useful.',
  'Lux Quasar orders and finalizes the A-Chain and Z-Chain state. The activated post-quantum validator policy authenticates the settlement root.',
  'Warp/Teleport, a native boundary or an authenticated relay carries the Z-settled receipt and inclusion proof to the destination named before mining.',
  'The destination verifies and consumes the receipt exactly once. It never accepts raw work or runs an independent mining verifier.',
]

const CHECKS = [
  'exactly replay small jobs;',
  'verify Merkle-bound graph openings;',
  'check an opened matrix product with Freivalds in quadratic rather than cubic work;',
  'challenge withheld or inconsistent transcript data; or',
  'verify an activated post-quantum succinct proof when that backend is ready.',
]

const FARMING = ['a self-reported GPU-hour', 'a miner-created circular job', 'a copied output', 'a signature alone']

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <Card className="p-6 md:p-8">
    <h3 className="text-3xl font-semibold tracking-[-0.01em]">{title}</h3>
    <div className="mt-4 max-w-[70ch] space-y-4 text-lg leading-relaxed text-muted-foreground">{children}</div>
  </Card>
)

/** Everything in docs/proof-of-ai.md that is a design. */
export default function Designed() {
  return (
    <Section id="designed" glow>
      <Reveal>
        <Eyebrow>Design</Eyebrow>
        <div className="flex flex-wrap items-center gap-4">
          <H2>Designed, not live.</H2>
          <Tag is="Designed" />
        </div>
        <p className="mt-4 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">
          Hanzo Proof of AI turns real AI workloads into mineable work. A provider keeps its ordinary workload payment and may also earn a declining AI reward by producing evidence that the exact admitted computation was done. This is not a synthetic matrix puzzle: the mined work is the requested model execution.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 md:mt-16">
        <Reveal>
          <Block title="CPU-verifiable useful work">
            <p>The miner commits the model, input, output, execution graph, transcript and metering before an unpredictable challenge is derived. CPU validators can then:</p>
            <ul className="list-disc space-y-1 pl-6">
              {CHECKS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p>
              About 95% of a model's forward pass is matrix multiplication. After the provider commits <span className={math}>C = A·B</span>, a random vector <span className={math}>r</span> is drawn and <span className={math}>A(Br) = Cr</span> is checked. A wrong product slips through with probability at most <span className={math}>1/p</span> per vector, where <span className={math}>p = 2⁶¹ − 1</span>; two vectors bring that to at most <span className={math}>2⁻¹²²</span>. The committed trace frontier is about 768 bytes.
            </p>
            <p className="text-base">
              A local Freivalds check does not automatically prove a whole model run. Production security also requires graph binding, challenge coverage, data availability, finality delay and verifiable metering. TEE evidence is optional for confidential workloads and is not the definition of Proof of AI.
            </p>
            <a href={POAI_PDF} className={textLink}>Proof of AI paper</a>
          </Block>
        </Reveal>

        <Reveal>
          <Block title="The job lifecycle">
            <p>One mining authority, P3Q settlement, omnichain payout. Proof of AI consensus exists only on the Lux A-Chain.</p>
            <ol className="space-y-4">
              {STEPS.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span aria-hidden className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border font-mono text-sm text-foreground">{i + 1}</span>
                  <span className="min-w-0 text-foreground">
                    <span className="sr-only">Step {i + 1}. </span>
                    {s}
                  </span>
                </li>
              ))}
            </ol>
            <p>
              "Mine into any chain" therefore means choosing the payout destination on the A-Chain job. It never means another chain can mine or mint independently. How the stages fit the chains is on{' '}
              <Link to="/network" className={inlineLink}>Network</Link>.
            </p>
          </Block>
        </Reveal>

        <Reveal>
          <Block title="P3Q maturity boundary">
            <p>
              P3Q is the intended Z-Chain proof-compression substrate. Production succinct settlement requires the exact PoAI AIR, recursive batch policy, A-to-Z state binding, verifier, audits and protocol activation.
            </p>
            <p>
              Until those gates pass, Z-Chain may checkpoint only an independently authenticated, already-final A-Chain receipt root and must not claim that a generic P3Q component proves the underlying AI workload.
            </p>
          </Block>
        </Reveal>

        <Reveal>
          <Block title="Anti-farming requirements">
            <p>The subsidy is not awarded for {FARMING.join(', ')}.</p>
            <p>
              Eligibility requires independently admitted demand or a governed network-service budget, job-specific execution evidence, verifiable metering, global nullifier consumption and compliance with the active era cap. These rules must be implemented and tested before mining is enabled.
            </p>
          </Block>
        </Reveal>

        <Reveal>
          <Block title="Monetary policy">
            <p className="flex flex-wrap items-center gap-3">
              <Tag is="Designed" />
              <span>AI has a hard maximum nominal supply of {shortAI(CAP)}. The exact halving interval and reward-weighting formula must be fixed before activation and keyed to finalized A-Chain height.</span>
            </p>
            <p>
              The pool, the eras and the burn are on <Link to="/economics" className={inlineLink}>Economics</Link>.
            </p>
          </Block>
        </Reveal>

        <Reveal>
          <Card className="p-6 md:p-10">
            <Compare />
          </Card>
        </Reveal>
      </div>

      <Reveal className="mt-10 md:mt-12">
        <p className="flex flex-wrap gap-x-6">
          <a href={HIP_0901} className={textLink}>HIP-0901, a draft</a>
          <a href={WHITEPAPER} className={textLink}>Whitepaper</a>
          <a href={POAI_SPEC} className={textLink}>The spec on GitHub</a>
        </p>
      </Reveal>
    </Section>
  )
}
