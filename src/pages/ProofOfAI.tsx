import Designed from '@/components/poai/Designed'
import Implemented from '@/components/poai/Implemented'
import { container, Eyebrow, H1 } from '@/components/ui/section'

export default function ProofOfAI() {
  return (
    <div className="pt-[72px] md:pt-32">
      <header className={`${container} pb-[72px] md:pb-32`}>
        <Eyebrow>Network</Eyebrow>
        <H1>Proof of AI.</H1>
        <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">
          How real AI work is designed to be checked on ordinary CPUs. Implemented today and designed are kept apart below.
        </p>
      </header>
      <Implemented />
      <Designed />
    </div>
  )
}
