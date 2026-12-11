import { Link } from 'react-router'
import { buttonClass } from '@/components/ui/button'
import Glow from '@/components/ui/glow'
import { container, H1 } from '@/components/ui/section'
import { HEADLINE } from '@/lib/foundations'
import HeroArt from './HeroArt'
import Telemetry from './Telemetry'

/** The first section: no entrance animation, so the heading paints in the first frame. */
export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[12svh] md:pt-[13svh]">
      <Glow at="50% 85%" size="60% 50%" strength={8} reach="100%" className="inset-0" />
      <div className={`${container} relative z-10 text-center`}>
        <H1 big className="mx-auto max-w-[18ch] text-balance">
          {HEADLINE}
        </H1>
        <p className="mx-auto mt-6 max-w-[60ch] text-balance text-xl leading-relaxed text-muted-foreground">
          Deploy AI workloads, provide compute, build on the network. Inference runs through one API today; Proof of AI is designed to verify the work.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link to="/deploy" className={buttonClass('primary')}>
            Deploy
          </Link>
          <Link to="/providers" className={buttonClass('secondary')}>
            Provide
          </Link>
          <Link to="/build" className={buttonClass('secondary')}>
            Build
          </Link>
        </div>
        <div className="mt-10">
          <Telemetry />
        </div>
      </div>
      <div className="relative min-h-[32svh] flex-1">
        <HeroArt />
      </div>
    </section>
  )
}
