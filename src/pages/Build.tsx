import Agent from '@/components/build/Agent'
import Docs from '@/components/build/Docs'
import Earn from '@/components/build/Earn'
import Endpoints from '@/components/build/Endpoints'
import Machine from '@/components/build/Machine'
import Network from '@/components/build/Network'
import Quickstart from '@/components/build/Quickstart'
import Validator from '@/components/build/Validator'
import { textLink } from '@/components/ui/button'
import { container, Eyebrow, H1, Label } from '@/components/ui/section'

/** The in-page index: one anchor per section below, in page order. */
const INDEX = [
  ['quickstart', 'Quickstart'],
  ['agent', 'Connect an agent'],
  ['endpoints', 'Endpoints'],
  ['network', 'Network details'],
  ['validator', 'Run a validator'],
  ['machine', 'Your own machine'],
  ['docs', 'Docs and code'],
  ['earn', 'What builders can earn'],
] as const

export default function Build() {
  return (
    <div className="pt-[72px] md:pt-32">
      <header className={`${container} pb-[72px] md:pb-32`}>
        <Eyebrow>Build</Eyebrow>
        <H1>Start building.</H1>
        <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">Connect your agent, point it at the network, make a call.</p>
        <nav aria-label="On this page" className="mt-10">
          <Label className="mb-3">On this page</Label>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {INDEX.map(([id, name]) => (
              <li key={id}>
                <a href={`#${id}`} className={textLink}>{name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <Quickstart />
      <Agent />
      <Endpoints />
      <Network />
      <Validator />
      <Machine />
      <Docs />
      <Earn />
    </div>
  )
}
