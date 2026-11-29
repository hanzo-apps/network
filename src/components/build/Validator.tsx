import Section, { Eyebrow, H2 } from '@/components/ui/section'
import Reveal from '@/components/ui/reveal'
import { textLink } from '@/components/ui/button'
import Code from '@/components/ui/code'
import Tag from '@/components/ui/tag'
import { NODE_REPO, STATUS } from '@/lib/links'
import { VALIDATOR_COMMAND } from './commands'

const cmd = 'font-mono text-[0.9em] text-foreground'

export default function Validator() {
  return (
    <Section id="validator">
      <Reveal>
        <Eyebrow>Validators</Eyebrow>
        <H2>Run a validator.</H2>
      </Reveal>
      <Reveal className="mt-10 grid items-start gap-6 md:grid-cols-2 md:gap-10">
        <div>
          <Tag is="In progress" />
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
            Opts this machine in: hanzod fetches, verifies and starts the chain as a child process. Works with mainnet, testnet or devnet; <code className={cmd}>hanzo chain status</code> shows where it stands and{' '}
            <code className={cmd}>hanzo chain down</code> opts out. Mining rewards stay off until the launch gates pass.
          </p>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
            <a href={NODE_REPO} className={textLink}>Node on GitHub</a>
            <a href={STATUS} className={textLink}>Platform status</a>
          </p>
        </div>
        <Code label="Run a validator" text={VALIDATOR_COMMAND} />
      </Reveal>
    </Section>
  )
}
