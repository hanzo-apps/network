import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { CO_OWN, FOUNDATIONS, HEADLINE, llmsLine } from './foundations'
import { GATED } from './roadmap'
import { PAGES, page } from './routes'

const src = (f: string) => readFileSync(`src/${f}`, 'utf8')
const llms = readFileSync('public/llms.txt', 'utf8')
const of = (name: string) => FOUNDATIONS.find((f) => f.name === name)!

test('the headline is the owner\'s words, and the home title carries them', () => {
  expect(HEADLINE).toBe('Co-create and co-own superintelligence.')
  expect(page('/')!.title).toBe('Hanzo Network: co-create and co-own superintelligence')
  expect(src('components/home/Hero.tsx')).toMatch(/<H1 big[^>]*>\s*\{HEADLINE\}\s*<\/H1>/)
})

test('five foundations in order, each with one of the three status words', () => {
  expect(FOUNDATIONS.map((f) => f.name)).toEqual(['Compute', 'Models', 'Tools', 'Independent replication', 'Voluntary sharing'])
  expect(FOUNDATIONS.map((f) => f.tag)).toEqual(['Live', 'Live', 'Live', 'Designed', 'In progress'])
})

test('every link is a page this site owns', () => {
  const paths = PAGES.map((p) => p.path)
  for (const f of FOUNDATIONS) {
    expect(f.links.length, f.name).toBeGreaterThan(0)
    for (const l of f.links) expect(paths, `${f.name}: ${l.to}`).toContain(l.to)
  }
})

test('each sentence stays inside what its page shows', () => {
  expect(of('Compute').text).toMatch(/earns nothing yet/)
  expect(of('Models').text).toMatch(/api\.hanzo\.ai\/v1\/models/)
  expect(of('Models').text).not.toMatch(/\d{2,}/)
  expect(of('Tools').text).toMatch(/MCP/)
  expect(of('Voluntary sharing').text).toMatch(/^Nothing is shared automatically\./)
  expect(of('Voluntary sharing').text).toMatch(/does not start one yet/)
})

test('independent replication claims no more than the roadmap: the watchers and the independent provider are Designed gates', () => {
  const f = of('Independent replication')
  expect(f.tag).toBe('Designed')
  expect(f.text).toMatch(/None of that runs on the network yet/)
  const phase = (label: string) => GATED.find((g) => g.label === label)!
  expect(phase('Phase 2').tag).toBe('Designed')
  expect(phase('Phase 2').gates).toContain('Independent watchers can reconstruct and challenge all committed data.')
  expect(phase('Phase 3').tag).toBe('Designed')
  expect(phase('Phase 3').text).toMatch(/one independent provider/)
  expect(phase('Phase 0').tag).toBe('In progress')
  expect(phase('Phase 0').text).toMatch(/A Go verifier for the matrix checks is published/)
})

test('"co-own" is one sentence that says what exists and grants nothing', () => {
  expect(CO_OWN.match(/[.!?](\s|$)/g)).toHaveLength(1)
  expect(CO_OWN).toMatch(/it confers no equity, no token entitlement and no governance right unless a page of this site marks that part Live\.$/)
})

test('no promise of ownership, money or timing anywhere in the section', () => {
  const words = JSON.stringify(FOUNDATIONS)
  expect(words).not.toMatch(/equity|token|stak|bridge|\bDAO\b|dividend|invest|airdrop|yield|\breturns?\b|\bshares?\b|reward|royalt|guarantee/i)
  expect(`${words} ${CO_OWN}`).not.toMatch(/20\d\d|Q[1-4]|\bsoon\b|\bcoming\b|\bbeta\b|open source|\bfabric\b|subnet/i)
})

test('public/llms.txt carries the headline, the five lines and the co-own sentence', () => {
  const section = llms.split('## What the headline rests on')[1].split('\n## ')[0]
  expect(section).toContain(`Headline: ${HEADLINE}`)
  expect(section.split('\n').filter((l) => l.startsWith('- ['))).toEqual(FOUNDATIONS.map(llmsLine))
  expect(section).toContain(`Co-own, today: ${CO_OWN}`)
})

// The section was added; nothing was replaced. These hold the home page's entry paths, telemetry sources and sections in place.
test('the home page keeps every section it had, with the new one after the hero', () => {
  const tags = [...src('pages/Home.tsx').matchAll(/<(\w+) \/>/g)].map((m) => m[1])
  expect(tags).toEqual(['Hero', 'Foundations', 'Ways', 'Architecture', 'Around', 'Research', 'Closing'])
})

test('the hero keeps Deploy, Provide and Build, its lede and the telemetry strip', () => {
  const hero = src('components/home/Hero.tsx')
  for (const [to, label] of [['/deploy', 'Deploy'], ['/providers', 'Provide'], ['/build', 'Build']])
    expect(hero).toMatch(new RegExp(`<Link to="${to}" className=\\{buttonClass\\('(primary|secondary)'\\)\\}>\\s*${label}\\s*</Link>`))
  expect(hero).toContain('Deploy AI workloads, provide compute, build on the network. Inference runs through one API today; Proof of AI is designed to verify the work.')
  expect(hero).toContain('<Telemetry />')
})

test('the telemetry strip keeps its four sources: both chain RPCs, the model catalog and the status link', () => {
  const t = src('components/home/Telemetry.tsx')
  expect(t).toContain('<ChainCell network={0} />')
  expect(t).toContain('<ChainCell network={1} />')
  expect(t).toMatch(/useChain\(rpc\)/)
  expect(t).toMatch(/useCatalog\(\)/)
  expect(t).toContain('href={STATUS}')
  expect(t.match(/'unavailable'/g)).toHaveLength(2)
})

test('the three ways in keep their tags: Live, In progress and Designed are still told apart', () => {
  const ways = src('components/home/Ways.tsx')
  for (const line of [
    "{ tag: 'Live', text: 'Run inference through one OpenAI-compatible API at api.hanzo.ai.' }",
    "{ tag: 'In progress', text: \"Bring your own machine into your organization's fleet. It earns nothing yet.\" }",
    "{ tag: 'Designed', text: 'Proof of AI rewards for providers, once the launch gates pass.' }",
    "{ tag: 'Live', text: 'Call the API, or connect an agent over MCP.' }",
  ])
    expect(ways).toContain(line)
  expect(src('components/ui/tag.tsx')).toMatch(/Live:[^\n]+\n\s+'In progress':[^\n]+\n\s+Designed:/)
})
