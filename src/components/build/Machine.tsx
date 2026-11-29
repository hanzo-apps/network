import { Link } from 'react-router'
import Section, { Eyebrow, H2 } from '@/components/ui/section'
import Reveal from '@/components/ui/reveal'
import { textLink } from '@/components/ui/button'
import Code from '@/components/ui/code'
import Tag from '@/components/ui/tag'
import { LINK_COMMAND, LINK_STATUS_COMMAND, LOGIN_COMMAND } from './commands'

const cmd = 'font-mono text-[0.9em] text-foreground'

export default function Machine() {
  return (
    <Section id="machine">
      <Reveal>
        <Eyebrow>Your hardware</Eyebrow>
        <H2>Bring your own machine.</H2>
      </Reveal>
      <Reveal className="mt-10 grid items-start gap-6 md:grid-cols-2 md:gap-10">
        <div>
          <Tag is="In progress" />
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
            <code className={cmd}>hanzo link</code> joins this machine to your own organisation's fleet, on its private network, with a shell the console can drive. Sign in first. It is not a public provider marketplace, and it earns nothing today.
          </p>
          <Link to="/providers/join" className={`${textLink} mt-6`}>Provider steps</Link>
        </div>
        <div className="grid gap-4">
          <Code label="Sign in" text={LOGIN_COMMAND} />
          <Code label="Link this machine" text={LINK_COMMAND} />
          <Code label="See what is linked" text={LINK_STATUS_COMMAND} />
        </div>
      </Reveal>
    </Section>
  )
}
