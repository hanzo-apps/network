import Section, { Eyebrow, H2 } from '@/components/ui/section'
import Start from '@/components/ui/start'

/** The first section of /build: no entrance animation, so the heading paints in the first frame. */
export default function Quickstart() {
  return (
    <Section id="quickstart">
      <div>
        <Eyebrow>Quickstart</Eyebrow>
        <H2>Make your first call.</H2>
      </div>
      <Start prices="/pricing#models" swap="Swap the model name to use any chat model." billed="Each request is billed per token." />
    </Section>
  )
}
