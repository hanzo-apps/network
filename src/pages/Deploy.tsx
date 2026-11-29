import { Link } from 'react-router'
import Gpus from '@/components/deploy/Gpus'
import Code from '@/components/ui/code'
import Start from '@/components/ui/start'
import Tag from '@/components/ui/tag'
import { buttonClass, inlineLink } from '@/components/ui/button'
import { container, Eyebrow, H1, H2, Label } from '@/components/ui/section'
import { DEPLOY_COMMANDS } from '@/lib/deploy-commands'

const section = `${container} mt-24 md:mt-32`

export default function Deploy() {
  return (
    <div className="pb-[72px] pt-[72px] md:pb-32 md:pt-32">
      <header className={container}>
        <Eyebrow>Deploy</Eyebrow>
        <H1>Run AI workloads on Hanzo.</H1>
        <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">
          Call models through one OpenAI-compatible API, or rent a GPU machine from Hanzo's published price list.
        </p>
      </header>

      <section className={section} id="api">
        <div className="flex flex-wrap items-center gap-3">
          <Label>Inference API</Label>
          <Tag is="Live" />
        </div>
        <div className="mt-4"><H2>Call a model.</H2></div>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
          The OpenAI-compatible API at api.hanzo.ai. Point an existing OpenAI client at it and change the model name.
        </p>
        <Start prices="/pricing" swap="Swap the model name to use any chat model on the pricing page." billed="Each request is billed per token at the prices on the pricing page." />
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link to="/inference" className={buttonClass('secondary')}>
            What the network serves now
          </Link>
          <Link to="/pricing" className={inlineLink}>
            Per-model prices
          </Link>
        </div>
      </section>

      <section className={section} id="gpus">
        <Gpus />
      </section>

      <section className={section} id="cli">
        <Label>From a terminal</Label>
        <p className="mt-4 max-w-[60ch] text-muted-foreground">
          The Hanzo CLI reads the same price list without signing in; the second command lists what a signed-in account can do with machines.
        </p>
        <Code label="shell" name="CLI commands" text={DEPLOY_COMMANDS} className="mt-6 max-w-2xl" />
      </section>
    </div>
  )
}
