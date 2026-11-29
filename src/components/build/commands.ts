import { MARKETPLACE_SHOP, API_MCP, GPU_PRICES, MODELS_URL, RPC_MAINNET } from '../../lib/links'

/** The commands the Build page prints. public/llms.txt must carry every one (src/lib/networks.test.ts). */
export const COMMANDS = [
  { label: 'Claude Code', text: 'claude mcp add --scope user hanzo -- npx -y hanzo mcp' },
  { label: 'Codex', text: 'codex mcp add hanzo -- npx -y hanzo mcp' },
  {
    label: 'Cursor and other MCP clients',
    text: `{
  "mcpServers": {
    "hanzo": {
      "command": "npx",
      "args": ["-y", "hanzo", "mcp"]
    }
  }
}`,
  },
  { label: 'Hosted, needs sign-in', text: `claude mcp add --transport http hanzo-cloud ${API_MCP}` },
] as const

export const DEVNET_COMMAND = 'hanzod --network devnet'

/** Opts this machine in to a chain (`hanzo fabric` is a deprecated alias of `hanzo chain`; never print it). */
export const VALIDATOR_COMMAND = 'hanzo chain up testnet'
/** What the current release answers to VALIDATOR_COMMAND: run on 29 Nov 2026 with npm `hanzo` 9.0.3 after `hanzo host start` (hanzod's release pins no chain build). The pages quote it instead of offering the command to copy. */
export const VALIDATOR_REFUSAL = 'hanzod refused (422): no pinned digest for linux-amd64'

/** Read the chain, no key needed. */
export const CHAIN_CURL = `curl -s -X POST ${RPC_MAINNET} -H 'content-type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"eth_blockNumber","params":[]}'`

/** Read the anonymous endpoints the Endpoints section lists (checked live by e2e/endpoints.spec.ts). */
export const READ_MODELS = `curl -s ${MODELS_URL}`
export const READ_GPU_PRICES = `curl -s ${GPU_PRICES}`
export const READ_MARKETPLACE = `curl -s ${MARKETPLACE_SHOP}`

/** Bring your own machine: sign in, then link it to your own organisation (`hanzo link --help` and `hanzo login --help`, hanzo 9.0.3). */
export const LOGIN_COMMAND = 'hanzo login'
export const LINK_COMMAND = 'hanzo link'
export const LINK_STATUS_COMMAND = 'hanzo link status'
