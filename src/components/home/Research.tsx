import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import Reveal from '@/components/ui/reveal'
import Section, { Eyebrow, H2 } from '@/components/ui/section'
import { textLink } from '@/components/ui/button'
import { HIPS, POAI_PDF, WHITEPAPER } from '@/lib/links'

const ROWS = [
  { title: 'Hanzo AI Chain whitepaper', text: 'The design: Proof of AI, supply and the activation gates. A working draft.', href: WHITEPAPER },
  { title: 'Proof of AI paper', text: 'How a matrix product is checked with a random vector, and the error bound that follows.', href: POAI_PDF },
  { title: 'Hanzo Improvement Proposals', text: "The standards for Hanzo's infrastructure, including the Proof of AI draft.", href: HIPS },
]

export default function Research() {
  return (
    <Section id="research">
      <Reveal>
        <Eyebrow>Research</Eyebrow>
        <H2>Read the sources.</H2>
      </Reveal>
      <ul className="mt-12 border-b border-border md:mt-16">
        {ROWS.map((r, i) => (
          <li key={r.title} className="border-t border-border">
            <Reveal index={i}>
              <a href={r.href} className="group flex min-h-11 flex-col gap-2 rounded-sm py-6 lg:flex-row lg:items-baseline lg:gap-8 lg:py-7">
                <span className="text-2xl font-semibold tracking-[-0.01em] group-hover:text-muted-foreground lg:w-[36%]">{r.title}</span>
                <span className="flex-1 text-base leading-relaxed text-muted-foreground">{r.text}</span>
                <ArrowUpRight aria-hidden size={18} className="shrink-0 max-lg:hidden" />
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal className="mt-6">
        <Link to="/research" className={textLink}>
          All research
        </Link>
      </Reveal>
    </Section>
  )
}
