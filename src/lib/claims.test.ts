import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { ENTRIES, entry } from './ecosystem'
import { PARTS } from './governance'
import * as links from './links'
import { PILLARS } from './pillars'
import { GATED, GO_VERIFIER_TESTS } from './roadmap'
import { HIP_ENTRIES } from './research'
import { SECURITY_HIPS } from './security'

const src = (f: string) => readFileSync(`src/${f}`, 'utf8')
const llms = readFileSync('public/llms.txt', 'utf8')
const hip = (id: string) => HIP_ENTRIES.find((h) => h.name.startsWith(id))!

test('HIP-0024 is a spec: Designed, and its words say "specifies", not that the chain is one', () => {
  expect(hip('HIP-0024').tag).toBe('Designed')
  expect(hip('HIP-0024').text).toMatch(/^Specifies/)
})

test('the HIP-0000 card describes the process only', () => {
  expect(hip('HIP-0000').text).not.toMatch(/architecture/i)
  expect(hip('HIP-0000').text).toMatch(/process/)
})

test('HIP-0001 is not on the site: no card, no constant, no llms.txt line', () => {
  expect(HIP_ENTRIES.some((h) => h.name.startsWith('HIP-0001'))).toBe(false)
  expect(Object.keys(links)).not.toContain('HIP_0001')
  expect(llms).not.toContain('HIP-0001')
})

test('/network says Live only for what is observed, and the L1 architecture is a Designed spec', () => {
  const runs = src('components/network/Runs.tsx')
  expect(runs).not.toMatch(/on the Lux Network/)
  expect(runs).toMatch(/hanzod/)
  expect(runs).toMatch(/HIP-0024 specifies/)
  expect(runs).toMatch(/<Tag is="Designed"/)
  expect(llms).not.toMatch(/Hanzo chain as a sovereign L1/)
})

test('/security: the transport is not Live, and its H2 says what the node README says', () => {
  const t = src('components/security/Transport.tsx')
  expect(t).not.toMatch(/<Tag is="Live"/)
  expect(t).not.toMatch(/Validators prove a key on every link/)
  expect(t).toMatch(/claim of identity, not a proof/)
  expect(llms).not.toMatch(/post-quantum handshake with ML-DSA-65 identities \(Live/)
})

test('HIP-0088 carries a note that the Rust validator has an ML-KEM-768 session, and the tag stays consistent', () => {
  const h = SECURITY_HIPS.find((x) => x.id === 'HIP-0088')!
  expect(h.note).toMatch(/ML-KEM-768/)
  expect(h.note).toMatch(/pq\.rs/)
  expect(h.implementation).toBe('Go shipped, Rust none')
  expect(h.tag).toBe('In progress')
})

test('Soundness cites the Proof of AI spec for its list, not a whitepaper section about launch gates', () => {
  const s = src('components/security/Soundness.tsx')
  expect(s).not.toMatch(/section 9\.8/)
  expect(s).toMatch(/POAI_SPEC/)
  expect(s).toMatch(/Proof of AI spec/)
})

test('the Freivalds paragraph is written once: on /proof-of-ai, and /security links there', () => {
  expect(src('components/security/Soundness.tsx')).not.toMatch(/A\(Br\)|2⁶¹|2⁻¹²²/)
  expect(src('components/poai/Designed.tsx')).toMatch(/A\(Br\) = Cr/)
  expect(src('components/security/Soundness.tsx')).toMatch(/to="\/proof-of-ai"/)
})

test('"22 tests" is one constant, used by the page and the roadmap', () => {
  expect(GO_VERIFIER_TESTS).toBe(22)
  expect(GATED[0].text).toContain(`${GO_VERIFIER_TESTS} tests`)
  for (const f of ['components/poai/Implemented.tsx', 'lib/roadmap.ts']) expect(src(f)).not.toMatch(/\b22 tests/)
})

test('Hanzo Vote and the work board are worded once, in ecosystem.ts', () => {
  for (const name of ['Hanzo Vote', 'Work board']) {
    expect(PARTS.find((p) => p.name === name)!.text).toBe(entry(name).text)
    expect(ENTRIES.filter((e) => e.name === name).length).toBeGreaterThan(0)
  }
})

test('/proof-of-ai does not say only its verifier has code behind it', () => {
  const i = src('components/poai/Implemented.tsx')
  expect(i).not.toMatch(/code behind it/)
  expect(i).toMatch(/What this site has checked itself/)
})

test('the sovereign per-model chains pillar names one mainnet and a testnet, not "one live chain"', () => {
  const p = PILLARS.find((x) => x.title === 'Sovereign per-model chains')!
  expect(p.text).toMatch(/one live mainnet, ID 36963, and a public testnet/)
  expect(llms).not.toContain('one live chain')
})

test('Phase 4 keeps the paper’s words: succinct-proof authority', () => {
  expect(GATED.find((g) => g.label === 'Phase 4')!.title).toBe('Succinct-proof authority')
})

test('links.ts has no empty header and no constant nothing imports', () => {
  const l = src('lib/links.ts')
  for (const n of ['DOCS_GUIDES', 'DOCS_CHOOSE_ARCH', 'DOCS_COOKBOOK', 'STATUS_AI', 'HANZO_APP', 'HANZO_APP_LEARN', 'HANZO_TEAM', 'HANZO_AGENCY', 'HANZO_UNIVERSITY']) {
    expect(l, n).not.toMatch(new RegExp(`export const ${n}\\b`))
  }
  expect(l).not.toMatch(/GO_VERIFIER = 'https:\/\/git\.hanzo\.ai/)
  expect(l).toMatch(/GO_VERIFIER = 'https:\/\/forge\.hanzo\.ai/)
  expect(l.trimEnd().split('\n').pop()).toMatch(/^export const /)
})

test('llms.txt says what was done on 29 Nov: endpoints called, commands read from --help', () => {
  expect(llms).not.toContain('Every endpoint and command below was run')
  expect(llms).toContain('Each endpoint below was called, and each command\'s --help read, on 29 Nov 2026.')
})

test('`hanzo link` is not tagged Live on its help text alone', () => {
  expect(src('components/build/Machine.tsx')).not.toMatch(/<Tag is="Live"/)
  expect(llms).not.toMatch(/`hanzo link` joins a machine to your own org's fleet \(Live/)
})

test('the prose uses inlineLink inside a sentence', () => {
  expect(src('components/security/Disclosure.tsx')).not.toMatch(/href=\{SECURITY_EMAIL\} className=\{textLink\}/)
})

test('no page or menu offers to run a validator: the current release refuses the command', () => {
  const files = ['lib/menu.ts', 'components/network/Runs.tsx', 'components/home/Architecture.tsx', 'pages/Providers.tsx', 'components/home/Ways.tsx']
  for (const f of files) expect(src(f), f).not.toMatch(/run a validator|Opting in is one command|can opt in to run|Run a node or a testnet validator/i)
  expect(llms).not.toMatch(/run a (testnet )?validator/i)
})

test('the validator mesh handshake is In progress wherever it is described, never under a bare Live', () => {
  const runs = src('components/network/Runs.tsx')
  const at = runs.indexOf('validator mesh')
  expect(at).toBeGreaterThan(0)
  expect(runs.lastIndexOf('<Tag is="In progress" />', at)).toBeGreaterThan(runs.lastIndexOf('<Tag is="Live" />', at))
})
