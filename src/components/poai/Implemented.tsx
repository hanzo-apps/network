import Card from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import Section, { H2 } from '@/components/ui/section'
import { textLink } from '@/components/ui/button'
import { GO_VERIFIER } from '@/lib/links'

/** The one thing with code behind it. The first section of /proof-of-ai: no entrance animation. */
export default function Implemented() {
  return (
    <Section id="implemented">
      <H2>Implemented today.</H2>
      <p className="mt-4 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">Only what has code behind it. Nothing below this section is claimed as built.</p>
      <Card className="mt-12 flex flex-col items-start p-6 md:p-8">
        <Tag is="In progress" />
        <h3 className="mt-4 text-3xl font-semibold tracking-[-0.01em]">A Go verifier for the matrix checks</h3>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
          Published with 22 tests. It is activation phase 0, arithmetic and wire freeze. It checks matrix products; it does not mine, pay rewards or settle anything.
        </p>
        <a href={GO_VERIFIER} className={`${textLink} mt-2`}>Go verifier</a>
      </Card>
    </Section>
  )
}
