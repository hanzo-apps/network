import Card from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import Section, { Eyebrow, H2, Label } from '@/components/ui/section'
import { textLink } from '@/components/ui/button'
import { NODE_README, NODE_VALIDATOR_README } from '@/lib/links'

const QUOTES = [
  ['It holds this validator’s keys, joins the network’s validator mesh over a post-quantum handshake, decides blocks under the committee that network published, executes them, and serves JSON-RPC.', 'Names the handshake'],
  ['A validator is named by the key it proves on every link, so there is no name to claim without the key.', 'Identity is a key'],
  ['Each line is an ML-DSA-65 identity of 1952 bytes, the BLS key of 48 bytes that validator votes with, and a 96-byte proof it holds that key.', 'The committee list'],
  ['What it carries is a claim of identity, not a proof — and it is not asked to be one: every vote is verified against the validator set on its own, so a peer that lies about who it is gains a socket and no vote.', 'A claim, not a proof (the validator README)'],
  ['A block is verified before this validator signs for it, certified before it is accepted, and accepted only once a certificate exists.', 'Signing order'],
] as const

/** The first section of the page: no entrance animation. */
export default function Transport() {
  return (
    <Section id="transport">
      <Eyebrow>Node transport and identity</Eyebrow>
      <div className="mb-6"><Tag is="In progress" /></div>
      <H2>Every vote is checked against the validator set.</H2>
      <p className="mt-4 max-w-[64ch] text-xl leading-relaxed text-muted-foreground">
        The validator in <code className="font-mono text-base">hanzoai/node</code> is written and documented as doing this. The code is in the public repo; this site has not confirmed it on the wire. Its two READMEs differ: the first says a validator is named by the key it proves on every link, the validator&rsquo;s own says the handshake carries a claim of identity and that each vote is verified on its own. The words below are theirs, unchanged. The code is source-available under the Hanzo Ecosystem License.
      </p>
      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {QUOTES.map(([q, n]) => (
          <li key={n}>
            <Card className="h-full p-6">
              <blockquote className="text-lg leading-relaxed text-foreground">{q}</blockquote>
              <Label className="mt-3">{n}</Label>
            </Card>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex flex-wrap gap-x-6">
        <a href={NODE_README} className={textLink}>Node README</a>
        <a href={NODE_VALIDATOR_README} className={textLink}>Validator README</a>
      </p>
    </Section>
  )
}
