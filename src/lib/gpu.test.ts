import { afterEach, expect, test, vi } from 'vitest'
import { GPU_PRICES } from './links'
import { RequestError } from './request'
import { loadGpuPrices } from './gpu'

const tier = { gpus: '1x H100', id: 'gpu-h100x1-80gb', memoryGB: 240, name: 'GPU Basic', priceHourly: 3.48, vcpus: 16, vram: '80 GB' }
const reply = (body: unknown, init?: ResponseInit) => vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(body), init)))

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

test('reads the published list from the price endpoint, anonymously', async () => {
  reply({ tiers: [tier] })
  expect(await loadGpuPrices()).toEqual([tier])
  const [url, init] = vi.mocked(fetch).mock.calls[0]
  expect(url).toBe('https://api.hanzo.ai/v1/pricing/gpu')
  expect(url).toBe(GPU_PRICES)
  expect(init?.credentials).toBe('omit')
})

test('drops fields it does not know and keeps the order', async () => {
  reply({ tiers: [{ ...tier, extra: 1 }, { ...tier, id: 'b' }] })
  const got = await loadGpuPrices()
  expect(got.map((t) => t.id)).toEqual(['gpu-h100x1-80gb', 'b'])
  expect(got[0]).toEqual(tier)
})

test.each(['id', 'name', 'gpus', 'vram', 'vcpus', 'memoryGB', 'priceHourly'])('a tier missing %s throws', async (key) => {
  const t: Record<string, unknown> = { ...tier }
  delete t[key]
  reply({ tiers: [t] })
  await expect(loadGpuPrices()).rejects.toThrow()
})

test.each([
  ['a string price', { priceHourly: '3.48' }],
  ['a zero price', { priceHourly: 0 }],
  ['a negative price', { priceHourly: -1 }],
  ['a null price', { priceHourly: null }],
  ['a string vcpu count', { vcpus: '16' }],
  ['a numeric vram', { vram: 80 }],
  ['a numeric name', { name: 5 }],
])('%s throws', async (_, bad) => {
  reply({ tiers: [{ ...tier, ...bad }] })
  await expect(loadGpuPrices()).rejects.toThrow()
})

test.each([{}, { tiers: 'x' }, { tiers: [] }, null, []])('a body without a tier list throws: %j', async (body) => {
  reply(body)
  await expect(loadGpuPrices()).rejects.toThrow()
})

test('one bad tier among good ones throws; nothing is filled in', async () => {
  reply({ tiers: [tier, { ...tier, priceHourly: 'x' }] })
  await expect(loadGpuPrices()).rejects.toThrow()
})

test('a 500 is a status RequestError', async () => {
  reply({}, { status: 500 })
  await expect(loadGpuPrices()).rejects.toMatchObject({ kind: 'status', status: 500 })
})

test('no answer in 10 s is a timeout', async () => {
  vi.useFakeTimers()
  vi.stubGlobal('fetch', vi.fn((_u: string, init: RequestInit) => new Promise((_r, rej) => init.signal!.addEventListener('abort', () => rej(new Error('x'))))))
  const p = expect(loadGpuPrices()).rejects.toMatchObject({ kind: 'timeout' })
  await vi.advanceTimersByTimeAsync(9_999)
  await vi.advanceTimersByTimeAsync(2)
  await p
})

test('the caller can cancel', async () => {
  vi.stubGlobal('fetch', vi.fn((_u: string, init: RequestInit) => new Promise((_r, rej) => init.signal!.addEventListener('abort', () => rej(new Error('x'))))))
  const ctl = new AbortController()
  const p = loadGpuPrices(ctl.signal)
  ctl.abort()
  const e = await p.catch((x) => x)
  expect(e).toBeInstanceOf(RequestError)
  expect(e.kind).toBe('aborted')
})
