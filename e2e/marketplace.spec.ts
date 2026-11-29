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
  await expect(page.getByRole('alert')).toContainText('unavailable')
  await expect(page.getByText('No public listings')).toHaveCount(0)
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
