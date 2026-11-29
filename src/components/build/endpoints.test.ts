import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { chainHex, ENDPOINTS, missing, RPC_METHODS, RPCS, rpcBody, rpcHex } from './endpoints'
import { API_CHAT, MARKETPLACE_SHOP, GPU_PRICES, MODELS_URL, RPC_MAINNET, RPC_TESTNET } from '../../lib/links'
import { NETWORKS } from '../../lib/networks'

// Answers recorded from the live endpoints on 29 Nov 2026 (curl; the lists cut to a few items).
const fx = (name: string) => JSON.parse(readFileSync(`src/lib/__fixtures__/${name}.json`, 'utf8')) as unknown
const llms = readFileSync('public/llms.txt', 'utf8')

describe('ENDPOINTS', () => {
  it('lists the four HTTP endpoints once each, at the constants in links.ts', () => {
    expect(ENDPOINTS.map((e) => [e.method, e.url])).toEqual([
      ['GET', MODELS_URL],
      ['POST', API_CHAT],
      ['GET', GPU_PRICES],
      ['GET', MARKETPLACE_SHOP],
    ])
  })

  it('needs a key only for chat completions', () => {
    expect(ENDPOINTS.filter((e) => e.auth === 'API key').map((e) => e.id)).toEqual(['chat'])
    expect(ENDPOINTS.filter((e) => e.shape === null).map((e) => e.id)).toEqual(['chat'])
  })

  for (const [id, file] of [['models', 'models'], ['gpu', 'pricing-gpu'], ['shop', 'marketplace-shop']] as const) {
    it(`${id}: the recorded answer has the shape the page documents`, () => {
      const e = ENDPOINTS.find((x) => x.id === id)!
      expect(missing(fx(file), e.shape!)).toEqual([])
    })
  }

  it('the contract check notices a missing key and an empty list', () => {
    const shape = ENDPOINTS[2].shape!
    expect(missing({ tiers: [{ id: 'a' }] }, shape)).toContain('tiers[0].priceHourly')
    expect(missing({ tiers: [] }, shape)).toEqual(['tiers[]'])
    expect(missing([], shape)).toEqual(['an object'])
  })

  it('chat completions answers 401 with a message that asks for a key', () => {
    const a = fx('chat-unauthorized') as { status: number; detail: string }
    expect(a.status).toBe(401)
    expect(a.detail).toContain('Authorization: Bearer')
  })

  it('every endpoint url is in llms.txt', () => {
    for (const e of ENDPOINTS) expect(llms).toContain(e.url)
  })
})

describe('chain JSON-RPC', () => {
  it('lists mainnet and testnet from networks.ts, not devnet', () => {
    expect(RPCS.map((r) => [r.name, r.url])).toEqual([['Mainnet', RPC_MAINNET], ['Testnet', RPC_TESTNET]])
    expect(RPC_METHODS).toEqual(['eth_blockNumber', 'eth_chainId'])
    expect(JSON.parse(rpcBody('eth_chainId'))).toEqual({ jsonrpc: '2.0', id: 1, method: 'eth_chainId', params: [] })
  })

  for (const [net, slug] of [['Mainnet', 'mainnet'], ['Testnet', 'testnet']] as const) {
    it(`${net}: the recorded eth_blockNumber and eth_chainId answers are hex, and the chain id is the one in networks.ts`, () => {
      expect(rpcHex(fx(`rpc-${slug}-blockNumber`))).not.toBeNull()
      expect(rpcHex(fx(`rpc-${slug}-chainId`))).toBe(chainHex(NETWORKS.find((n) => n.name === net)!.chainId))
    })
  }

  it('rpcHex refuses anything that is not a JSON-RPC hex result', () => {
    expect(rpcHex({ jsonrpc: '2.0', id: 1, result: 'nope' })).toBeNull()
    expect(rpcHex({ result: '0x1' })).toBeNull()
    expect(rpcHex(null)).toBeNull()
  })
})

describe('the models shape', () => {
  it('checks what the page promises: context window and pricing, not just id and owner', () => {
    expect(ENDPOINTS.find((e) => e.id === 'models')!.shape!.list!.keys).toEqual(expect.arrayContaining(['context_window', 'pricing']))
  })
})
