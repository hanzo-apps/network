import { API_CHAT, MARKETPLACE_SHOP, GPU_PRICES, MODELS_URL } from '../../lib/links'
import { NETWORKS } from '../../lib/networks'

/** What the page says an answer holds: top-level keys, and for a list the keys every item has. */
export type Shape = { keys: readonly string[]; list?: { at: string; keys: readonly string[] } }

export type Endpoint = {
  id: string
  name: string
  method: 'GET' | 'POST'
  url: string
  auth: 'None' | 'API key'
  returns: string
  /** The anonymous answer's shape; the keyed endpoint has none, it answers 401 without a key. */
  shape: Shape | null
}

/** Every endpoint the page lists, once. Fetched on 29 Nov 2026; vitest checks each shape against a recorded answer (src/lib/__fixtures__), e2e/endpoints.spec.ts against the live one (pnpm endpoints). */
export const ENDPOINTS: readonly Endpoint[] = [
  {
    id: 'models',
    name: 'Models',
    method: 'GET',
    url: MODELS_URL,
    auth: 'None',
    returns: "The catalog: each model's id, owner, context window and price per million tokens.",
    shape: { keys: ['object', 'data'], list: { at: 'data', keys: ['id', 'object', 'owned_by', 'context_window', 'pricing'] } },
  },
  {
    id: 'chat',
    name: 'Chat completions',
    method: 'POST',
    url: API_CHAT,
    auth: 'API key',
    returns: 'An OpenAI-compatible chat completion. Without a key it answers 401.',
    shape: null,
  },
  {
    id: 'gpu',
    name: 'GPU prices',
    method: 'GET',
    url: GPU_PRICES,
    auth: 'None',
    returns: 'The published GPU price list: each tier with its GPUs, VRAM, vCPUs, memory and hourly price. A price list, not stock.',
    shape: { keys: ['tiers'], list: { at: 'tiers', keys: ['id', 'name', 'gpus', 'vram', 'vcpus', 'memoryGB', 'priceHourly'] } },
  },
  {
    id: 'shop',
    name: 'Marketplace',
    method: 'GET',
    url: MARKETPLACE_SHOP,
    auth: 'None',
    returns: 'Public listings of agents and MCP tools, with a total and facets. Not machines.',
    shape: { keys: ['listings', 'total', 'facets'], list: { at: 'listings', keys: ['id', 'kind', 'title', 'description', 'category', 'price', 'currency', 'seller', 'reputation'] } },
  },
]

/** The chain RPCs, from networks.ts (devnet has none). */
export const RPCS = NETWORKS.flatMap((n) => (n.rpc ? [{ name: n.name, url: n.rpc, chainId: n.chainId }] : []))

/** The two JSON-RPC calls the page documents. */
export const RPC_METHODS = ['eth_blockNumber', 'eth_chainId'] as const

export const rpcBody = (method: (typeof RPC_METHODS)[number]) => JSON.stringify({ jsonrpc: '2.0', id: 1, method, params: [] })

/** The hex a chain id comes back as. */
export const chainHex = (chainId: number) => '0x' + chainId.toString(16)

/** Does `body` have the shape the page documents? Returns what is missing, empty when it matches. */
export function missing(body: unknown, shape: Shape): string[] {
  const out: string[] = []
  const obj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
  if (!obj(body)) return ['an object']
  for (const k of shape.keys) if (!(k in body)) out.push(k)
  if (shape.list) {
    const items = body[shape.list.at]
    if (!Array.isArray(items) || items.length === 0) out.push(`${shape.list.at}[]`)
    else
      items.forEach((it, i) => {
        if (!obj(it)) out.push(`${shape.list!.at}[${i}]`)
        else for (const k of shape.list!.keys) if (!(k in it)) out.push(`${shape.list!.at}[${i}].${k}`)
      })
  }
  return out
}

/** A JSON-RPC answer's result when it is a hex quantity, else null. */
export function rpcHex(body: unknown): string | null {
  const r = typeof body === 'object' && body !== null ? (body as { jsonrpc?: unknown; result?: unknown }) : {}
  return r.jsonrpc === '2.0' && typeof r.result === 'string' && /^0x[0-9a-f]+$/.test(r.result) ? r.result : null
}
