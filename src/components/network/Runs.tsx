import { Link } from 'react-router'
import Card from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import Reveal from '@/components/ui/reveal'
import Section, { Eyebrow, H2 } from '@/components/ui/section'
import { inlineLink, textLink } from '@/components/ui/button'
import { EXPLORER, HIP_0024, NODE_GUIDE, NODE_REPO } from '@/lib/links'
import { NETWORKS } from '@/lib/networks'

const code = 'font-mono text-[0.9em] text-foreground'
const [main] = NETWORKS

/** What a machine runs and what the chain is. */
export default function Runs() {
  return (
    <Section id="runs">
      <Reveal>
        <Eyebrow>What runs</Eyebrow>
        <H2>One daemon per machine, one chain.</H2>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <Reveal className="h-full">
          <Card className="flex h-full flex-col items-start p-6 md:p-8">
            <Tag is="Live" />
            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.01em]">hanzod</h3>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              The single unified Hanzo daemon per machine, one Rust binary for the Dev runtime, local inference and an opt-in blockchain validator.
            </p>
            <p className="mt-4 flex flex-wrap items-center gap-3 text-base leading-relaxed text-muted-foreground">
              <Tag is="In progress" />
              <span>
                The validator lives in <code className={code}>chain/</code> and runs as hanzod's child on opt-in. The repo describes it joining the validator mesh over a post-quantum handshake; that is not confirmed on the wire (see <Link to="/security" className={inlineLink}>Security</Link>), and the current release does not start one yet.
              </span>
            </p>
            <p className="mt-2 flex flex-wrap gap-x-6">
              <a href={NODE_REPO} className={textLink}>Node on GitHub</a>
              <a href={NODE_GUIDE} className={textLink}>Node operator guide</a>
            </p>
          </Card>
        </Reveal>
        <Reveal index={1} className="h-full">
          <Card className="flex h-full flex-col items-start p-6 md:p-8">
            <Tag is="Live" />
            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.01em]">The Hanzo chain</h3>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Chain <span className={code}>{main.chainId}</span> answers on its public RPC, and its client reports itself as hanzod. Its coin is {main.currency}.
            </p>
            <p className="mt-4 flex flex-wrap items-center gap-3 text-base leading-relaxed text-muted-foreground">
              <Tag is="Designed" />
              <span>HIP-0024 specifies a sovereign L1 with its own validator set.</span>
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              The CLI command to opt a machine in exists, but the current release refuses it, so no one can start a validator yet. Where it stands is on <Link to="/build" className={inlineLink}>Build</Link>.
            </p>
            <p className="mt-2 flex flex-wrap gap-x-6">
              <a href={HIP_0024} className={textLink}>HIP-0024</a>
              <a href={EXPLORER} className={textLink}>Explorer</a>
            </p>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
