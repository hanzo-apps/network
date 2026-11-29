import Card from '@/components/ui/card'
import Reveal from '@/components/ui/reveal'
import Section, { Eyebrow, H2 } from '@/components/ui/section'
import { inlineLink, textLink } from '@/components/ui/button'
import { SECURITY_EMAIL, SECURITY_POLICY, SECURITY_TXT } from '@/lib/links'

export default function Disclosure() {
  return (
    <Section id="disclosure">
      <Reveal>
        <Eyebrow>Report a problem</Eyebrow>
        <H2>Responsible disclosure.</H2>
        <Card className="mt-12 max-w-[720px] p-6 md:p-8">
          <p className="text-lg leading-relaxed text-muted-foreground">
            To report a security problem, write to{' '}
            <a href={SECURITY_EMAIL} className={inlineLink}>{SECURITY_EMAIL.replace('mailto:', '')}</a>. The address and the policy are published in this site&rsquo;s security.txt.
          </p>
          <p className="mt-2 flex flex-wrap gap-x-6">
            <a href={SECURITY_POLICY} className={textLink}>Security policy</a>
            <a href={SECURITY_TXT} className={textLink}>security.txt</a>
          </p>
        </Card>
      </Reveal>
    </Section>
  )
}
