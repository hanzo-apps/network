import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { llmsLine } from './entry'
import * as links from './links'
import { HIP_ENTRIES, ITEMS, PAPERS } from './research'

const llms = readFileSync('public/llms.txt', 'utf8')
const block = llms.split('\n## Research')[1].split('\n## ')[0]

test('every entry has a status word, a title, one sentence and an address that is a links.ts constant', () => {
  const constants = new Set<string>(Object.values(links))
  expect(PAPERS).toHaveLength(2)
  expect(HIP_ENTRIES.map((h) => h.name.slice(0, 8))).toEqual(['HIP-0000', 'HIP-0001', 'HIP-0024', 'HIP-0901', 'HIP-1000', 'HIP-1334'])
  for (const e of ITEMS) {
    expect(['Live', 'In progress', 'Designed']).toContain(e.tag)
    expect(e.name.length).toBeGreaterThan(8)
    expect(e.text).toMatch(/\.$/)
    expect(constants.has(e.href)).toBe(true)
    expect(e.href.replace(/^https:\/\//, '').startsWith(e.host)).toBe(true)
  }
  expect(new Set(ITEMS.map((e) => e.href)).size).toBe(ITEMS.length)
})

test('each HIP shows the status its page shows', () => {
  const status = (n: string) => HIP_ENTRIES.find((h) => h.name.startsWith(n))!.meta
  expect(status('HIP-0000')).toBe('Living, Meta')
  expect(status('HIP-0001')).toBe('Final, Standards Track')
  expect(status('HIP-0024')).toBe('Final, Standards Track')
  expect(status('HIP-0901')).toBe('Draft, Standards Track')
  expect(status('HIP-1000')).toBe('Final, Standards Track')
  expect(status('HIP-1334')).toBe('Draft, Standards Track')
})

test('a designed thing is not written as live, and no figure, sale or date beyond a paper’s own appears', () => {
  const text = JSON.stringify(ITEMS.map((e) => e.text))
  expect(text).not.toMatch(/\d{2,}|\bsale\b|price|reward|soon|coming|beta|zoo/i)
  expect(HIP_ENTRIES.find((h) => h.name.startsWith('HIP-0001'))!.tag).toBe('Designed')
  expect(HIP_ENTRIES.find((h) => h.name.startsWith('HIP-0901'))!.tag).toBe('Designed')
})

test('public/llms.txt carries every entry, with the same title, status, address and sentence', () => {
  for (const e of ITEMS) expect(block).toContain(llmsLine(e))
})
