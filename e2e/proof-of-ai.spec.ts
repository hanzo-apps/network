import { expect, test } from '@playwright/test'
import { axeViolations, serveChain } from './helpers'

const scrollThrough = async (page: import('@playwright/test').Page) => {
  await page.evaluate(async () => {
    for (let y = 0; y <= document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 30))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(500)
}

test('the h1 and the two parts, implemented first and designed after', async ({ page }) => {
  await serveChain(page)
  await page.goto('/proof-of-ai')
  await expect(page.getByRole('heading', { level: 1, name: 'Proof of AI.' })).toBeVisible()
  const impl = page.locator('#implemented')
  await expect(impl).toContainText('Go verifier')
  await expect(impl).toContainText('22 tests')
  await expect(impl.getByText('In progress', { exact: true })).toBeVisible()
  await expect(impl.getByText('Designed', { exact: true })).toHaveCount(0)
  const designed = page.locator('#designed')
  await expect(designed.getByText('Designed', { exact: true }).first()).toBeVisible()
  await expect(designed.locator('ol li')).toHaveCount(7)
  const order = await page.locator('#implemented, #designed').evaluateAll((els) => els.map((e) => e.id))
  expect(order).toEqual(['implemented', 'designed'])
})

test('the cap is the one supply figure, labelled Designed, and links to economics', async ({ page }) => {
  await serveChain(page)
  await page.goto('/proof-of-ai')
  await expect(page.locator('#designed')).toContainText('2T AI')
  await expect(page.locator('#designed').getByRole('link', { name: 'Economics' })).toHaveAttribute('href', '/economics')
})

test('no status word beyond Live, In progress and Designed', async ({ page }) => {
  await serveChain(page)
  await page.goto('/proof-of-ai')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(await page.locator('body').innerText()).not.toMatch(/\b(beta|soon|coming)\b/i)
})

for (const size of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
  test(`axe is clean and nothing overflows at ${size.width}`, async ({ page }) => {
    await page.setViewportSize(size)
    await serveChain(page)
    await page.goto('/proof-of-ai')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await scrollThrough(page)
    expect(await axeViolations(page)).toEqual([])
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  })
}
