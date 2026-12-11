import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import * as links from './links'
import { FOOTER_GROUPS, HANZO_GROUP, HEADER_GROUPS, type MenuGroup } from './menu'
import { PAGES } from './routes'

const all: MenuGroup[] = [...HEADER_GROUPS, ...FOOTER_GROUPS, HANZO_GROUP]
const items = all.flatMap((g) => g.items)

test('the header has the five groups in order, none empty', () => {
  expect(HEADER_GROUPS.map((g) => g.title)).toEqual(['Compute', 'Network', 'Developers', 'Ecosystem', 'Resources'])
  for (const g of HEADER_GROUPS) expect(g.items.length, g.title).toBeGreaterThan(0)
})

test('the footer has the six groups, then the one small Hanzo group', () => {
  expect(FOOTER_GROUPS.map((g) => g.title)).toEqual(['Compute', 'Network', 'Developers', 'Ecosystem', 'Governance', 'Resources'])
  expect(HANZO_GROUP.title).toBe('Hanzo')
  expect(HANZO_GROUP.items.map((i) => i.label)).toEqual(['hanzo.ai', 'hanzo.app', 'hanzo.market', 'Hanzo Chat', 'API keys', 'Plans'])
  for (const g of FOOTER_GROUPS) expect(g.items.length, g.title).toBeGreaterThan(0)
})

test('every page item is a path in PAGES, and every page with a group is listed in the header', () => {
  const paths = PAGES.map((p) => p.path)
  for (const i of items.filter((i) => i.kind === 'page')) expect(paths, i.href).toContain(i.href)
  const listed = HEADER_GROUPS.flatMap((g) => g.items.map((i) => i.href))
  for (const p of PAGES.filter((p) => p.group)) expect(listed, p.path).toContain(p.path)
})

test('every outside address is a constant from links.ts', () => {
  const known = new Set<string>(Object.values(links))
  for (const i of items.filter((i) => i.kind === 'link')) expect(known.has(i.href), i.href).toBe(true)
})

test('the one file item is llms.txt, and the site serves it', () => {
  const files = items.filter((i) => i.kind === 'file')
  expect(new Set(files.map((i) => i.href))).toEqual(new Set(['/llms.txt']))
  expect(() => readFileSync('public/llms.txt')).not.toThrow()
})

test('no label repeats within a group', () => {
  for (const g of all) {
    const labels = g.items.map((i) => i.label)
    expect(new Set(labels).size, g.title).toBe(labels.length)
  }
})

test('Genesis is one small secondary link in the footer Resources, and nowhere else', () => {
  const genesis = all.flatMap((g) => g.items.filter((i) => i.href === links.TOKEN_SITE).map((i) => [g, i] as const))
  expect(genesis.map(([g]) => g)).toEqual([FOOTER_GROUPS.find((g) => g.title === 'Resources')])
  expect(genesis[0]![1]).toMatchObject({ label: 'Genesis: ico.hanzo.network', secondary: true })
})

test('the words stay inside the honesty rule: no invite, no sale, no open source, no fabric, no hanzo.id', () => {
  const text = JSON.stringify(all)
  expect(text).not.toMatch(/invite|sale|auction|open.source|fabric|hanzo\.id|luxfi/i)
})
