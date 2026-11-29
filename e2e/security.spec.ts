import { expect, test, type Page } from '@playwright/test'
import { axeViolations, serveChain, serveModels } from './helpers'

/** The page's own text: the h1's parent, so the shared footer and cookie bar are left out. */
const own = (page: Page) => page.getByRole('heading', { level: 1 }).locator('xpath=ancestor::header/..').innerText()

const FORBIDDEN = /\b(beta|soon|coming|open source|fabric)\b/i

test.beforeEach(async ({ page }) => {
  await serveChain(page)
  await serveModels(page)
  await page.goto('/security')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

test('security: heading, tags, sources and the reporting address', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toContainText('still a design')
  for (const tag of ['In progress', 'Designed']) await expect(page.getByText(tag, { exact: true }).first()).toBeVisible()
  // nothing here is observed on the wire, so nothing is Live
  await expect(page.getByText('Live', { exact: true })).toHaveCount(0)
  await expect(page.getByText('post-quantum handshake').first()).toBeVisible()
  await expect(page.getByRole('link', { name: 'security@hanzo.ai' })).toHaveAttribute('href', 'mailto:security@hanzo.ai')
  expect(await page.locator('a[href*="hips.hanzo.ai/docs/hip-"]').count()).toBe(6)
})

test('security: no forbidden word', async ({ page }) => {
  const main = await own(page)
  expect(main).not.toMatch(FORBIDDEN)
})

test('security: axe clean in both colour schemes', async ({ page }) => {
  for (const colorScheme of ['dark', 'light'] as const) {
    await page.emulateMedia({ colorScheme })
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 400) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 30))
      }
    })
    await page.waitForTimeout(500)
    expect(await axeViolations(page)).toEqual([])
  }
})

test('security: no horizontal overflow at 375px', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/security')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})
