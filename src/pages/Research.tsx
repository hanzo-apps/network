import EntryCard from '@/components/EntryCard'
import { textLink } from '@/components/ui/button'
import Section, { container, Eyebrow, H1, H2 } from '@/components/ui/section'
import { HIP_ENTRIES, PAPERS } from '@/lib/research'
import { HIPS, PAPERS as PAPERS_INDEX, PAPERS_REPO } from '@/lib/links'

/** The papers and the proposals the network rests on, from lib/research.ts. The tag says how real what each describes is today. */
export default function Research() {
  return (
    <div>
      <header className={`${container} pb-[72px] pt-[72px] md:pb-32 md:pt-32`}>
        <Eyebrow>Research</Eyebrow>
        <H1>The research behind the network.</H1>
        <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">The papers and proposals the design comes from. The status on each says how real what it describes is today.</p>
      </header>
      <Section>
        <H2>Papers.</H2>
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {PAPERS.map((p, i) => (
            <EntryCard key={p.name} item={p} index={i} still />
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-x-8">
          <a href={PAPERS_INDEX} className={textLink}>All papers</a>
          <a href={PAPERS_REPO} className={textLink}>Source on GitHub</a>
        </div>
      </Section>
      <Section>
        <H2>Proposals.</H2>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {HIP_ENTRIES.map((p, i) => (
            <EntryCard key={p.name} item={p} index={i} />
          ))}
        </ul>
        <div className="mt-8">
          <a href={HIPS} className={textLink}>Browse the HIPs</a>
        </div>
      </Section>
    </div>
  )
}
