import { textLink } from '@/components/ui/button'
import Card from '@/components/ui/card'
import { Label } from '@/components/ui/section'
import { DECISION, ROLES, STAGES, TYPES } from '@/lib/governance'
import { HIP_0000, HIPS } from '@/lib/links'

/** How a proposal moves, how it is decided and who does what: HIP-0000's own words. */
export default function Lifecycle() {
  return (
    <>
      <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
        Changes to Hanzo&apos;s standards are made as Hanzo Improvement Proposals (HIPs). HIP-0000, a Living Meta proposal, sets out the process.
      </p>
      <ol aria-label="Proposal lifecycle" className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {STAGES.map((s, i) => (
          <li key={s.name}>
            <Card className="h-full p-6">
              <Label>Step {i + 1}</Label>
              <h3 className="mt-3 text-xl font-semibold">{s.name}</h3>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </Card>
          </li>
        ))}
      </ol>
      <div className="mt-12 grid gap-12 md:grid-cols-3">
        <div>
          <Label tone="strong">Decision making</Label>
          <p className="mt-3 text-muted-foreground">{DECISION}</p>
        </div>
        <div>
          <Label tone="strong">Proposal types</Label>
          <dl className="mt-3 space-y-2">
            {TYPES.map((t) => (
              <div key={t.name}>
                <dt className="inline font-medium">{t.name}: </dt>
                <dd className="inline text-muted-foreground">{t.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <Label tone="strong">Roles</Label>
          <dl className="mt-3 space-y-2">
            {ROLES.map((r) => (
              <div key={r.name}>
                <dt className="inline font-medium">{r.name}: </dt>
                <dd className="inline text-muted-foreground">{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-x-8">
        <a href={HIP_0000} className={textLink}>Read HIP-0000</a>
        <a href={HIPS} className={textLink}>Browse the HIPs</a>
      </div>
    </>
  )
}
