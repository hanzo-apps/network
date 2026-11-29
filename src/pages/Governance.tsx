import EntryCard from '@/components/EntryCard'
import Lifecycle from '@/components/governance/Lifecycle'
import Section, { container, Eyebrow, H1, H2 } from '@/components/ui/section'
import { PARTS } from '@/lib/governance'

/** How changes are proposed and decided, and which parts of that exist today. Every entry is from lib/governance.ts. */
export default function Governance() {
  return (
    <div>
      <header className={`${container} pb-[72px] pt-[72px] md:pb-32 md:pt-32`}>
        <Eyebrow>Governance</Eyebrow>
        <H1>How the network decides.</H1>
        <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">How changes are proposed, voted on and funded, and what exists today.</p>
      </header>
      <Section>
        <H2>How a change is proposed.</H2>
        <Lifecycle />
      </Section>
      <Section>
        <H2>Where it is decided.</H2>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PARTS.map((p, i) => (
            <EntryCard key={p.name} item={p} index={i} />
          ))}
        </ul>
      </Section>
    </div>
  )
}
