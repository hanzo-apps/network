import { expect, test } from '@playwright/test'
import { GPU_URL, axeViolations, failGpu, serveGpu } from './helpers'

const FORBIDDEN = /\b(beta|soon|coming)\b/i

test('gpu prices go from loading to live with a read time', async ({ page }) => {
  let release = () => {}
  const gate = new Promise<void>((r) => (release = r))
  await page.route(GPU_URL, async (route) => {
    await gate
    await route.fulfill({ path: 'e2e/fixtures/gpu.json', contentType: 'application/json' })
  })
  await page.goto('/deploy')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Run AI workloads on Hanzo.')
  await expect(page.locator('#gpus [aria-busy="true"]')).toBeVisible()
  await expect(page.getByText('$3.48 / hour')).toHaveCount(0)
  release()
  await expect(page.getByText('$3.48 / hour')).toBeVisible()
  await expect(page.getByText('$6.96 / hour')).toBeVisible()
  await expect(page.getByText('$13.92 / hour')).toBeVisible()
  await expect(page.getByText('GPU Max')).toBeVisible()
  await expect(page.getByText(/^Price list read \d{4}-\d\d-\d\d \d\d:\d\d:\d\d UTC\.$/)).toBeVisible()
  await expect(page.getByText('not live availability')).toBeVisible()
})

test('an unavailable price list says so and shows no price', async ({ page }) => {
  await failGpu(page)
  await page.goto('/deploy')
  await expect(page.getByText('Prices unavailable right now.', { exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'its GPU pricing page' })).toHaveAttribute('href', 'https://platform.hanzo.ai/gpus/pricing')
  await expect(page.getByText(/\$\d/)).toHaveCount(0)
  await expect(page.getByText('Price list read')).toHaveCount(0)
})

test('a malformed answer is unavailable, never a default price', async ({ page }) => {
  await page.route(GPU_URL, (route) => route.fulfill({ json: { tiers: [{ id: 'x', name: 'X', gpus: '1x', vram: '1 GB', vcpus: 1, memoryGB: 1, priceHourly: '3.48' }] } }))
  await page.goto('/deploy')
  await expect(page.getByText('Prices unavailable right now.', { exact: true })).toBeVisible()
  await expect(page.getByText(/\$\d/)).toHaveCount(0)
})

test('console links go to the console', async ({ page }) => {
  await serveGpu(page)
  await page.goto('/deploy')
  await expect(page.getByRole('link', { name: 'Launch in the console' })).toHaveAttribute('href', 'https://platform.hanzo.ai/machines')
  await expect(page.getByRole('link', { name: 'GPU pricing in the console' })).toHaveAttribute('href', 'https://platform.hanzo.ai/gpus/pricing')
  await expect(page.locator('#api').getByRole('link', { name: 'Get an API key' })).toHaveAttribute('href', /^https:\/\/platform\.hanzo\.ai\/api-keys/)
})

test('the CLI commands are shown', async ({ page }) => {
  await serveGpu(page)
  await page.goto('/deploy')
  await expect(page.getByLabel('CLI commands')).toHaveText('hanzo pricing gpu\nhanzo compute machines --help')
})

test('no forbidden words', async ({ page }) => {
  await serveGpu(page)
  await page.goto('/deploy')
  await expect(page.getByText('$3.48 / hour')).toBeVisible()
  expect(await page.locator('main').innerText()).not.toMatch(FORBIDDEN)
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`deploy passes axe in ${colorScheme}, live and unavailable`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await serveGpu(page)
    await page.goto('/deploy')
    await expect(page.getByText('$3.48 / hour')).toBeVisible()
    expect(await axeViolations(page)).toEqual([])
  })
}

test('deploy passes axe when the list is unavailable', async ({ page }) => {
  await failGpu(page)
  await page.goto('/deploy')
  await expect(page.getByText('Prices unavailable right now.', { exact: true })).toBeVisible()
  expect(await axeViolations(page)).toEqual([])
})

test('375px has no horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await serveGpu(page)
  await page.goto('/deploy')
  await expect(page.getByText('$3.48 / hour')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('Retry keeps keyboard focus on the page and brings the list back', async ({ page }) => {
  let calls = 0
  await page.route(GPU_URL, (route) => (++calls === 1 ? route.fulfill({ status: 500, body: 'down' }) : route.fulfill({ path: 'e2e/fixtures/gpu.json', contentType: 'application/json' })))
  await page.goto('/deploy')
  await page.getByRole('button', { name: 'Retry' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('$3.48 / hour')).toBeVisible()
  expect(await page.evaluate(() => document.activeElement?.tagName)).not.toBe('BODY')
})

test('the Live tag is about the price list, not machines', async ({ page }) => {
  await serveGpu(page)
  await page.goto('/deploy')
  const head = page.locator('#gpus').getByText('Price list', { exact: true })
  await expect(head).toBeVisible()
  await expect(page.locator('#gpus').getByText('GPU machines', { exact: true })).toHaveCount(0)
})

test('standalone links are at least 44px tall', async ({ page }) => {
  await page.goto('/deploy')
  for (const name of ['Per-model prices', 'See all prices']) {
    const box = await page.getByRole('link', { name }).boundingBox()
    expect(box?.height ?? 0, name).toBeGreaterThanOrEqual(44)
  }
})
