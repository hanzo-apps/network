import { Link } from 'react-router'
import Disclosure from '@/components/security/Disclosure'
import Soundness from '@/components/security/Soundness'
import Standards from '@/components/security/Standards'
import Transport from '@/components/security/Transport'
import { buttonClass } from '@/components/ui/button'
import { container, Eyebrow, H1 } from '@/components/ui/section'
import { NODE_REPO } from '@/lib/links'

export default function Security() {
  return (
    <div>
      <header className={`${container} pb-[72px] pt-[72px] md:pb-32 md:pt-32`}>
        <Eyebrow>Security</Eyebrow>
        <H1>What is secured, and what is still a design.</H1>
        <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">Every claim on this page names its source and carries a status. A designed protection is never written as a live one.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={NODE_REPO} className={buttonClass('primary')}>Read the node code</a>
          <Link to="/roadmap" className={buttonClass('secondary')}>Roadmap</Link>
        </div>
      </header>
      <Transport />
      <Soundness />
      <Standards />
      <Disclosure />
    </div>
  )
}
