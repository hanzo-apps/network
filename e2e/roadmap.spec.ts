import { expect, test, type Page } from '@playwright/test'
import { axeViolations, serveChain, serveModels } from './helpers'

/** The page's own text: the h1's parent, so the shared footer and cookie bar are left out. */
const own = (page: Page) => page.getByRole('heading', { level: 1 }).locator('xpath=ancestor::header/..').innerText()

const FORBIDDEN = /\b(beta|soon|coming|open source|fabric)\b/i

test.beforeEach(async ({ page }) => {
  await serveChain(page)
  await serveModels(page)
  await page.goto('/roadmap')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

test('roadmap: heading, tags, gates and sources, no date', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Gates, not dates.')
  for (const tag of ['Live', 'In progress', 'Designed']) await expect(page.getByText(tag, { exact: true }).first()).toBeVisible()
  expect(await page.locator('#gates ol > li').count()).toBe(6)
  expect(await page.getByText('Gate', { exact: true }).count()).toBe(6)
  const text = await own(page)
  expect(text).not.toMatch(/20\d\d|\bQ[1-4]\b/)
})

test('roadmap: no forbidden word', async ({ page }) => {
  const main = await own(page)
  expect(main).not.toMatch(FORBIDDEN)
})

test('roadmap: axe clean in both colour schemes', async ({ page }) => {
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

test('roadmap: no horizontal overflow at 375px', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/roadmap')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})
