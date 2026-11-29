import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { PAGES } from './routes'
import { SITE } from './links'

const llms = readFileSync('public/llms.txt', 'utf8')
const section = llms.slice(llms.indexOf('## Pages'), llms.indexOf('\n## ', llms.indexOf('## Pages') + 1))

test('public/llms.txt lists every page the site owns, in order, with its menu name and description', () => {
  const want = PAGES.map((p) => `- [${p.label}](${SITE}${p.path === '/' ? '' : p.path}): ${p.description}`)
  const got = section.split('\n').filter((l) => l.startsWith('- '))
  expect(got).toEqual(want)
})

test('public/llms.txt names no removed page and no invite', () => {
  expect(llms).not.toMatch(/\/early|invite code|waitlist/i)
})
