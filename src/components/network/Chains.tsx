import type { ReactNode } from 'react'
import Card from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import Section, { H2, Label } from '@/components/ui/section'
import { inlineLink } from '@/components/ui/button'
import { useChain } from '@/lib/chain'
import { asOf, count } from '@/lib/format'
import { NODE_REPO } from '@/lib/links'
import { NETWORKS } from '@/lib/networks'

type Network = (typeof NETWORKS)[number]

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex flex-col gap-1 border-t border-border py-3 first:border-t-0">
    <Label as="dt">{label}</Label>
    <dd className="min-h-6 break-words tabular-nums">{children}</dd>
  </div>
)

/** The latest block of one RPC: loading, the height with the time it was read, or "unavailable". */
function Height({ rpc }: { rpc: string }) {
  const s = useChain(rpc)
  if (s.status === 'loading') return <span className="text-muted-foreground">Reading the chain</span>
  if (s.status === 'down') return <span className="text-muted-foreground">unavailable</span>
  return (
    <>
      <span className="text-2xl font-semibold">{count(s.height)}</span>
      <span className="mt-1 block text-sm text-muted-foreground">as of {asOf(s.at)}</span>
    </>
  )
}

const Chain = ({ n }: { n: Network }) => (
  <Card className="h-full p-6">
    <div className="flex items-center justify-between gap-2">
      <h3 className="text-2xl font-semibold">{n.name}</h3>
      {n.rpc && <Tag is="Live" />}
    </div>
    <dl className="mt-4">
      <Row label="Chain ID">{n.chainId}</Row>
      <Row label="Native coin">{n.currency ?? <span className="text-muted-foreground">none named</span>}</Row>
      <Row label="Latest block">
        {n.rpc ? (
          <Height rpc={n.rpc} />
        ) : (
          <span className="text-muted-foreground">
            no public RPC: run it locally (<a href={NODE_REPO} className={inlineLink}>node README</a>)
          </span>
        )}
      </Row>
    </dl>
  </Card>
)

/** The three chains with the height each public RPC reports now. The first section of /network: no entrance animation. */
export default function Chains() {
  return (
    <Section id="chains">
      <H2>The chains, read live.</H2>
      <p className="mt-4 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">
        Each height is asked of that network's public RPC and refreshed while this page is open. A chain that does not answer in five seconds reads unavailable.
      </p>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {NETWORKS.map((n) => (
          <Chain key={n.name} n={n} />
        ))}
      </div>
    </Section>
  )
}
