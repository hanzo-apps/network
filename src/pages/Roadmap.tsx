import { Link } from 'react-router'
import Gated from '@/components/roadmap/Gated'
import Parts from '@/components/roadmap/Parts'
import Today from '@/components/roadmap/Today'
import { buttonClass } from '@/components/ui/button'
import { container, Eyebrow, H1 } from '@/components/ui/section'
import { WHITEPAPER_PDF } from '@/lib/links'

export default function Roadmap() {
  return (
    <div>
      <header className={`${container} pb-[72px] pt-[72px] md:pb-32 md:pt-32`}>
        <Eyebrow>Roadmap</Eyebrow>
        <H1>Gates, not dates.</H1>
        <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">Nothing here has a date. Each item says what it is, how real it is today, and the gate it must pass first, with the source that says so.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={WHITEPAPER_PDF} className={buttonClass('primary')}>Read the whitepaper</a>
          <Link to="/economics" className={buttonClass('secondary')}>Economics</Link>
        </div>
      </header>
      <Today />
      <Gated />
      <Parts />
    </div>
  )
}
