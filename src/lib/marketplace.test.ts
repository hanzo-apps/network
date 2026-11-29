import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { loadListings, parseShop, toListing } from './marketplace'
import { RequestError } from './request'

const fixture = JSON.parse(readFileSync('e2e/fixtures/marketplace.json', 'utf8'))
const one = (o: object = {}) => ({ ...fixture.listings[0], ...o })

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('toListing', () => {
  it('maps a real listing', () => {
    expect(toListing(fixture.listings[0])).toEqual({
      id: 'lst_13d4779e64963660', kind: 'mcp', title: 'Hanzo Cloud MCP', description: expect.any(String), category: 'Developer tools',
      price: 0, seller: 'hanzo', rating: null, reviews: 0, installs: 0, docs: 'https://docs.hanzo.ai/docs/mcp',
    })
  })
  it('keeps a rating and a dollar price', () => {
    const l = toListing(one({ price: '12.5', reputation: { rating: 4.5, reviews: 3, installs: 9 } }))
    expect(l).toMatchObject({ price: 12.5, rating: 4.5, reviews: 3, installs: 9 })
  })
  it('gives no docs link for anything but a /docs/ path', () => {
    expect(toListing(one({ docs: 'https://evil.example/x' }))!.docs).toBeNull()
    expect(toListing(one({ docs: '/docs/../x' }))!.docs).toBeNull()
    expect(toListing(one({ docs: undefined }))!.docs).toBeNull()
  })
  it.each([
    ['unknown kind', { kind: 'machine' }],
    ['no title', { title: '' }],
    ['price not a number', { price: 'free' }],
    ['negative price', { price: '-1' }],
    ['numeric price', { price: 0 }],
    ['other currency', { currency: 'EUR' }],
    ['no seller', { seller: null }],
    ['rating out of range', { reputation: { rating: 9, reviews: 0, installs: 0 } }],
    ['reviews not a number', { reputation: { rating: null, reviews: '2', installs: 0 } }],
  ])('rejects %s', (_n, o) => {
    expect(toListing(one(o))).toBeNull()
  })
})

describe('parseShop', () => {
  it('reads the real answer', () => {
    const s = parseShop(fixture)
    expect(s.listings).toHaveLength(9)
    expect(s).toMatchObject({ total: 9, dropped: 0 })
  })
  it('drops a malformed listing and counts it', () => {
    const s = parseShop({ listings: [fixture.listings[0], { id: 'x' }, 7], total: 3 })
    expect(s.listings).toHaveLength(1)
    expect(s).toMatchObject({ total: 3, dropped: 2 })
  })
  it('is empty, not an error, for no listings', () => {
    expect(parseShop({ listings: [], total: 0 })).toEqual({ listings: [], total: 0, dropped: 0 })
  })
  it.each([[null], [[]], [{}], [{ listings: 'no' }]])('throws on %j', (b) => {
    expect(() => parseShop(b)).toThrow()
  })
})

describe('loadListings', () => {
  it('asks the shop anonymously and parses', async () => {
    const f = vi.fn().mockResolvedValue(new Response(JSON.stringify(fixture)))
    vi.stubGlobal('fetch', f)
    expect((await loadListings()).listings).toHaveLength(9)
    expect(f.mock.calls[0][0]).toBe('https://api.hanzo.ai/v1/marketplace/shop')
    expect(f.mock.calls[0][1]).toMatchObject({ credentials: 'omit' })
  })
  it('throws a status error on a 500', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('down', { status: 500 })))
    await expect(loadListings()).rejects.toMatchObject({ kind: 'status', status: 500 })
  })
  it('throws on an answer that is not JSON', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('<html>')))
    await expect(loadListings()).rejects.toThrow()
  })
  it('gives up after 10 seconds', async () => {
    vi.useFakeTimers()
    vi.stubGlobal('fetch', vi.fn((_u: string, init: RequestInit) => new Promise((_r, rej) => init.signal!.addEventListener('abort', () => rej(new Error('abort'))))))
    const p = loadListings()
    const assertion = expect(p).rejects.toBeInstanceOf(RequestError)
    await vi.advanceTimersByTimeAsync(10_000)
    await assertion
    await expect(p).rejects.toMatchObject({ kind: 'timeout' })
  })
})
