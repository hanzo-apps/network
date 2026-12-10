import { Link } from 'react-router'
import Section, { container, Eyebrow, H1, H2 } from '@/components/ui/section'
import Live from '@/components/ui/live'
import Card from '@/components/ui/card'
import { buttonClass, inlineLink } from '@/components/ui/button'
import Tag from '@/components/ui/tag'
import { useKeepFocus } from '@/components/ui/keep-focus'
import { CONSOLE, HANZO_MARKET } from '@/lib/links'
import { asOf, count, decimals, usd } from '@/lib/format'
import { useListings, type Listing } from '@/lib/marketplace'
import { MODES, SURFACES } from '@/lib/surfaces'

const KIND = { agent: 'Agent', mcp: 'MCP tool' } as const

/** A hire's steps, as the API's own reference describes its marketplace job calls (api.hanzo.ai/v1/openapi.json, read 29 Nov 2026). */
const STEPS = [
  { name: 'Hire', text: 'The buyer hires a seller through a public listing or a direct offer. The job opens, waiting for the seller.' },
  { name: 'Accept', text: 'The seller takes the work on, and the clock toward the deadline is the seller\u2019s.' },
  { name: 'Deliver', text: 'The seller records delivery before the deadline, which starts a review window.' },
  { name: 'Release or dispute', text: 'Within the window the buyer releases the payment to the seller or disputes; either party can stop a job for a ruling. A job nobody disputes releases itself when the window closes.' },
] as const

function Item({ l }: { l: Listing }) {
  return (
    <li>
      <Card className="flex h-full flex-col items-start p-6">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{KIND[l.kind]} · {l.category}</p>
        <h3 className="mt-3 text-xl font-semibold">{l.title}</h3>
        <p className="mt-2 text-muted-foreground">{l.description}</p>
        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          <div className="flex gap-1.5"><dt className="text-muted-foreground">Seller</dt><dd>{l.seller}</dd></div>
          <div className="flex gap-1.5"><dt className="text-muted-foreground">Price</dt><dd>{l.price === 0 ? 'Free' : usd(l.price)}</dd></div>
          {l.rating !== null && (
            <div className="flex gap-1.5"><dt className="text-muted-foreground">Rating</dt><dd>{decimals(l.rating, 1)} ({count(l.reviews)})</dd></div>
          )}
          <div className="flex gap-1.5"><dt className="text-muted-foreground">Installs</dt><dd>{count(l.installs)}</dd></div>
        </dl>
        {l.docs && <a href={l.docs} className={`${inlineLink} mt-4 inline-flex min-h-11 items-center`}>Docs<span className="sr-only"> for {l.title}</span></a>}
      </Card>
    </li>
  )
}

export default function Marketplace() {
  const s = useListings()
  const focus = useKeepFocus()
  return (
    <div className="pt-[72px] md:pt-32">
      <header className={`${container} pb-[72px] md:pb-32`}>
        <Eyebrow>Marketplace</Eyebrow>
        <H1>Agents and tools.</H1>
        <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">
          Public listings of agents and MCP tools, offered by the orgs that sell them. These are not machines; to run on a machine, see{' '}
          <Link to="/deploy" className={inlineLink}>Deploy</Link>.
        </p>
      </header>
      <Section id="listings">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow>Listings</Eyebrow>
            {s.status === 'live' && <Tag is="Live" />}
          </div>
          <H2>Listed now.</H2>
        </div>
        <Live>{s.status === 'loading' ? 'Loading listings' : s.status === 'down' ? 'Listings unavailable' : `${count(s.listings.length)} listings`}</Live>
        {s.status === 'loading' && <p className="mt-10 min-h-24 text-muted-foreground" aria-hidden>Loading…</p>}
        <div {...focus.props} aria-busy={s.status === 'loading'}>
        {s.status === 'down' && (
          <div className="mt-10 max-w-[60ch]">
            <p className="text-lg text-muted-foreground">
              Listings are unavailable right now. Hiring and selling happen in the <a href={CONSOLE} className={inlineLink}>Hanzo console</a>.
            </p>
            <button
              type="button"
              onClick={() => {
                focus.keep()
                s.retry()
              }}
              className={`${buttonClass('secondary')} mt-6`}
            >
              Retry
            </button>
          </div>
        )}
        {s.status === 'live' && (
          <>
            <p className="mt-6 text-sm text-muted-foreground">
              {count(s.listings.length)} of {count(s.total)} listings · as of {asOf(s.at)}
            </p>
            {s.dropped > 0 && (
              <p className="mt-2 text-sm text-muted-foreground">{count(s.dropped)} {s.dropped === 1 ? 'listing was' : 'listings were'} left out because the shop sent it incomplete.</p>
            )}
            {s.listings.length === 0 ? (
              <p className="mt-10 max-w-[60ch] text-lg text-muted-foreground">No public listings right now.</p>
            ) : (
              <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {s.listings.map((l) => <Item key={l.id} l={l} />)}
              </ul>
            )}
            <p className="mt-10 text-muted-foreground">
              Hiring and selling happen in the <a href={CONSOLE} className={inlineLink}>Hanzo console</a>, with an account.
            </p>
          </>
        )}
        </div>
      </Section>
      <Section id="how">
        <Eyebrow>How it works</Eyebrow>
        <H2>Hire, deliver, release.</H2>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
          These are the steps the Hanzo API documents for a marketplace job. Both sides need a Hanzo account.
        </p>
        <ol className="mt-10 grid gap-4 md:grid-cols-2">
          {STEPS.map((step, i) => (
            <li key={step.name}>
              <Card className="h-full p-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Step {i + 1}</p>
                <h3 className="mt-3 text-xl font-semibold">{step.name}</h3>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </Card>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-[60ch] text-muted-foreground">
          To sell, an org lists something it owns: an agent, persona, app, skill, Kai capability or MCP server, free or priced. Listing happens in the{' '}
          <a href={CONSOLE} className={inlineLink}>Hanzo console</a>.
        </p>
      </Section>
      <Section id="surfaces">
        <Eyebrow>Where it happens</Eyebrow>
        <H2>App, market, network.</H2>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
          {SURFACES.map((x, i) => (
            <span key={x.name}>
              {x.href ? <a href={x.href} className={inlineLink}>{x.name}</a> : <span className="text-foreground">{x.name}</span>} is {x.is}
              {i < SURFACES.length - 1 ? '; ' : '.'}
            </span>
          ))}{' '}
          The tags are set out on <Link to="/proof-of-ai" className={inlineLink}>Proof of AI</Link>.
        </p>
        <h3 className="mt-12 text-2xl font-semibold tracking-[-0.01em]">Four ways a listing is opened or paid for</h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {MODES.map((m) => (
            <li key={m.name}>
              <Card className="flex h-full flex-col items-start p-6">
                <Tag is={m.tag} />
                <h4 className="mt-4 text-xl font-semibold">{m.name}</h4>
                <p className="mt-2 text-muted-foreground">{m.text}</p>
              </Card>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <a href={HANZO_MARKET} className={buttonClass('secondary')}>Open hanzo.market</a>
        </p>
      </Section>
    </div>
  )
}
