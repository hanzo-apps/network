import { Link } from 'react-router'
import Section, { container, Eyebrow, H1, H2, Label } from '@/components/ui/section'
import Reveal from '@/components/ui/reveal'
import { buttonClass, inlineLink } from '@/components/ui/button'
import Code from '@/components/ui/code'
import { CLI_RELEASES, CONSOLE_MACHINES, CONSOLE_NODES, CONSOLE_SIGNUP } from '@/lib/links'
import { INSTALL_COMMAND, LINK_COMMAND, LINK_STATUS_COMMAND, LOGIN_COMMAND, VALIDATOR_COMMAND } from '@/lib/provider-commands'

type Step = { title: string; body: React.ReactNode; commands: { label: string; text: string }[] }

const STEPS: Step[] = [
  {
    title: 'Install the CLI.',
    body: (
      <>
        Needs Node.js. Releases are also listed on <a href={CLI_RELEASES} className={inlineLink}>GitHub</a>.
      </>
    ),
    commands: [{ label: 'Install', text: INSTALL_COMMAND }],
  },
  {
    title: 'Sign in.',
    body: (
      <>
        You need a Hanzo account: <a href={CONSOLE_SIGNUP} className={inlineLink}>sign up in the console</a> first. Sign-in opens your browser.
      </>
    ),
    commands: [{ label: 'Sign in', text: LOGIN_COMMAND }],
  },
  {
    title: 'Link the machine.',
    body: 'Joins your org\'s own fleet over Hanzo ZT, with a shell the console can drive. The second command shows who it signed in as.',
    commands: [
      { label: 'Link', text: LINK_COMMAND },
      { label: 'Check', text: LINK_STATUS_COMMAND },
    ],
  },
  {
    title: 'Optional: run a testnet validator.',
    body: 'Opts this machine in to the testnet chain. Separate from linking; mining rewards are not active.',
    commands: [{ label: 'Validator', text: VALIDATOR_COMMAND }],
  },
  {
    title: 'Check it in the console.',
    body: (
      <>
        The machine appears under <a href={CONSOLE_MACHINES} className={inlineLink}>Machines</a>; nodes are under <a href={CONSOLE_NODES} className={inlineLink}>Nodes</a>.
      </>
    ),
    commands: [],
  },
]

export default function ProvidersJoin() {
  return (
    <div className="pt-[72px] md:pt-32">
      <header className={`${container} pb-[72px] md:pb-32`}>
        <Eyebrow>Provide compute</Eyebrow>
        <H1>Join as a provider.</H1>
        <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">
          Link a machine to your own org in five steps. You need an account, and nothing here pays out today.
        </p>
      </header>
      <Section id="steps">
        <div>
          <Eyebrow>Steps</Eyebrow>
          <H2>Five steps.</H2>
        </div>
        <ol className="mt-10 grid gap-10">
          {STEPS.map((s, i) => (
            <li key={s.title} className="grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10">
              <div>
                <Label>Step {i + 1}</Label>
                <h3 className="mt-2 text-3xl font-semibold tracking-[-0.01em]">{s.title}</h3>
                <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
              <div className="grid gap-3">
                {s.commands.map((c) => (
                  <Code key={c.text} label={c.label} text={c.text} />
                ))}
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="after">
        <Reveal>
          <p className="max-w-[60ch] text-xl leading-relaxed text-muted-foreground">
            Linking is for your own org. It is not a public provider market. Rewards for verified work are a design, not a feature:{' '}
            <Link to="/providers" className={inlineLink}>what is live and what is not</Link>.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={CONSOLE_SIGNUP} className={buttonClass('primary')}>Create an account</a>
            <a href={CONSOLE_NODES} className={buttonClass('secondary')}>Nodes in the console</a>
          </div>
        </Reveal>
      </Section>
    </div>
  )
}
