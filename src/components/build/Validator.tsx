import Section, { Eyebrow, H2 } from '@/components/ui/section'
import Reveal from '@/components/ui/reveal'
import { textLink } from '@/components/ui/button'
import Tag from '@/components/ui/tag'
import { NODE_REPO, STATUS } from '@/lib/links'
import { VALIDATOR_COMMAND, VALIDATOR_REFUSAL } from './commands'

const cmd = 'font-mono text-[0.9em] text-foreground'

export default function Validator() {
  return (
    <Section id="validator">
      <Reveal>
        <Eyebrow>Validators</Eyebrow>
        <H2>Validators.</H2>
      </Reveal>
      <Reveal className="mt-10">
        <div>
          <Tag is="In progress" />
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
            The CLI has <code className={cmd}>{VALIDATOR_COMMAND}</code>, which opts a machine in: hanzod fetches, verifies and starts the chain as a child process;{' '}
            <code className={cmd}>hanzo chain status</code> and <code className={cmd}>hanzo chain down</code> show and undo it. On 29 Nov 2026 the current release (npm hanzo 9.0.3) refused it:
          </p>
          <p className="mt-4 max-w-[60ch] rounded-xl border border-border p-4 font-mono text-sm text-foreground">{VALIDATOR_REFUSAL}</p>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
            Until a release pins a chain build, a validator cannot be started this way. Mining rewards stay off until the launch gates pass.
          </p>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
            <a href={NODE_REPO} className={textLink}>Node on GitHub</a>
            <a href={STATUS} className={textLink}>Platform status</a>
          </p>
        </div>
      </Reveal>
    </Section>
  )
}
