import Card from '@/components/ui/card'
import Live from '@/components/ui/live'
import { buttonClass } from '@/components/ui/button'
import { Label } from '@/components/ui/section'
import { useKeepFocus } from '@/components/ui/keep-focus'
import { byLab, useCatalog } from '@/lib/catalog'
import { asOf, count } from '@/lib/format'

const blank = ' '

/** One stat card; without `big` it is the same size, blank, and pulsing. */
const Stat = ({ big, small }: { big?: string; small?: string }) => (
  <li aria-hidden={big ? undefined : true}>
    <Card className={`h-full px-5 py-4 ${big ? '' : 'animate-pulse'}`}>
      <p className="text-2xl font-semibold tabular-nums">{big ?? blank}</p>
      <p className="text-sm text-muted-foreground">{small ?? blank}</p>
    </Card>
  </li>
)

/** The live catalog: counts, by lab, and when it was read. The one request /pricing shares. */
export default function Catalog() {
  const state = useCatalog()
  const focus = useKeepFocus()
  const live = state.status === 'live' ? state : null
  const counts = live?.counts ?? null
  const labs = live ? byLab(live.models) : null
  const announce = state.status === 'loading' ? 'Loading the model catalog from api.hanzo.ai…' : state.status === 'down' ? 'The model catalog is unavailable right now.' : ''

  return (
    <>
      <Live>{announce}</Live>
      <div aria-busy={state.status === 'loading'} {...focus.props}>
        {state.status === 'down' ? (
          <Card className="p-6">
            <p className="text-xl font-semibold">Model catalog unavailable right now.</p>
            <p className="mt-2 text-muted-foreground">api.hanzo.ai did not answer. Nothing is shown in its place.</p>
            <button type="button" onClick={() => {
                focus.keep()
                state.retry()
              }} className={`${buttonClass('secondary')} mt-6`}>
              Retry
            </button>
          </Card>
        ) : (
          <>
            <ul className="grid max-w-md grid-cols-2 gap-4">
              {counts ? (
                <>
                  <Stat big={count(counts.models)} small="models, live" />
                  <Stat big={count(counts.zen)} small="Zen models" />
                </>
              ) : (
                <>
                  <Stat />
                  <Stat />
                </>
              )}
            </ul>
            <Label className="mb-4 mt-12">Models by lab</Label>
            {/* One height whether loading or live, however many labs answer, so nothing below moves (CLS); the list scrolls inside it. */}
            <Card className="h-80 overflow-y-auto px-4 py-2 md:px-6" tabIndex={0} role="region" aria-label="Models by lab, scrollable">
              <ul aria-label="Models by lab">
                {labs
                  ? labs.map((l) => (
                      <li key={l.lab} className="flex items-baseline justify-between gap-4 border-b border-border py-3 last:border-b-0">
                        <span className="font-medium">{l.lab}</span>
                        <span className="tabular-nums text-muted-foreground">{count(l.count)}</span>
                      </li>
                    ))
                  : [0, 1, 2, 3].map((i) => (
                      <li key={i} aria-hidden className="animate-pulse border-b border-border py-3 last:border-b-0">
                        {blank}
                      </li>
                    ))}
              </ul>
            </Card>
            <p className="mt-4 min-h-[3.75rem] text-sm text-muted-foreground">{live ? `Catalog read ${asOf(live.at)}. Per-token models only; aliases of one model count once.` : ''}</p>
          </>
        )}
      </div>
    </>
  )
}
