import { Link } from 'react-router'
import { buttonClass, inlineLink } from '@/components/ui/button'
import Reveal from '@/components/ui/reveal'
import Section, { H2 } from '@/components/ui/section'
import { DOCS, TOKEN_SITE } from '@/lib/links'

/** The close: the three paths again and Docs, then one quiet line about genesis. */
export default function Closing() {
  return (
    <Section id="start" glow>
      <Reveal className="text-center">
        <H2>Start with the work you have.</H2>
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
          <a href={DOCS} className={buttonClass('secondary')}>
            Docs
          </a>
        </div>
        <p className="mx-auto mt-16 max-w-[60ch] text-sm text-muted-foreground">
          Genesis participation for the AI coin is on{' '}
          <a href={TOKEN_SITE} className={inlineLink}>
            ico.hanzo.network
          </a>
          .
        </p>
      </Reveal>
    </Section>
  )
}
