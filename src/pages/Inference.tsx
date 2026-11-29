import { Link } from 'react-router'
import Catalog from '@/components/inference/Catalog'
import Code from '@/components/ui/code'
import Start from '@/components/ui/start'
import Tag from '@/components/ui/tag'
import { buttonClass } from '@/components/ui/button'
import { container, Eyebrow, H1, H2, Label } from '@/components/ui/section'
import { API_CHAT, MODELS_URL } from '@/lib/links'

const section = `${container} mt-24 md:mt-32`

export default function Inference() {
  return (
    <div className="pb-[72px] pt-[72px] md:pb-32 md:pt-32">
      <header className={container}>
        <Eyebrow>Inference</Eyebrow>
        <H1>What the network serves now.</H1>
        <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">
          The model catalog is read live from api.hanzo.ai each time this page loads.
        </p>
        <div className="mt-8"><Catalog /></div>
      </header>

      <section className={section} id="endpoint">
        <div className="flex flex-wrap items-center gap-3">
          <Label>Endpoint</Label>
          <Tag is="Live" />
        </div>
        <div className="mt-4"><H2>One API, many models.</H2></div>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
          Chat requests go to one OpenAI-compatible address; the catalog above is the list behind it.
        </p>
        <Code label="endpoints" name="API endpoints" text={`POST ${API_CHAT}\nGET  ${MODELS_URL}`} className="mt-6 max-w-2xl" />
      </section>

      <section className={section} id="start">
        <Eyebrow>Get started</Eyebrow>
        <H2>Your first call.</H2>
        <Start prices="/pricing" swap="Swap the model name to use any chat model in the catalog." billed="Each request is billed per token; the pricing page lists every price." />
        <div className="mt-8">
          <Link to="/pricing" className={buttonClass('secondary')}>
            Per-model prices
          </Link>
        </div>
      </section>
    </div>
  )
}
