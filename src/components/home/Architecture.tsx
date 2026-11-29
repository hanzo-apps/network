import { Link } from 'react-router'
import Card from '@/components/ui/card'
import Reveal from '@/components/ui/reveal'
import Section, { Eyebrow, H2, Label } from '@/components/ui/section'
import Tag from '@/components/ui/tag'
import { textLink } from '@/components/ui/button'
import { NETWORKS } from '@/lib/networks'
import type { Status } from '@/lib/status'

const MAIN = NETWORKS[0]

type Part = { n: string; name: string; tag: Status; text: string }

/** hanzod and the chain from the public hanzoai/node repo (its README and daemon); Proof of AI from docs/proof-of-ai.md. */
const PARTS: Part[] = [
  { n: '1', name: 'hanzod', tag: 'Live', text: 'One daemon on each machine. It runs the dev runtime and local inference; its opt-in chain validator is not started by the current release yet.' },
  { n: '2', name: 'The Hanzo chain', tag: 'Live', text: `Chain ${MAIN.chainId} answers on its public RPC, with ${MAIN.currency} as its native coin; its client is hanzod.` },
  { n: '3', name: 'Proof of AI settlement', tag: 'Designed', text: 'A provider commits a job’s output and ordinary CPUs check the matrix products. The receipt settles on the chain. Rewards stay off until the launch gates pass.' },
]

export default function Architecture() {
  return (
    <Section id="architecture">
      <Reveal>
        <Eyebrow>How it fits</Eyebrow>
        <H2>One daemon, one chain, one check.</H2>
      </Reveal>
      <ol className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-6">
        {PARTS.map((p, i) => (
          <li key={p.name}>
            <Reveal index={i} className="h-full">
              <Card className="flex h-full flex-col items-start p-6 md:p-8">
                <Label as="span">Part {p.n}</Label>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.01em]">{p.name}</h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground">{p.text}</p>
                <p className="mt-5">
                  <Tag is={p.tag} />
                </p>
              </Card>
            </Reveal>
          </li>
        ))}
      </ol>
      <Reveal className="mt-6 flex flex-wrap gap-x-8 md:mt-8">
        <Link to="/network" className={textLink}>
          The network
        </Link>
        <Link to="/proof-of-ai" className={textLink}>
          Proof of AI
        </Link>
      </Reveal>
    </Section>
  )
}
