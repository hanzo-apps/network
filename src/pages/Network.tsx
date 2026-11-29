import Chains from '@/components/network/Chains'
import Runs from '@/components/network/Runs'
import Settlement from '@/components/network/Settlement'
import { container, Eyebrow, H1 } from '@/components/ui/section'
import { textLink } from '@/components/ui/button'
import { Link } from 'react-router'
import { EXPLORER, STATUS } from '@/lib/links'

export default function NetworkPage() {
  return (
    <div className="pt-[72px] md:pt-32">
      <header className={`${container} pb-[72px] md:pb-32`}>
        <Eyebrow>Network</Eyebrow>
        <H1>Network architecture.</H1>
        <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">
          What runs on a machine, what the chain is, and how Proof of AI is designed to settle. Block heights below are read live.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-6">
          <a href={EXPLORER} className={textLink}>Explorer</a>
          <a href={STATUS} className={textLink}>Platform status</a>
          <Link to="/build" className={textLink}>Build</Link>
          <Link to="/proof-of-ai" className={textLink}>Proof of AI</Link>
        </p>
      </header>
      <Chains />
      <Runs />
      <Settlement />
    </div>
  )
}
