import { expect, test } from '@playwright/test'
import { axeViolations } from './helpers'

for (const colorScheme of ['light', 'dark'] as const) {
  test(`providers is readable in ${colorScheme} (axe)`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/providers')
    expect(await axeViolations(page)).toEqual([])
  })
}

test('providers says what is in progress and what is designed', async ({ page }) => {
  await page.goto('/providers')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  const cards = page.locator('#ways li')
  await expect(cards).toHaveCount(3)
  await expect(cards.nth(0)).toContainText('In progress')
  await expect(cards.nth(0)).toContainText('earns nothing today')
  await expect(cards.nth(0)).toContainText('not a public provider market')
  await expect(cards.nth(1)).toContainText('hanzo chain up testnet')
  await expect(cards.nth(2)).toContainText('Designed')
  await expect(page.getByRole('link', { name: 'Join as a provider' })).toHaveAttribute('href', '/providers/join')
  await expect(page.getByRole('link', { name: 'Nodes in the console' })).toHaveAttribute('href', 'https://platform.hanzo.ai/nodes')
})

test('providers has no overflow at 375px and no forbidden words', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('/providers')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  expect(await page.locator('main, body').first().innerText()).not.toMatch(/\b(beta|soon|coming|fabric)\b/i)
})

test('/providers offers no validator command to copy, and says why', async ({ page }) => {
  await page.goto('/providers')
  await expect(page.getByText('hanzod refused (422): no pinned digest for linux-amd64')).toBeVisible()
  await expect(page.locator('main pre, main [data-slot="code"]').filter({ hasText: 'hanzo chain up' })).toHaveCount(0)
})
