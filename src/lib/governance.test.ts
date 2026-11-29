import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { isInternal, llmsLine } from './entry'
import { DECISION, PARTS, ROLES, STAGES, TYPES } from './governance'
import * as links from './links'

const llms = readFileSync('public/llms.txt', 'utf8')
const block = llms.split('\n## Governance')[1].split('\n## ')[0]

test('every part has a status word, a name, one sentence ending in a full stop and an address that is a links.ts constant or a route', () => {
  expect(PARTS.map((p) => p.name)).toEqual(['Hanzo Improvement Proposals', 'Hanzo Vote', 'Work board', 'DAO treasury'])
  const constants = new Set<string>(Object.values(links))
  for (const p of PARTS) {
    expect(['Live', 'In progress', 'Designed']).toContain(p.tag)
    expect(p.text).toMatch(/\.$/)
    expect(isInternal(p.href) || constants.has(p.href)).toBe(true)
    expect((isInternal(p.href) ? 'hanzo.network' + p.href : p.href.replace(/^https:\/\//, '')).startsWith(p.host)).toBe(true)
  }
})

test('the tags are what the pages showed: the vote dashboard has no Governor, the work board has no tasks, the treasury is a design', () => {
  const tag = (n: string) => PARTS.find((p) => p.name === n)!.tag
  expect(tag('Hanzo Vote')).toBe('In progress')
  expect(tag('Work board')).toBe('Designed')
  expect(tag('DAO treasury')).toBe('Designed')
})

test('the treasury carries no figure, and no sale, price or Zoo or Lux claim appears', () => {
  const all = JSON.stringify({ PARTS, STAGES, TYPES, ROLES, DECISION })
  expect(all).not.toMatch(/\d+\s*(trillion|billion|T\b|B\b)|1T|2T|\bsale\b|price|lockup|auction|zoo|lux|beta|soon|coming/i)
})

test('the lifecycle is the six stages of HIP-0000, in order', () => {
  expect(STAGES.map((s) => s.name)).toEqual(['Idea', 'Draft', 'Review', 'Last Call', 'Final', 'Superseded'])
})

test('public/llms.txt carries every part line, every stage, type and role, and the decision rule', () => {
  for (const p of PARTS) expect(block).toContain(llmsLine(p))
  STAGES.forEach((s, i) => expect(block).toContain(`${i + 1}. ${s.name}: ${s.text}`))
  for (const x of [...TYPES, ...ROLES]) expect(block).toContain(`- ${x.name}: ${x.text}`)
  expect(block).toContain(DECISION)
})
