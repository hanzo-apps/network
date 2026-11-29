import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { DEPLOY_COMMANDS, GPU_PRICE_COMMAND, MACHINES_COMMAND } from './deploy-commands'

const llms = readFileSync('public/llms.txt', 'utf8')

test('public/llms.txt contains every command /deploy prints', () => {
  for (const c of [GPU_PRICE_COMMAND, MACHINES_COMMAND]) expect(llms).toContain(c)
})

test('the printed block is exactly those commands, never the deprecated alias', () => {
  expect(DEPLOY_COMMANDS.split('\n')).toEqual([GPU_PRICE_COMMAND, MACHINES_COMMAND])
  expect(DEPLOY_COMMANDS).not.toMatch(/fabric/)
})
