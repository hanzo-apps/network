import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import * as links from './links'
import { GATED, RUNNING } from './roadmap'
import { SECURITY_HIPS } from './security'

const ALL = [...RUNNING, ...GATED]
const urls = Object.values(links)
const words = (v: unknown) => JSON.stringify(v)

test('every item has one of the three status words and a source that is a links.ts constant', () => {
  for (const i of ALL) {
    expect(['Live', 'In progress', 'Designed']).toContain(i.tag)
    expect(urls).toContain(i.source.href)
  }
})

test('a Live item has no gate; every other item names at least one', () => {
  for (const i of ALL) {
    if (i.tag === 'Live') expect(i.gates).toEqual([])
    else expect(i.gates.length).toBeGreaterThan(0)
  }
})

test('no date, quarter or promise of timing', () => {
  expect(words(ALL)).not.toMatch(/20\d\d|Q[1-4]|\bsoon\b|\bcoming\b|\bbeta\b/i)
})

test('no internal blocker or off-limits word reaches the page', () => {
  expect(words(ALL)).not.toMatch(/1,000,000,000|one-billion|HIP-0001|token sale|\bfabric\b|open source|subnet/i)
})

test('the security HIPs link to constants, with a status word of ours', () => {
  for (const h of SECURITY_HIPS) {
    expect(urls).toContain(h.href)
    expect(['Live', 'In progress', 'Designed']).toContain(h.tag)
    expect(JSON.stringify(h), "a HIP's own status word is not one of ours").not.toMatch(/\b(Final|Draft|Living|Last Call|Withdrawn)\b/)
  }
})

test('public/llms.txt names the security and roadmap pages and the reporting address', () => {
  const llms = readFileSync('public/llms.txt', 'utf8')
  expect(llms).toContain('/security')
  expect(llms).toContain('/roadmap')
  expect(llms).toContain(links.SECURITY_EMAIL.replace('mailto:', ''))
})
