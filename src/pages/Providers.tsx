import { Link } from 'react-router'
import Section, { container, Eyebrow, H1, H2 } from '@/components/ui/section'
import Reveal from '@/components/ui/reveal'
import { buttonClass, inlineLink } from '@/components/ui/button'
import Card from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import Code from '@/components/ui/code'
import type { Status } from '@/lib/status'
import { CONSOLE_NODES, NODE_GUIDE, NODE_REPO } from '@/lib/links'
import { LINK_COMMAND, VALIDATOR_COMMAND, VALIDATOR_REFUSAL } from '@/lib/provider-commands'

type Row = { tag: Status; title: string; body: React.ReactNode; command?: string; label?: string }

const ROWS: Row[] = [
  {
    tag: 'In progress',
    title: 'Bring your own machine to your org',
    body: (
      <>
        <code className="font-mono text-[0.9em]">hanzo link</code> joins a machine to the signed-in org's own fleet over Hanzo ZT, with a shell the console can drive. It is for your own org. It is not a public provider market, and it earns nothing today.
      </>
    ),
    command: LINK_COMMAND,
    label: 'Link this machine',
  },
  {
    tag: 'In progress',
    title: 'Run a node or a testnet validator',
    body: (
      <>
        hanzod is one daemon per machine; <code className="font-mono text-[0.9em]">{VALIDATOR_COMMAND}</code> opts it in to fetch, verify and start the chain. On 29 Nov 2026 the current release refused it (<span className="font-mono text-[0.9em]">{VALIDATOR_REFUSAL}</span>), so a validator cannot be started yet. Mining rewards stay off until the launch gates pass.{' '}
        <a href={NODE_GUIDE} className={inlineLink}>Node operator guide</a>, <a href={NODE_REPO} className={inlineLink}>node on GitHub</a>.
      </>
    ),
  },
  {
    tag: 'Designed',
    title: 'Earn for verified work',
    body: (
      <>
        Proof of AI rewards for compute that is checked, not voted on. This is a design and is not active: no amount, no date and no return is stated.{' '}
        <Link to="/proof-of-ai" className={inlineLink}>How Proof of AI checks</Link>, <Link to="/economics" className={inlineLink}>Economics</Link>.
      </>
    ),
  },
]

export default function Providers() {
  return (
    <div className="pt-[72px] md:pt-32">
      <header className={`${container} pb-[72px] md:pb-32`}>
        <Eyebrow>Provide compute</Eyebrow>
        <H1>Bring your machine.</H1>
        <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">
          Three ways to put a machine to work, and how real each is today. Nothing on this page pays out yet.
        </p>
      </header>
      <Section id="ways">
        {/* The first section: no entrance animation, so its heading paints in the first frame. */}
        <div>
          <Eyebrow>Today</Eyebrow>
          <H2>What exists.</H2>
        </div>
        <ul className="mt-10 grid items-start gap-4 md:grid-cols-3">
          {ROWS.map((r, i) => (
            <li key={r.title} className="h-full">
              <Reveal index={i} className="h-full">
                <Card className="flex h-full flex-col items-start p-6">
                  <Tag is={r.tag} />
                  <h3 className="mt-4 text-xl font-semibold">{r.title}</h3>
                  <p className="mt-2 text-muted-foreground">{r.body}</p>
                  {r.command && r.label && <Code className="mt-6 w-full" label={r.label} text={r.command} />}
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="join">
        <Reveal>
          <Eyebrow>Start</Eyebrow>
          <H2>Join with an account.</H2>
          <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">
            Linking a machine needs a Hanzo account. The steps are short, and each command is one that exists.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/providers/join" className={buttonClass('primary')}>Join as a provider</Link>
            <a href={CONSOLE_NODES} className={buttonClass('secondary')}>Nodes in the console</a>
          </div>
        </Reveal>
      </Section>
    </div>
  )
}
