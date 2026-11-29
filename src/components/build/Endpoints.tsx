import type { ReactNode } from 'react'
import Section, { Eyebrow, H2, Label } from '@/components/ui/section'
import Reveal from '@/components/ui/reveal'
import Card from '@/components/ui/card'
import Code, { CopyButton } from '@/components/ui/code'
import { inlineLink } from '@/components/ui/button'
import { DOCS_OPENAPI } from '@/lib/links'
import { CHAIN_CURL, READ_GPU_PRICES, READ_MARKETPLACE, READ_MODELS } from './commands'
import { ENDPOINTS, RPCS } from './endpoints'

const ROWS = [
  ...ENDPOINTS.map((e) => ({ key: e.id, name: e.name, method: e.method as string, url: e.url, auth: e.auth as string, returns: e.returns })),
  ...RPCS.map((r) => ({
    key: `rpc-${r.name}`,
    name: `${r.name} chain RPC`,
    method: 'POST',
    url: r.url,
    auth: 'None',
    returns: 'JSON-RPC 2.0. eth_blockNumber and eth_chainId each answer a hex string.',
  })),
]

const Cell = ({ label, children }: { label: string; children: ReactNode }) => (
  <td role="cell" className="block min-w-0 px-5 py-1 align-top md:table-cell md:py-4">
    <Label as="span" aria-hidden className="mb-1 block md:hidden">{label}</Label>
    {children}
  </td>
)

/** Every public endpoint the site documents; each is called live by e2e/endpoints.spec.ts (pnpm endpoints). */
export default function Endpoints() {
  return (
    <Section id="endpoints">
      <Reveal>
        <Eyebrow>API</Eyebrow>
        <H2>Endpoints.</H2>
        <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-muted-foreground">
          Public endpoints that answer today. Only chat completions needs an API key; it is the one in your first call.{' '}
          <a href={DOCS_OPENAPI} className={inlineLink}>Full API reference</a>
        </p>
      </Reveal>
      <Reveal className="mt-10">
        <Card className="p-0">
          <table role="table" className="block w-full text-left md:table">
            <caption className="sr-only">Public endpoints: method, URL, authentication and what each returns</caption>
            <thead role="rowgroup" className="sr-only md:not-sr-only md:table-header-group">
              <tr role="row">
                {['Endpoint', 'Method', 'URL', 'Auth', 'Returns'].map((h) => (
                  <Label key={h} as="th" tone="strong" role="columnheader" scope="col" className="px-5 py-4 text-left">{h}</Label>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup" className="block md:table-row-group">
              {ROWS.map((r) => (
                <tr key={r.key} role="row" className="block border-t border-border py-4 first:border-t-0 md:table-row md:py-0">
                  <Cell label="Endpoint"><span className="font-semibold">{r.name}</span></Cell>
                  <Cell label="Method"><code className="font-mono text-sm">{r.method}</code></Cell>
                  <Cell label="URL">
                    <div className="flex flex-col items-start gap-2">
                      <code className="font-mono text-sm break-all">{r.url}</code>
                      <CopyButton text={r.url} name={`${r.name} URL`} />
                    </div>
                  </Cell>
                  <Cell label="Auth">{r.auth}</Cell>
                  <Cell label="Returns"><span className="text-sm text-muted-foreground">{r.returns}</span></Cell>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </Reveal>
      <Reveal className="mt-12 grid items-start gap-4 md:grid-cols-2">
        <Code label="List the models, no key needed" text={READ_MODELS} />
        <Code label="Read the GPU price list, no key needed" text={READ_GPU_PRICES} />
        <Code label="List marketplace listings, no key needed" text={READ_MARKETPLACE} />
        <Code label="Read the chain, no key needed" text={CHAIN_CURL} />
      </Reveal>
    </Section>
  )
}
