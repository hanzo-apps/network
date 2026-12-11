import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import * as links from './links'
import { MODES, RELATION, SURFACES, llmsLines } from './surfaces'

const llms = readFileSync('public/llms.txt', 'utf8')
const page = readFileSync('src/pages/Marketplace.tsx', 'utf8')

test('three places in order: the app directory, the market, this network', () => {
  expect(SURFACES.map((s) => s.name)).toEqual(['hanzo.app', 'hanzo.market', 'hanzo.network'])
  expect(SURFACES.map((s) => s.href)).toEqual([links.HANZO_APP, links.HANZO_MARKET, undefined])
  expect(links.HANZO_APP).toBe('https://hanzo.app')
  expect(links.HANZO_MARKET).toBe('https://hanzo.market')
})

test('the relation is one sentence, and the network clause calls only compute current', () => {
  expect(RELATION).toBe(
    'hanzo.app is the first-party app directory and launcher; hanzo.market is where people, bots and agents find, install, hire and sell; hanzo.network is the open network underneath: compute today, while verification and settlement keep the In progress and Designed tags this site gives them.',
  )
  expect(RELATION.match(/\.(\s|$)/g)).toHaveLength(1)
})

test('four commercial modes, none Live: this site exercised none of them', () => {
  expect(MODES.map((m) => m.name)).toEqual(['Free install', 'Entitlement', 'Metered, per call', 'Escrow jobs'])
  for (const m of MODES) expect(m.tag, m.name).not.toBe('Live')
  const mode = (name: string) => MODES.find((m) => m.name === name)!.text
  expect(mode('Free install')).toMatch(/^Implemented in the hanzo\.market storefront/)
  expect(mode('Entitlement')).toMatch(/signs in on hanzo\.app/)
  expect(mode('Metered, per call')).toMatch(/x402/)
  expect(mode('Metered, per call')).toMatch(/not confirmed served/)
  expect(mode('Escrow jobs')).toMatch(/pending on hanzo\.market/)
})

test('no settlement, escrow or payout is promised', () => {
  expect(JSON.stringify([SURFACES, MODES])).not.toMatch(/guarantee|always settles|instant|\bsoon\b|\bcoming\b|\bbeta\b|token|equity|reward|stak/i)
  expect(MODES.find((m) => m.name === 'Escrow jobs')!.text).toMatch(/Nothing is promised to settle\.$/)
})

test('/marketplace draws the sentence and the modes from here, links hanzo.market, and keeps its console sentences', () => {
  expect(page).toContain('SURFACES.map')
  expect(page).toContain('MODES.map')
  expect(page).toContain('href={HANZO_MARKET}')
  expect(page).toContain('Hiring and selling happen in the <a href={CONSOLE} className={inlineLink}>Hanzo console</a>, with an account.')
  expect(page).toContain('These are the steps the Hanzo API documents for a marketplace job. Both sides need a Hanzo account.')
})

test('public/llms.txt carries the same sentence, links and modes', () => {
  const section = llms.split('## hanzo.app, hanzo.market and hanzo.network')[1].split('\n## ')[0]
  expect(section.split('\n').filter((l) => l !== '' && !l.startsWith('<!--'))).toEqual(llmsLines())
})
