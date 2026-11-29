import { expect, test } from '@playwright/test'
import { MODELS_URL, axeViolations, failModels, serveModels } from './helpers'

const FORBIDDEN = /\b(beta|soon|coming)\b/i

test('the catalog goes from loading to live with counts, labs and a read time', async ({ page }) => {
  let release = () => {}
  const gate = new Promise<void>((r) => (release = r))
  await page.route(MODELS_URL, async (route) => {
    await gate
    await route.fulfill({ path: 'e2e/fixtures/models.json', contentType: 'application/json' })
  })
  await page.goto('/inference')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('What the network serves now.')
  await expect(page.locator('header [aria-busy="true"]')).toBeVisible()
  await expect(page.getByText('models, live')).toHaveCount(0)
  release()
  await expect(page.getByText('models, live')).toBeVisible()
  const labs = page.getByRole('list', { name: 'Models by lab' }).getByRole('listitem')
  expect(await labs.count()).toBeGreaterThan(1)
  await expect(labs.first()).toContainText('Hanzo')
  await expect(page.getByText(/^Catalog read \d{4}-\d\d-\d\d \d\d:\d\d:\d\d UTC\./)).toBeVisible()
})

test('an unavailable catalog says so and shows no count', async ({ page }) => {
  await failModels(page)
  await page.goto('/inference')
  await expect(page.getByText('Model catalog unavailable right now.', { exact: true })).toBeVisible()
  await expect(page.getByText('models, live')).toHaveCount(0)
  await expect(page.getByText('Catalog read')).toHaveCount(0)
})

test('the endpoint and the first call are shown, with a link to /pricing', async ({ page }) => {
  await serveModels(page)
  await page.goto('/inference')
  await expect(page.getByLabel('API endpoints')).toContainText('https://api.hanzo.ai/v1/chat/completions')
  await expect(page.getByLabel('API endpoints')).toContainText('https://api.hanzo.ai/v1/models')
  await expect(page.getByLabel('curl command')).toContainText('"model":"hanzo/zen"')
  await expect(page.getByRole('link', { name: 'Per-model prices' })).toHaveAttribute('href', '/pricing')
})

test('no forbidden words', async ({ page }) => {
  await serveModels(page)
  await page.goto('/inference')
  await expect(page.getByText('models, live')).toBeVisible()
  expect(await page.locator('main').innerText()).not.toMatch(FORBIDDEN)
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`inference passes axe in ${colorScheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await serveModels(page)
    await page.goto('/inference')
    await expect(page.getByText('models, live')).toBeVisible()
    expect(await axeViolations(page)).toEqual([])
  })
}

test('inference passes axe when the catalog is unavailable', async ({ page }) => {
  await failModels(page)
  await page.goto('/inference')
  await expect(page.getByText('Model catalog unavailable right now.', { exact: true })).toBeVisible()
  expect(await axeViolations(page)).toEqual([])
})

test('375px has no horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await serveModels(page)
  await page.goto('/inference')
  await expect(page.getByText('models, live')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('Retry keeps keyboard focus on the page and brings the catalog back', async ({ page }) => {
  let calls = 0
  await page.route(MODELS_URL, (route) => (++calls === 1 ? route.fulfill({ status: 500, body: 'down' }) : route.fulfill({ path: 'e2e/fixtures/models.json', contentType: 'application/json' })))
  await page.goto('/inference')
  await page.getByRole('button', { name: 'Retry' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('models, live')).toBeVisible()
  expect(await page.evaluate(() => document.activeElement?.tagName)).not.toBe('BODY')
})

test('an empty catalog is unavailable, never zero live', async ({ page }) => {
  await page.route(MODELS_URL, (route) => route.fulfill({ body: JSON.stringify({ data: [] }), contentType: 'application/json' }))
  await page.goto('/inference')
  await expect(page.getByText('Model catalog unavailable right now.', { exact: true })).toBeVisible()
  await expect(page.getByText('models, live')).toHaveCount(0)
})

for (const width of [320, 375, 1440]) test(`nothing below the catalog moves when it goes from loading to live (no layout shift) at ${width}`, async ({ page }) => {
  let release!: () => void
  const gate = new Promise<void>((r) => (release = r))
  await page.route(MODELS_URL, async (route) => {
    await gate
    await route.fulfill({ path: 'e2e/fixtures/models.json', contentType: 'application/json' })
  })
  await page.setViewportSize({ width, height: 900 })
  await page.goto('/inference')
  const endpoint = page.locator('#endpoint')
  const before = (await endpoint.boundingBox())!.y
  release()
  await expect(page.getByText(/Catalog read/)).toBeVisible()
  const after = (await endpoint.boundingBox())!.y
  expect(after).toBe(before)
})
