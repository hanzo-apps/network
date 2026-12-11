import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'
import { axeViolations } from './helpers'

const SHOP = 'https://api.hanzo.ai/v1/marketplace/shop'
const serve = (page: import('@playwright/test').Page) => page.route(SHOP, (r) => r.fulfill({ path: 'e2e/fixtures/marketplace.json', contentType: 'application/json' }))

for (const colorScheme of ['light', 'dark'] as const) {
  test(`marketplace is readable in ${colorScheme} (axe)`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await serve(page)
    await page.goto('/marketplace')
    await expect(page.locator('#listings li').first()).toBeVisible()
    expect(await axeViolations(page)).toEqual([])
  })
}

test('marketplace goes from loading to live listings with an as-of time', async ({ page }) => {
  let release!: () => void
  const gate = new Promise<void>((r) => (release = r))
  await page.route(SHOP, async (r) => {
    await gate
    await r.fulfill({ path: 'e2e/fixtures/marketplace.json', contentType: 'application/json' })
  })
  await page.goto('/marketplace')
  await expect(page.getByText('Loading…')).toBeVisible()
  release()
  await expect(page.locator('#listings li')).toHaveCount(9)
  await expect(page.getByRole('heading', { name: 'Hanzo Cloud MCP' })).toBeVisible()
  await expect(page.getByText(/9 of 9 listings · as of \d{4}-\d\d-\d\d \d\d:\d\d:\d\d UTC/)).toBeVisible()
  await expect(page.getByText('Free').first()).toBeVisible()
  await expect(page.getByText('Rating')).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Docs for Hanzo Cloud MCP' })).toHaveAttribute('href', 'https://docs.hanzo.ai/docs/mcp')
  await expect(page.getByText('not machines', { exact: false })).toBeVisible()
})

test('marketplace says so when there are no listings', async ({ page }) => {
  await page.route(SHOP, (r) => r.fulfill({ json: { listings: [], total: 0, facets: {} } }))
  await page.goto('/marketplace')
  await expect(page.getByText('No public listings right now.')).toBeVisible()
  await expect(page.getByText('unavailable')).toHaveCount(0)
})

test('marketplace says unavailable, not empty, when the shop is down', async ({ page }) => {
  await page.route(SHOP, (r) => r.fulfill({ status: 500, body: 'down' }))
  await page.goto('/marketplace')
  await expect(page.getByText('Listings are unavailable right now.')).toBeVisible()
  await expect(page.getByRole('alert')).toHaveCount(0)
  await expect(page.locator('#listings').getByText('Live', { exact: true })).toHaveCount(0)
  await expect(page.getByText('No public listings')).toHaveCount(0)
})

test('marketplace Retry keeps focus on the page and brings the listings back', async ({ page }) => {
  let calls = 0
  await page.route(SHOP, (r) => (++calls === 1 ? r.fulfill({ status: 500, body: 'down' }) : r.fulfill({ path: 'e2e/fixtures/marketplace.json', contentType: 'application/json' })))
  await page.goto('/marketplace')
  await page.getByRole('button', { name: 'Retry' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#listings li')).toHaveCount(9)
  expect(await page.evaluate(() => document.activeElement?.tagName)).not.toBe('BODY')
  await expect(page.locator('#listings').getByText('Live', { exact: true })).toBeVisible()
})

test('marketplace links the console, not an unverified marketplace page', async ({ page }) => {
  await serve(page)
  await page.goto('/marketplace')
  await expect(page.locator('a[href="https://platform.hanzo.ai/marketplace"]')).toHaveCount(0)
  await expect(page.getByText('console and the API take each step')).toHaveCount(0)
})

test('marketplace counts a malformed listing instead of hiding it', async ({ page }) => {
  const body = JSON.parse(readFileSync('e2e/fixtures/marketplace.json', 'utf8'))
  body.listings[1] = { id: 'x' }
  await page.route(SHOP, (r) => r.fulfill({ json: body }))
  await page.goto('/marketplace')
  await expect(page.locator('#listings li')).toHaveCount(8)
  await expect(page.getByText('1 listing was left out')).toBeVisible()
})

test('marketplace has no overflow at 375px and no forbidden words', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await serve(page)
  await page.goto('/marketplace')
  await expect(page.locator('#listings li').first()).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  expect(await page.locator('#listings, header').first().innerText()).not.toMatch(/\b(beta|soon|coming|fabric)\b/i)
})

test('marketplace relates hanzo.app, hanzo.market and this network in one sentence, and links the first two', async ({ page }) => {
  await serve(page)
  await page.goto('/marketplace')
  const s = page.locator('section#surfaces')
  await expect(s.getByRole('heading', { level: 2 })).toHaveText('App, market, network.')
  await expect(s).toContainText(
    'hanzo.app is the first-party app directory and launcher; hanzo.market is where people, bots and agents find, install, hire and sell; hanzo.network is the open network underneath: compute today, while verification and settlement keep the In progress and Designed tags this site gives them.',
  )
  await expect(s.getByRole('link', { name: 'hanzo.app', exact: true })).toHaveAttribute('href', 'https://hanzo.app')
  await expect(s.getByRole('link', { name: 'hanzo.market', exact: true })).toHaveAttribute('href', 'https://hanzo.market')
  await expect(s.getByRole('link', { name: 'Proof of AI', exact: true })).toHaveAttribute('href', '/proof-of-ai')
  const open = s.getByRole('link', { name: 'Open hanzo.market' })
  await expect(open).toHaveAttribute('href', 'https://hanzo.market')
  expect((await open.boundingBox())!.height).toBeGreaterThanOrEqual(44)
})

test('marketplace tells the four commercial modes apart and marks none Live', async ({ page }) => {
  await serve(page)
  await page.goto('/marketplace')
  const s = page.locator('section#surfaces')
  await expect(s.getByRole('heading', { level: 4 })).toHaveText(['Free install', 'Entitlement', 'Metered, per call', 'Escrow jobs'])
  await expect(s.locator('span.h-6.rounded-full')).toHaveText(['In progress', 'In progress', 'In progress', 'In progress'])
  await expect(s).toContainText('Implemented in the hanzo.market storefront')
  await expect(s).toContainText('decided when it signs in on hanzo.app')
  await expect(s).toContainText('not confirmed served')
  await expect(s).toContainText('show as pending on hanzo.market')
  await expect(s.getByText(/guarantee/i)).toHaveCount(0)
})

test('marketplace keeps its surfaces section when the shop is down, and does not scroll sideways at 390', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.route(SHOP, (r) => r.fulfill({ status: 500, body: 'down' }))
  await page.goto('/marketplace')
  await expect(page.getByText('Listings are unavailable right now.')).toBeVisible()
  await expect(page.locator('section#surfaces').getByRole('heading', { level: 2 })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})
