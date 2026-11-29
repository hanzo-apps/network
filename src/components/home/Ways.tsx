import { Link } from 'react-router'
import Card from '@/components/ui/card'
import Reveal from '@/components/ui/reveal'
import Section, { Eyebrow, H2 } from '@/components/ui/section'
import Tag from '@/components/ui/tag'
import { textLink } from '@/components/ui/button'
import type { Status } from '@/lib/status'

type Way = { title: string; to: string; cta: string; lines: { tag?: Status; text: string }[] }

/** The three ways in. Every line is a thing the sources show today, or a Designed one tagged as such. */
const WAYS: Way[] = [
  {
    title: 'Deploy',
    to: '/deploy',
    cta: 'Deploy on Hanzo',
    lines: [
      { tag: 'Live', text: 'Run inference through one OpenAI-compatible API at api.hanzo.ai.' },
      { text: 'GPU machines are launched in the Hanzo console, with an account.' },
    ],
  },
  {
    title: 'Provide',
    to: '/providers',
    cta: 'Provide compute',
    lines: [
      { tag: 'In progress', text: "Bring your own machine into your organization's fleet. It earns nothing yet." },
      { tag: 'Designed', text: 'Proof of AI rewards for providers, once the launch gates pass.' },
    ],
  },
  {
    title: 'Build',
    to: '/build',
    cta: 'Start building',
    lines: [
      { tag: 'Live', text: 'Call the API, or connect an agent over MCP.' },
      { tag: 'In progress', text: 'Validators on the testnet: the CLI command exists; the current release does not start one yet.' },
    ],
  },
]

export default function Ways() {
  return (
    <Section id="ways" glow>
      <Reveal>
        <Eyebrow>Three ways in</Eyebrow>
        <H2>Use it, feed it, build on it.</H2>
      </Reveal>
      <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-6">
        {WAYS.map((w, i) => (
          <li key={w.title}>
            <Reveal index={i} className="h-full">
              <Card className="flex h-full flex-col items-start p-6 md:p-8">
                <h3 className="text-3xl font-semibold tracking-[-0.01em]">{w.title}</h3>
                <ul className="mt-5 grid gap-5">
                  {w.lines.map((l) => (
                    <li key={l.text} className="flex flex-col items-start gap-2">
                      {l.tag && <Tag is={l.tag} />}
                      <p className="text-base leading-relaxed text-muted-foreground">{l.text}</p>
                    </li>
                  ))}
                </ul>
                <Link to={w.to} className={`${textLink} mt-auto pt-6`}>
                  {w.cta}
                </Link>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
