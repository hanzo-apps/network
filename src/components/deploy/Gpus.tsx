import { useState } from 'react'
import { useKeepFocus } from '@/components/ui/keep-focus'
import Card from '@/components/ui/card'
import Live from '@/components/ui/live'
import Tag from '@/components/ui/tag'
import { buttonClass, inlineLink } from '@/components/ui/button'
import { H2, Label } from '@/components/ui/section'
import { asOf, count, usd } from '@/lib/format'
import { useGpuPrices, type GpuTier } from '@/lib/gpu'
import { CONSOLE_GPU_PRICING, CONSOLE_MACHINES } from '@/lib/links'

const cols = 'md:grid-cols-[minmax(0,1.2fr)_1fr_1fr_0.8fr_1fr_1fr]'
const blank = ' '

/** One tier as a row (md and up) or a stacked card (phone). Without `t` it is the same size, blank, and pulsing. */
function Row({ t }: { t?: GpuTier }) {
  return (
    <li
      aria-hidden={t ? undefined : true}
      className={`grid grid-cols-2 items-baseline gap-x-4 gap-y-1 border-b border-border py-4 last:border-b-0 ${cols} ${t ? '' : 'animate-pulse'}`}
    >
      <p className="col-span-2 font-medium md:col-span-1">{t ? t.name : blank}</p>
      <p className="tabular-nums">
        <Label as="span" className="md:hidden">GPUs </Label>
        {t ? t.gpus : blank}
      </p>
      <p className="tabular-nums">
        <Label as="span" className="md:hidden">VRAM </Label>
        {t ? t.vram : blank}
      </p>
      <p className="tabular-nums">
        <Label as="span" className="md:hidden">vCPUs </Label>
        {t ? count(t.vcpus) : blank}
      </p>
      <p className="tabular-nums">
        <Label as="span" className="md:hidden">Memory </Label>
        {t ? `${count(t.memoryGB)} GB` : blank}
      </p>
      <p className="font-semibold tabular-nums">{t ? `${usd(t.priceHourly)} / hour` : blank}</p>
    </li>
  )
}

/** Hanzo's published GPU price list: loading, live with its read time, or unavailable. Never a price of our own. */
export default function Gpus() {
  const [attempt, setAttempt] = useState(0)
  const gpu = useGpuPrices(attempt)
  const focus = useKeepFocus()
  const announce = gpu.status === 'loading' ? 'Loading the GPU price list from api.hanzo.ai…' : gpu.status === 'down' ? 'GPU prices unavailable right now.' : ''

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <Label>Price list</Label>
        {gpu.status === 'live' && <Tag is="Live" />}
      </div>
      <div className="mt-4"><H2>Rent a GPU machine.</H2></div>
      <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
        This is Hanzo's published price list, not live availability. Launching a machine needs a Hanzo account and happens in the console.
      </p>

      <Live>{announce}</Live>
      <div aria-busy={gpu.status === 'loading'} {...focus.props} className="mt-10 outline-none">
        {gpu.status === 'down' ? (
          <Card className="p-6">
            <p className="text-xl font-semibold">Prices unavailable right now.</p>
            <p className="mt-2 text-muted-foreground">
              The console has its own list on{' '}
              <a href={CONSOLE_GPU_PRICING} className={inlineLink}>
                its GPU pricing page
              </a>
              .
            </p>
            <button type="button" onClick={() => {
                focus.keep()
                setAttempt((n) => n + 1)
              }} className={`${buttonClass('secondary')} mt-6`}>
              Retry
            </button>
          </Card>
        ) : (
          <Card className="px-4 py-2 md:px-6">
            <div aria-hidden="true" className={`hidden gap-4 border-b border-border py-3 md:grid ${cols}`}>
              {['Machine', 'GPUs', 'VRAM', 'vCPUs', 'Memory', 'Price'].map((h) => (
                <Label key={h}>{h}</Label>
              ))}
            </div>
            <ul aria-label="GPU machine price list">
              {gpu.status === 'live' ? gpu.tiers.map((t) => <Row key={t.id} t={t} />) : [0, 1, 2].map((i) => <Row key={i} />)}
            </ul>
          </Card>
        )}
        {gpu.status === 'live' && <p className="mt-4 text-sm text-muted-foreground">Price list read {asOf(gpu.at)}.</p>}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a href={CONSOLE_MACHINES} className={buttonClass('primary')}>
          Launch in the console
        </a>
        <a href={CONSOLE_GPU_PRICING} className={buttonClass('secondary')}>
          GPU pricing in the console
        </a>
      </div>
    </>
  )
}
