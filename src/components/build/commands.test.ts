import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CHAIN_CURL, COMMANDS, DEVNET_COMMAND, LINK_COMMAND, LINK_STATUS_COMMAND, LOGIN_COMMAND, READ_GPU_PRICES, READ_MARKETPLACE, READ_MODELS, VALIDATOR_COMMAND } from './commands'
import { ENDPOINTS } from './endpoints'
import { CURL_QUICKSTART } from '../../lib/quickstart'

const llms = readFileSync('public/llms.txt', 'utf8')
const ALL = [...COMMANDS.map((c) => c.text), CHAIN_CURL, CURL_QUICKSTART, DEVNET_COMMAND, VALIDATOR_COMMAND, READ_MODELS, READ_GPU_PRICES, READ_MARKETPLACE, LOGIN_COMMAND, LINK_COMMAND, LINK_STATUS_COMMAND]

// Each was run or read from `--help` on 29 Nov 2026 (npx -y hanzo@9.0.3 mcp|chain|link|login --help).
describe('/build commands', () => {
  it('are pinned to their exact text', () => {
    expect([READ_MODELS, READ_GPU_PRICES, READ_MARKETPLACE]).toEqual([
      'curl -s https://api.hanzo.ai/v1/models',
      'curl -s https://api.hanzo.ai/v1/pricing/gpu',
      'curl -s https://api.hanzo.ai/v1/marketplace/shop',
    ])
    expect([LOGIN_COMMAND, LINK_COMMAND, LINK_STATUS_COMMAND]).toEqual(['hanzo login', 'hanzo link', 'hanzo link status'])
  })

  it('are all in llms.txt, character for character', () => {
    for (const c of ALL) expect(llms, c).toContain(c)
  })

  it('read the endpoints the Endpoints section lists, and only those', () => {
    const anonymous = ENDPOINTS.filter((e) => e.auth === 'None').map((e) => `curl -s ${e.url}`)
    expect([READ_MODELS, READ_GPU_PRICES, READ_MARKETPLACE]).toEqual(anonymous)
  })

  it('never print the deprecated alias, a tool count or a status word that is not Live, In progress or Designed', () => {
    for (const c of ALL) expect(c).not.toMatch(/fabric/i)
    const mine = llms.split('## Build: endpoints, commands and machines')[1]
    expect(mine).not.toMatch(/fabric|\bbeta\b|soon/i)
    expect(llms).not.toMatch(/fabric|\b\d+\+? (MCP )?tools\b/i)
  })
})
