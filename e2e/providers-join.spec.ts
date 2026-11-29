import { expect, test } from '@playwright/test'
import { axeViolations } from './helpers'

for (const colorScheme of ['light', 'dark'] as const) {
  test(`join is readable in ${colorScheme} (axe)`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/providers/join')
    expect(await axeViolations(page)).toEqual([])
  })
}

test('join prints only the checked commands, in order', async ({ page }) => {
  await page.goto('/providers/join')
  const pres = page.locator('#steps pre')
  await expect(pres).toHaveText(['npm install -g hanzo', 'hanzo login', 'hanzo link', 'hanzo link status'])
  await expect(page.locator('#steps li')).toHaveCount(4)
  await expect(page.getByText('You need a Hanzo account').first()).toBeVisible()
  await expect(page.getByText('nothing here pays out today')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Create an account' })).toHaveAttribute('href', 'https://platform.hanzo.ai/signup')
})

test('join has no overflow at 375px and no forbidden words', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('/providers/join')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  expect(await page.locator('body').innerText()).not.toMatch(/\b(beta|soon|coming|fabric)\b/i)
})

test('does not claim what sign-in does in the browser', async ({ page }) => {
  await page.goto('/providers/join')
  await expect(page.getByText('opens your browser')).toHaveCount(0)
})

test('the join steps offer no validator command the current release refuses', async ({ page }) => {
  await page.goto('/providers/join')
  await expect(page.locator('main')).not.toContainText('hanzo chain up')
})
