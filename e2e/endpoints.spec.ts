import { expect, test } from '@playwright/test'
import { chainHex, ENDPOINTS, missing, RPC_METHODS, RPCS, rpcBody, rpcHex } from '../src/components/build/endpoints'

// Run on demand: `pnpm endpoints`. Every test calls a real public endpoint, so none runs in CI (--grep-invert @network).
// This is how /build's claim that each endpoint exists is proven; src/components/build/endpoints.test.ts holds the same shapes to recorded answers.
const JSON_HEADERS = { 'content-type': 'application/json' }

for (const e of ENDPOINTS.filter((x) => x.shape)) {
  test(`${e.method} ${e.url} answers 200 with the documented shape @network`, async ({ request }) => {
    const res = await request.get(e.url, { timeout: 30_000 })
    expect(res.status()).toBe(200)
    expect(missing(await res.json(), e.shape!)).toEqual([])
  })
}

test('POST chat completions without a key answers 401 and asks for one @network', async ({ request }) => {
  const e = ENDPOINTS.find((x) => x.id === 'chat')!
  const res = await request.post(e.url, { headers: JSON_HEADERS, data: { model: 'hanzo/zen', messages: [{ role: 'user', content: 'Hello' }] }, timeout: 30_000 })
  expect(res.status()).toBe(401)
  expect(res.headers()['www-authenticate']).toMatch(/bearer/i)
})

for (const rpc of RPCS) {
  for (const method of RPC_METHODS) {
    test(`${rpc.name} RPC ${method} answers a hex result @network`, async ({ request }) => {
      const res = await request.post(rpc.url, { headers: JSON_HEADERS, data: rpcBody(method), timeout: 20_000 })
      expect(res.status()).toBe(200)
      const hex = rpcHex(await res.json())
      expect(hex).not.toBeNull()
      if (method === 'eth_chainId') expect(hex).toBe(chainHex(rpc.chainId))
    })
  }
}
