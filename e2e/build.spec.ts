import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { axeViolations, failModels, serveModels } from './helpers'

const MAINNET = 'https://api.hanzo.network/v1/bc/hanzo/rpc'
const TESTNET = 'https://api.hanzo-test.network/v1/bc/hanzo/rpc'

const CLAUDE = 'claude mcp add --scope user hanzo -- npx -y hanzo mcp'
const CODEX = 'codex mcp add hanzo -- npx -y hanzo mcp'
const CURSOR = `{
  "mcpServers": {
    "hanzo": {
      "command": "npx",
      "args": ["-y", "hanzo", "mcp"]
    }
  }
}`
const HOSTED = 'claude mcp add --transport http hanzo-cloud https://api.hanzo.ai/v1/mcp'
const CHAIN_CURL = `curl -s -X POST ${MAINNET} -H 'content-type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"eth_blockNumber","params":[]}'`
const QUICKSTART = `curl https://api.hanzo.ai/v1/chat/completions \\
  -H "Authorization: Bearer $HANZO_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"hanzo/zen","messages":[{"role":"user","content":"Hello"}]}'`

// The two chains answer different heights so each cell is told apart.
const MAIN_HEIGHT = 0x101039
const TEST_HEIGHT = 0xff6c3
type Answer = number | 'down'
const serveRpc = async (page: Page, main: Answer = MAIN_HEIGHT, test: Answer = TEST_HEIGHT) => {
  for (const [url, h] of [[MAINNET, main], [TESTNET, test]] as const) {
    await page.route(url, (route) =>
      h === 'down'
        ? route.fulfill({ status: 500, body: 'down' })
        : route.fulfill({ json: { jsonrpc: '2.0', id: 1, result: '0x' + h.toString(16) } }),
    )
  }
}
const fmt = (n: number) => n.toLocaleString('en-US')

const open = async (page: Page, main?: Answer, test?: Answer) => {
  await serveRpc(page, main, test)
  await serveModels(page)
  await page.goto('/build')
}

const row = (page: Page, name: string) =>
  page.locator('#network').getByRole('row').filter({ has: page.getByRole('rowheader', { name, exact: true }) })

test('the h1 and the sub line', async ({ page }) => {
  await open(page)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Start building.')
  await expect(page.getByText('Connect your agent, point it at the network, make a call.')).toBeVisible()
})

test('four connect blocks put the exact command on the clipboard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await open(page)
  const agent = page.locator('#agent')
  await expect(agent.getByRole('heading', { level: 2, name: 'Connect your agent first.' })).toBeVisible()
  await expect(agent.getByText("Hanzo's MCP server gives your coding agent Hanzo's tools and docs.")).toBeVisible()
  for (const [i, [label, text]] of [
    ['Claude Code', CLAUDE],
    ['Codex', CODEX],
    ['Cursor and other MCP clients', CURSOR],
    ['Hosted, needs sign-in', HOSTED],
  ].entries()) {
    await expect(agent.getByText(label, { exact: true }).first()).toBeVisible()
    await expect(agent.getByLabel(label, { exact: true })).toHaveText(text)
    await expect(agent.getByRole('button', { name: `Copy ${label}`, exact: true })).toBeVisible()
    const button = agent.locator('button').nth(i)
    await button.click()
    await expect(button).toHaveText('Copied')
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(text)
  }
})

test('copy announces Copied in a live region', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await open(page)
  await page.locator('#agent').getByRole('button', { name: 'Copy Codex', exact: true }).click()
  const live = page.locator('#agent [aria-live="polite"]').filter({ hasText: 'Copied' })
  await expect(live).toHaveCount(1)
  await expect(live).toHaveText('Copied')
  await expect(live).toHaveCount(0, { timeout: 5000 })
})

test('agent links go where they say', async ({ page }) => {
  await open(page)
  const agent = page.locator('#agent')
  await expect(agent.getByRole('link', { name: 'hanzo.network/llms.txt' })).toHaveAttribute('href', '/llms.txt')
  await expect(agent.getByRole('link', { name: 'docs.hanzo.ai/llms.txt' })).toHaveAttribute('href', 'https://docs.hanzo.ai/llms.txt')
  await expect(agent.getByRole('link', { name: 'docs.hanzo.ai/llms-full.txt' })).toHaveAttribute('href', 'https://docs.hanzo.ai/llms-full.txt')
  await expect(agent.getByRole('link', { name: 'MCP docs' })).toHaveAttribute('href', 'https://docs.hanzo.ai/docs/mcp/')
})

const SECTIONS = [
  ['quickstart', 'Quickstart', 'Make your first call.'],
  ['agent', 'Connect an agent', 'Connect your agent first.'],
  ['endpoints', 'Endpoints', 'Endpoints.'],
  ['network', 'Network details', 'Network details.'],
  ['validator', 'Validators', 'Validators.'],
  ['machine', 'Your own machine', 'Bring your own machine.'],
  ['docs', 'Docs and code', 'Docs and code.'],
  ['earn', 'What builders can earn', 'What builders can earn.'],
] as const

test('the index lists every section in page order and each anchor lands on its section', async ({ page }) => {
  await open(page)
  const index = page.getByRole('navigation', { name: 'On this page' })
  await expect(index.getByRole('link')).toHaveText(SECTIONS.map(([, name]) => name))
  const ids = await page.locator('main section[id]').evaluateAll((els) => els.map((e) => e.id))
  expect(ids).toEqual(SECTIONS.map(([id]) => id))
  for (const [id, name, heading] of SECTIONS) {
    await expect(index.getByRole('link', { name, exact: true })).toHaveAttribute('href', `#${id}`)
    await expect(page.locator(`#${id}`).getByRole('heading', { level: 2, name: heading })).toHaveCount(1)
  }
  await index.getByRole('link', { name: 'Endpoints', exact: true }).click()
  await expect(page).toHaveURL(/#endpoints$/)
  await expect(page.locator('#endpoints')).toBeInViewport()
})

test('page head and first section have no entrance animation', async ({ page }) => {
  await open(page)
  for (const sel of ['main header', '#quickstart']) {
    const opacities = await page.locator(sel).evaluate((el) => [...el.querySelectorAll('*')].filter((e) => getComputedStyle(e).opacity === '0').length)
    expect(opacities).toBe(0)
  }
})

test('endpoints: the table lists each public endpoint with method, url, auth and what it returns', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await open(page)
  const ep = page.locator('#endpoints')
  const rows = ep.getByRole('row')
  await expect(ep.getByRole('table').getByRole('columnheader')).toHaveText(['Endpoint', 'Method', 'URL', 'Auth', 'Returns'])
  const expected = [
    ['Models', 'GET', 'https://api.hanzo.ai/v1/models', 'None'],
    ['Chat completions', 'POST', 'https://api.hanzo.ai/v1/chat/completions', 'API key'],
    ['GPU prices', 'GET', 'https://api.hanzo.ai/v1/pricing/gpu', 'None'],
    ['Marketplace', 'GET', 'https://api.hanzo.ai/v1/marketplace/shop', 'None'],
    ['Mainnet chain RPC', 'POST', MAINNET, 'None'],
    ['Testnet chain RPC', 'POST', TESTNET, 'None'],
  ]
  await expect(rows).toHaveCount(expected.length + 1) // the header row
  for (const [i, [name, method, url, auth]] of expected.entries()) {
    const cells = rows.nth(i + 1).getByRole('cell')
    await expect(cells.nth(0)).toContainText(name)
    await expect(cells.nth(1)).toContainText(method)
    await expect(cells.nth(2)).toContainText(url)
    await expect(cells.nth(3)).toContainText(auth)
    await rows.nth(i + 1).getByRole('button', { name: `Copy ${name} URL`, exact: true }).click()
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(url)
  }
  await expect(ep).toContainText('A price list, not stock.')
  await expect(ep).toContainText('Not machines.')
  await expect(ep.getByRole('link', { name: 'Full API reference' })).toHaveAttribute('href', 'https://docs.hanzo.ai/docs/openapi/')
})

test('endpoints: the read commands put the exact curl on the clipboard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await open(page)
  const ep = page.locator('#endpoints')
  for (const [label, text] of [
    ['List the models, no key needed', 'curl -s https://api.hanzo.ai/v1/models'],
    ['Read the GPU price list, no key needed', 'curl -s https://api.hanzo.ai/v1/pricing/gpu'],
    ['List marketplace listings, no key needed', 'curl -s https://api.hanzo.ai/v1/marketplace/shop'],
    ['Read the chain, no key needed', CHAIN_CURL],
  ]) {
    await expect(ep.getByLabel(label, { exact: true })).toHaveText(text)
    await ep.getByRole('button', { name: `Copy ${label}`, exact: true }).click()
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(text)
  }
})

test('your own machine: hanzo link, honest about what it is', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await open(page)
  const m = page.locator('#machine')
  await expect(m).toContainText("joins this machine to your own organisation's fleet")
  await expect(m).toContainText('It is not a public provider marketplace, and it earns nothing today.')
  for (const [label, text] of [['Sign in', 'hanzo login'], ['Link this machine', 'hanzo link'], ['See what is linked', 'hanzo link status']]) {
    await expect(m.getByLabel(label, { exact: true })).toHaveText(text)
    await m.getByRole('button', { name: `Copy ${label}`, exact: true }).click()
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(text)
  }
  await expect(m.getByRole('link', { name: 'Provider steps' })).toHaveAttribute('href', '/providers/join')
})

test('docs and code: only the links the page names', async ({ page }) => {
  await open(page)
  const links = page.locator('#docs').getByRole('link')
  await expect(links).toHaveCount(6)
  expect(await links.evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual([
    'https://docs.hanzo.ai',
    'https://docs.hanzo.ai/docs/quickstart/',
    'https://docs.hanzo.ai/docs/openapi/',
    'https://docs.hanzo.ai/llms.txt',
    'https://github.com/hanzoai',
    'https://github.com/hanzoai/cli/releases',
  ])
})

test('network table: values, links and copy', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await open(page)
  const net = page.locator('#network')
  await expect(net.getByRole('heading', { level: 2, name: 'Network details.' })).toBeVisible()
  await expect(net.getByRole('table').getByRole('columnheader')).toHaveText(['Detail', 'Mainnet', 'Testnet', 'Devnet'])
  await expect(row(page, 'RPC')).toContainText(MAINNET)
  await expect(row(page, 'RPC')).toContainText(TESTNET)
  await expect(row(page, 'RPC')).toContainText('Local: hanzod --network devnet')
  await expect(row(page, 'RPC').getByRole('link', { name: 'needs a committee file, see the node README' })).toHaveAttribute('href', 'https://github.com/hanzoai/node')
  await expect(row(page, 'Chain ID').getByRole('cell')).toHaveText(['36963', '36962', '36964'], { useInnerText: true })
  const currency = row(page, 'Currency').getByRole('cell')
  await expect(currency.nth(0)).toContainText('AI')
  await expect(currency.nth(1)).toContainText('—')
  await expect(currency.nth(2)).toContainText('—')
  await expect(net.getByText("AI is the chain's native coin. The 2 trillion cap and mining policy are designed and not active.")).toBeVisible()
  await expect(net.getByRole('link', { name: 'Economics', exact: true })).toHaveAttribute('href', '/economics')
  await expect(row(page, 'Explorer').getByRole('link', { name: 'explore.hanzo.network' })).toHaveAttribute('href', 'https://explore.hanzo.network')
  await expect(row(page, 'Explorer').getByRole('cell').nth(1)).toContainText('—')
  await expect(row(page, 'Explorer').getByRole('cell').nth(2)).toContainText('—')
  const docs = row(page, 'Docs').getByRole('link')
  await expect(docs).toHaveCount(3)
  await expect(docs.nth(0)).toHaveAttribute('href', 'https://docs.hanzo.ai/docs/network')
  await expect(docs.nth(1)).toHaveAttribute('href', 'https://docs.hanzo.ai/docs/network')
  await expect(docs.nth(2)).toHaveAttribute('href', 'https://docs.hanzo.ai/docs/proof-of-ai/node-operator')
  for (const [name, text] of [['Copy mainnet RPC', MAINNET], ['Copy testnet RPC', TESTNET]]) {
    await net.getByRole('button', { name, exact: true }).click()
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(text)
  }
})

test('validators: the command named, the current release refusing it quoted, the node repo', async ({ page }) => {
  await open(page)
  const v = page.locator('#validator')
  await expect(v.getByRole('heading', { level: 2, name: 'Validators.' })).toBeVisible()
  await expect(v.getByText('In progress', { exact: true })).toBeVisible()
  await expect(v).toContainText('hanzo chain up testnet')
  await expect(v).toContainText('Until a release pins a chain build, a validator cannot be started this way.')
  await expect(v.getByRole('link', { name: 'Node on GitHub', exact: true })).toHaveAttribute('href', 'https://github.com/hanzoai/node')
  await expect(v.getByRole('link', { name: 'Platform status', exact: true })).toHaveAttribute('href', 'https://status.hanzo.network')
})

test('latest block is live for mainnet and testnet and local for devnet', async ({ page }) => {
  await open(page)
  const cells = row(page, 'Latest block').getByRole('cell')
  await expect(cells.nth(0)).toContainText(fmt(MAIN_HEIGHT))
  await expect(cells.nth(1)).toContainText(fmt(TEST_HEIGHT))
  await expect(cells.nth(2)).toContainText('local')
})

test('latest block says unavailable when a chain is down, and the other stays live', async ({ page }) => {
  await open(page, MAIN_HEIGHT, 'down')
  const cells = row(page, 'Latest block').getByRole('cell')
  await expect(cells.nth(0)).toContainText(fmt(MAIN_HEIGHT))
  await expect(cells.nth(1)).toContainText('unavailable')
  await expect(cells.nth(2)).toContainText('local')
})

test('latest block is an empty reserved cell while loading, and does not change height when it fills', async ({ page }) => {
  let release!: () => void
  const gate = new Promise<void>((r) => (release = r))
  for (const [url, h] of [[MAINNET, MAIN_HEIGHT], [TESTNET, TEST_HEIGHT]] as const) {
    await page.route(url, async (route) => {
      await gate
      await route.fulfill({ json: { jsonrpc: '2.0', id: 1, result: '0x' + h.toString(16) } })
    })
  }
  await page.goto('/build')
  const mainnet = row(page, 'Latest block').getByRole('cell').nth(0)
  await expect(mainnet).toBeVisible()
  await expect(mainnet).not.toContainText(/\d/)
  const before = (await mainnet.boundingBox())!.height
  expect(before).toBeGreaterThan(20)
  release()
  await expect(mainnet).toContainText(fmt(MAIN_HEIGHT))
  expect(Math.abs((await mainnet.boundingBox())!.height - before)).toBeLessThanOrEqual(1)
})

test('quickstart: the shared first call, and the one filled button', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await open(page)
  const call = page.locator('#quickstart')
  await expect(call.getByRole('heading', { level: 2, name: 'Make your first call.' })).toBeVisible()
  await call.getByRole('button', { name: 'Copy curl command', exact: true }).click()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(QUICKSTART)
  const key = call.getByRole('link', { name: 'Get an API key' })
  await expect(key).toHaveAttribute('href', /^https:\/\/platform\.hanzo\.ai\/api-keys\?hz_aid=/)
  await expect(key).toHaveClass(/bg-primary/)
  await expect(page.locator('main a.bg-primary, main button.bg-primary')).toHaveCount(1)
})

test('the shared quickstart does not point at models listed "below" on a page that lists none', async ({ page }) => {
  await open(page)
  const call = page.locator('#quickstart')
  await expect(call).not.toContainText(/\bbelow\b/)
  await expect(call).toContainText('Swap the model name to use any chat model.')
  await expect(call).toContainText('Each request is billed per token.')
})

test('the See all prices link in the shared quickstart points at the pricing page', async ({ page }) => {
  await open(page)
  await expect(page.locator('#quickstart').getByRole('link', { name: 'See all prices' })).toHaveAttribute('href', '/pricing#models')
})

test('the three earn cards, their tags and links', async ({ page }) => {
  await open(page)
  const earn = page.locator('#earn')
  await expect(earn.getByRole('heading', { level: 2, name: 'What builders can earn.' })).toBeVisible()
  await expect(earn.getByText('For builders', { exact: true })).toBeVisible()
  const cards = earn.getByRole('listitem')
  await expect(cards).toHaveCount(3)
  const expected = [
    ['In progress', 'Open-source payouts', 'https://docs.hanzo.ai/docs/proof-of-ai/oss-payouts'],
    ['In progress', 'Author royalty', 'https://hips.hanzo.ai/docs/hip-1000-author-royalty'],
    ['Live', 'Referrals', 'https://docs.hanzo.ai/docs/referrals'],
  ]
  for (const [i, [tag, title, href]] of expected.entries()) {
    const card = cards.nth(i)
    await expect(card.getByText(tag, { exact: true })).toBeVisible()
    await expect(card.getByRole('heading', { level: 3 })).toHaveText(title)
    await expect(card.getByRole('link')).toHaveAttribute('href', href)
  }
  await expect(cards.nth(1)).toContainText('Prove you control a repository and accrue a royalty on what others spend running projects built from it. Tracked in a ledger; payouts are settled by hand today.')
  await expect(earn.getByText(/\d+%/)).toHaveCount(1) // only the referral share; the royalty figure is not on HIP-1000's public page
  await expect(earn.getByText('Rewards in AI for builders are not designed yet. Mining rewards are for proved compute.')).toBeVisible()
  await expect(earn.getByRole('link', { name: 'Activation phases' })).toHaveAttribute('href', '/roadmap')
})

test('Activation phases leaves /build for the roadmap, where the phases are', async ({ page }) => {
  await page.goto('/build')
  await page.getByRole('link', { name: 'Activation phases' }).click()
  await expect(page).toHaveURL(/\/roadmap$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Gates, not dates.')
})

test('no wrong words anywhere', async ({ page }) => {
  await open(page)
  const text = await page.locator('main').innerText()
  expect(text).not.toContain('docs.hanzo.ai/mcp')
  expect(text).not.toMatch(/fabric/i)
  expect(text).not.toMatch(/bittensor/i)
  expect(text).not.toMatch(/\d+\+? (MCP )?tools/i)
  expect(text).not.toMatch(/Proposed|Beta|Soon/)
  await expect(page.locator('a[href="https://docs.hanzo.ai/mcp"]')).toHaveCount(0)
})

test('/llms.txt is served', async ({ page }) => {
  const res = await page.request.get('/llms.txt')
  expect(res.status()).toBe(200)
  const body = await res.text()
  expect(body).toContain('## Agent Instructions')
  expect(body).toBe(readFileSync('public/llms.txt', 'utf8'))
})

test('the page has its own title and keeps the site description (Shell sets the title, index.html the description)', async ({ page }) => {
  await open(page)
  await expect(page).toHaveTitle('Build on Hanzo Network')
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/)
})

for (const colorScheme of ['dark', 'light'] as const) {
  for (const [width, height] of [[1440, 900], [375, 812]]) {
    test(`axe: build is readable at ${width} in ${colorScheme}`, async ({ page }) => {
      await page.setViewportSize({ width, height })
      await page.emulateMedia({ colorScheme })
      await open(page)
      await expect(page.getByText(fmt(MAIN_HEIGHT)).first()).toBeVisible()
      // axe skips faded-in blocks: scroll down and back so every Reveal has played.
      await page.evaluate(async () => {
        for (let y = 0; y <= document.body.scrollHeight; y += 400) {
          window.scrollTo(0, y)
          await new Promise((r) => setTimeout(r, 40))
        }
        window.scrollTo(0, 0)
      })
      await page.waitForTimeout(500)
      expect(await axeViolations(page)).toEqual([])
    })
  }
}

test('axe: build is readable under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page)
  await expect(page.getByText(fmt(MAIN_HEIGHT)).first()).toBeVisible()
  expect(await axeViolations(page)).toEqual([])
})

test('axe: build with both chains down', async ({ page }) => {
  await open(page, 'down', 'down')
  await expect(page.getByText('unavailable').first()).toBeVisible()
  expect(await axeViolations(page)).toEqual([])
})

test('at 375 nothing scrolls sideways and the code scrolls inside its own box', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await open(page)
  await expect(page.getByText(fmt(MAIN_HEIGHT)).first()).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
  // the longest command is wider than the phone and scrolls in its own pre
  const pre = page.locator('#agent').getByLabel('Hosted, needs sign-in', { exact: true })
  expect(await pre.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true)
  expect((await pre.boundingBox())!.width).toBeLessThanOrEqual(375)
})

test('every Copy button is at least 44px tall; the button never sits on top of the command', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await open(page)
  const buttons = page.getByRole('button', { name: /^Copy / })
  const n = await buttons.count()
  expect(n).toBe(20) // quickstart 1, connect 4, endpoints 6 URLs and 4 commands, network 2, machine 3 (the validator command is not offered)
  for (let i = 0; i < n; i++) expect((await buttons.nth(i).boundingBox())!.height).toBeGreaterThanOrEqual(44)
  for (const label of ['Claude Code', 'Codex', 'Hosted, needs sign-in']) {
    const copy = (await page.getByRole('button', { name: `Copy ${label}`, exact: true }).boundingBox())!
    const code = (await page.getByLabel(label, { exact: true }).boundingBox())!
    expect(copy.y + copy.height).toBeLessThanOrEqual(code.y)
  }
})

test('at 375 the network table stacks: each cell under the one before and named', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await open(page)
  const cells = row(page, 'Chain ID').getByRole('cell')
  const boxes = await Promise.all([0, 1, 2].map(async (i) => (await cells.nth(i).boundingBox())!))
  expect(boxes[1].y).toBeGreaterThanOrEqual(boxes[0].y + boxes[0].height - 1)
  expect(boxes[2].y).toBeGreaterThanOrEqual(boxes[1].y + boxes[1].height - 1)
  for (const b of boxes) expect(b.x + b.width).toBeLessThanOrEqual(375)
  await expect(cells.nth(0)).toHaveText(/^mainnet\s*36963$/i, { useInnerText: true })
  await expect(cells.nth(2)).toHaveText(/^devnet\s*36964$/i, { useInnerText: true })
})

test('at 1440 the network table is three columns side by side, with no repeated labels', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await open(page)
  const cells = row(page, 'Chain ID').getByRole('cell')
  const [a, b, c] = await Promise.all([0, 1, 2].map(async (i) => (await cells.nth(i).boundingBox())!))
  expect(b.x).toBeGreaterThan(a.x + a.width - 1)
  expect(c.x).toBeGreaterThan(b.x + b.width - 1)
  expect(Math.abs(a.y - c.y)).toBeLessThan(2)
  await expect(cells.nth(0)).toHaveText('36963', { useInnerText: true })
})

test('the page works when the model catalog is down (it does not use it)', async ({ page }) => {
  await serveRpc(page)
  await failModels(page)
  await page.goto('/build')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Start building.')
  await expect(page.locator('#quickstart').getByRole('link', { name: 'Get an API key' })).toBeVisible()
})

test('the validator command is not offered to copy: the current release refuses it, and the page says so', async ({ page }) => {
  await page.goto('/build#validator')
  const v = page.locator('#validator')
  await expect(v.getByText('hanzod refused (422): no pinned digest for linux-amd64')).toBeVisible()
  await expect(v.getByRole('button', { name: /copy/i })).toHaveCount(0)
  await expect(v).not.toContainText('Works with mainnet, testnet or devnet')
})
