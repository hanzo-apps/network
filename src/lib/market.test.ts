import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { APPS, MARKET, SITE } from './links'
import { FAMILY, HERE } from './family'
import { ALIKE, AREAS, FLOWS, tagOf } from './market'
import { PILLARS } from './pillars'
import { GATED, RUNNING } from './roadmap'

const llms = readFileSync('public/llms.txt', 'utf8')
const parts = AREAS.flatMap((a) => a.parts.map((p) => ({ area: a.name, ...p })))

test('the family is Apps, Market, Network, with the shared words and addresses, and this site is Network', () => {
  expect(FAMILY).toEqual([
    { label: 'Apps', blurb: "Hanzo's own apps. Open one, and see what your plan includes.", href: 'https://hanzo.ai/apps' },
    { label: 'Market', blurb: 'Find, install, hire and sell work from people, bots and agents.', href: 'https://hanzo.market' },
    { label: 'Network', blurb: 'The open network underneath: compute, verification and settlement.', href: 'https://hanzo.network' },
  ])
  expect([APPS, MARKET, SITE]).toEqual(FAMILY.map((m) => m.href))
  expect(HERE).toBe('Network')
})

test('the market section covers compute, verification and settlement, in that order', () => {
  expect(AREAS.map((a) => a.name)).toEqual(['Compute', 'Verification', 'Settlement'])
  for (const a of AREAS) expect(a.parts.length, a.name).toBeGreaterThan(0)
})

test('every tag is the tag of the roadmap or six-parts item it names, never written by hand', () => {
  const all = [...RUNNING, ...GATED, ...PILLARS]
  for (const p of parts) {
    const from = all.find((i) => i.title === p.source.title)
    expect(from, p.title).toBeDefined()
    expect(p.tag, p.title).toBe(from!.tag)
  }
  expect(() => tagOf({ where: 'Roadmap', title: 'Not a roadmap item' })).toThrow()
})

test('nothing on the network is claimed Live except what the site already reads live: the API and the chain', () => {
  const live = parts.filter((p) => p.tag === 'Live').map((p) => p.source.title)
  expect(new Set(live)).toEqual(new Set(['The OpenAI-compatible API and model catalog', 'The Hanzo chain']))
  expect(parts.find((p) => p.title === 'Settlement on the network')!.tag).toBe('Designed')
  expect(parts.find((p) => p.title === 'Proof of AI checks the work')!.tag).toBe('Designed')
  expect(JSON.stringify(AREAS)).not.toMatch(/reward|token|guarantee|earn|yield|return/i)
})

test('payments are named in the four-ways words and said to run over api.hanzo.ai, not through the network', () => {
  const pay = parts.find((p) => p.area === 'Settlement' && /x402/.test(p.title))!
  expect(pay.title).toBe('Per call (x402) and Escrow job')
  expect(pay.text).toMatch(/api\.hanzo\.ai, not through the network/)
})

test('people and agents are hired the same way, in hanzo.market’s words', () => {
  expect(ALIKE).toBe('People (experts) and agents are hired through the same job flow, with the same escrow.')
})

test('the flows are hanzo.market’s supported pages, and never its /apps shelf', () => {
  expect(FLOWS.map((f) => f.href)).toEqual(['', '/agents', '/experts', '/skills', '/mcp', '/jobs'].map((p) => `${MARKET}${p}`))
  expect(JSON.stringify([AREAS, FLOWS])).not.toMatch(/hanzo\.market\/apps/)
})

test('public/llms.txt carries the family and every part with its status word', () => {
  const section = llms.split('## hanzo.market and the network')[1]!.split('\n## ')[0]!
  for (const m of FAMILY) expect(section).toContain(`[${m.label}](${m.href}) (${m.blurb})`)
  const lines = section.split('\n').filter((l) => l.startsWith('- '))
  expect(lines).toEqual(parts.map((p) => `- ${p.area}: ${p.title} (${p.tag}). ${p.text}`))
  expect(section).toContain(ALIKE)
  for (const f of FLOWS) expect(section).toContain(f.href)
})
