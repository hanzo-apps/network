import { useEffect, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useChain } from '@/lib/chain'
import { useCounts } from '@/lib/catalog'
import { Label } from '@/components/ui/section'
import { asOf, count } from '@/lib/format'
import { STATUS } from '@/lib/links'
import { NETWORKS } from '@/lib/networks'

const link = 'inline-flex min-h-11 flex-wrap items-center gap-x-2 rounded-sm underline-offset-4 hover:underline'

/**
 * One label, one value, one read time. The value box is always 44px tall and the time line always holds two lines on a phone
 * (one from 640px), so an empty cell (still loading) is the same size as a full one and nothing jumps when answers arrive.
 */
const Cell = ({ label, at, children }: { label: string; at?: Date; children?: ReactNode }) => (
  <div className="min-w-0 border-border px-4 py-3 text-left [&:nth-child(n+3)]:border-t max-lg:[&:nth-child(even)]:border-l lg:[&:nth-child(n+3)]:border-t-0 lg:[&:not(:first-child)]:border-l">
    <Label as="dt">{label}</Label>
    <dd className="m-0">
      <span className="flex min-h-11 items-center gap-2 break-words text-sm tabular-nums">{children}</span>
      <span className="block min-h-8 break-words font-mono text-xs text-muted-foreground sm:min-h-4">{at && `as of ${asOf(at)}`}</span>
    </dd>
  </div>
)

function ChainCell({ network }: { network: 0 | 1 }) {
  const { name, chainId, rpc } = NETWORKS[network]
  const chain = useChain(rpc)
  const still = useReducedMotion()
  const dot = 'block h-2 w-2 shrink-0 rounded-full bg-foreground'
  return (
    <Cell label={`${name} ${chainId}`} at={chain.status === 'live' ? chain.at : undefined}>
      {chain.status === 'down' && 'unavailable'}
      {chain.status === 'live' && (
        <>
          {still ? (
            <span aria-hidden className={dot} />
          ) : (
            <motion.span
              aria-hidden
              key={chain.height}
              className={dot}
              initial={{ scale: 1.8, opacity: 0.4 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          )}
          <span>block {count(chain.height)}</span>
        </>
      )}
    </Cell>
  )
}

/** The catalog carries no timestamp, so the read time is when this page saw the answer (the request is shared with /pricing). */
function ModelsCell() {
  const counts = useCounts()
  const [at, setAt] = useState<Date>()
  const live = counts.status === 'live'
  useEffect(() => setAt(live ? new Date() : undefined), [live])
  return (
    <Cell label="Models served" at={at}>
      {counts.status === 'down' && 'unavailable'}
      {counts.status === 'live' && `${count(counts.models)} · ${count(counts.zen)} Zen`}
    </Cell>
  )
}

/** Four facts under the hero: two block heights and the model count, read live with their read times, and a link to platform status (a page that cannot be read from a browser). */
export default function Telemetry() {
  return (
    <div role="group" aria-label="Network telemetry" className="mx-auto w-full max-w-[1040px] overflow-hidden rounded-2xl border border-border">
      <dl className="m-0 grid grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr]">
        <ChainCell network={0} />
        <ChainCell network={1} />
        <ModelsCell />
        <Cell label="Status">
          <a href={STATUS} className={link}>
            status.hanzo.network
          </a>
        </Cell>
      </dl>
    </div>
  )
}
