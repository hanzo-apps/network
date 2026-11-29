import Section, { Eyebrow, H2 } from '@/components/ui/section'
import Reveal from '@/components/ui/reveal'
import { textLink } from '@/components/ui/button'
import Card from '@/components/ui/card'
import { CLI_RELEASES, DOCS, DOCS_LLMS, DOCS_OPENAPI, DOCS_QUICKSTART, GITHUB_ORG } from '@/lib/links'

const LINKS = [
  { title: 'Documentation', text: 'Guides and references for the cloud, the API, MCP and the network.', href: DOCS, link: 'docs.hanzo.ai' },
  { title: 'Quickstart', text: 'The first steps on Hanzo Cloud, from the docs.', href: DOCS_QUICKSTART, link: 'Read the quickstart' },
  { title: 'OpenAPI reference', text: 'Every API route, with its request and answer.', href: DOCS_OPENAPI, link: 'Read the reference' },
  { title: 'For agents', text: 'The docs as one plain-text file, for a coding agent to read.', href: DOCS_LLMS, link: 'docs.hanzo.ai/llms.txt' },
  { title: 'Code', text: "Hanzo's repositories on GitHub.", href: GITHUB_ORG, link: 'github.com/hanzoai' },
  { title: 'CLI releases', text: 'Binaries of the hanzo command line.', href: CLI_RELEASES, link: 'See releases' },
]

export default function Docs() {
  return (
    <Section id="docs">
      <Reveal>
        <Eyebrow>Reference</Eyebrow>
        <H2>Docs and code.</H2>
      </Reveal>
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {LINKS.map((l, i) => (
          <li key={l.title}>
            <Reveal index={i % 3} className="h-full">
              <Card className="flex h-full flex-col items-start p-6">
                <h3 className="text-xl font-semibold">{l.title}</h3>
                <p className="mt-2 text-muted-foreground">{l.text}</p>
                <a href={l.href} className={`${textLink} mt-6`}>{l.link}</a>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
