import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { VALIDATOR_COMMAND } from '../components/build/commands'
import { LINK_COMMAND, LINK_STATUS_COMMAND, LOGIN_COMMAND, PROVIDER_COMMANDS } from './provider-commands'

const llms = readFileSync('public/llms.txt', 'utf8')

describe('provider commands', () => {
  it('are the checked ones, in order', () => {
    expect(PROVIDER_COMMANDS).toEqual(['npm install -g hanzo', 'hanzo login', 'hanzo link', 'hanzo link status'])
    expect(LOGIN_COMMAND).toBe('hanzo login')
    expect(LINK_COMMAND).toBe('hanzo link')
    expect(LINK_STATUS_COMMAND).toBe('hanzo link status')
  })
  it('leave out the validator command, which the current release refuses', () => {
    expect(PROVIDER_COMMANDS).not.toContain(VALIDATOR_COMMAND)
  })
  it('never print the deprecated alias', () => {
    for (const c of PROVIDER_COMMANDS) expect(c).not.toMatch(/fabric/i)
  })
  it('are all in public/llms.txt', () => {
    for (const c of PROVIDER_COMMANDS) expect(llms).toContain('`' + c + '`')
    expect(llms).not.toMatch(/fabric/i)
  })
})
