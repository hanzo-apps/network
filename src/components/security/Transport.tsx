import Card from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import Section, { Eyebrow, H2, Label } from '@/components/ui/section'
import { textLink } from '@/components/ui/button'
import { NODE_README } from '@/lib/links'

const QUOTES = [
  ['It holds this validator’s keys, joins the network’s validator mesh over a post-quantum handshake, decides blocks under the committee that network published, executes them, and serves JSON-RPC.', 'Names the handshake'],
  ['A validator is named by the key it proves on every link, so there is no name to claim without the key.', 'Identity is a key'],
  ['Each line is an ML-DSA-65 identity of 1952 bytes, the BLS key of 48 bytes that validator votes with, and a 96-byte proof it holds that key.', 'The committee list'],
  ['A block is verified before this validator signs for it, certified before it is accepted, and accepted only once a certificate exists.', 'Signing order'],
] as const

/** The first section of the page: no entrance animation. */
export default function Transport() {
  return (
    <Section id="transport">
      <Eyebrow>Node transport and identity</Eyebrow>
      <div className="mb-6"><Tag is="Live" /></div>
      <H2>Validators prove a key on every link.</H2>
      <p className="mt-4 max-w-[64ch] text-xl leading-relaxed text-muted-foreground">
        The validator in <code className="font-mono text-base">hanzoai/node</code> is written and documented as doing this today. The words below are its README&rsquo;s, unchanged. The code is source-available under the Hanzo Ecosystem License.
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
      <p className="mt-6"><a href={NODE_README} className={textLink}>Node README</a></p>
    </Section>
  )
}
