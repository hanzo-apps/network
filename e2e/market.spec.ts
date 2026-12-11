import { expect, test, type Page } from '@playwright/test'
import { axeViolations, serveChain, serveModels } from './helpers'
import { FAMILY } from '../src/lib/family'
import { AREAS, FLOWS } from '../src/lib/market'

const SHOP = 'https://api.hanzo.ai/v1/marketplace/shop'

test.beforeEach(async ({ page }) => {
  await serveChain(page)
  await serveModels(page)
  await page.route(SHOP, (r) => r.fulfill({ path: 'e2e/fixtures/marketplace.json', contentType: 'application/json' }))
  await page.route(/api\.hanzo\.ai\/v1\/(event|project\/tags)/, (route) => route.abort())
})

const family = (page: Page, where: 'header' | 'contentinfo' | 'Menu') =>
  (where === 'header' ? page.locator('header') : where === 'Menu' ? page.getByRole('navigation', { name: 'Menu' }) : page.getByRole('contentinfo')).getByRole(
    'navigation',
    { name: 'Hanzo family' },
  )

const expectFamily = async (page: Page, where: 'header' | 'contentinfo' | 'Menu') => {
  const nav = family(page, where)
  const links = nav.getByRole('link')
  await expect(links).toHaveCount(3)
  for (const [i, m] of FAMILY.entries()) {
    await expect(links.nth(i)).toContainText(m.label)
    await expect(links.nth(i)).toHaveAttribute('href', m.href)
  }
  await expect(nav.locator('[aria-current]')).toHaveCount(1)
  await expect(nav.locator('[aria-current]')).toHaveAttribute('href', 'https://hanzo.network')
  await expect(nav.locator('a[target]')).toHaveCount(0)
}

test('header and footer carry Apps · Market · Network, Network current, on every width', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await expectFamily(page, 'header')
  await expect(family(page, 'header').getByRole('link')).toHaveText(['Apps', 'Market', 'Network'])
  await expectFamily(page, 'contentinfo')
  for (const m of FAMILY) await expect(family(page, 'contentinfo')).toContainText(m.blurb)

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/marketplace')
  await expect(family(page, 'header')).toBeHidden()
  await page.getByRole('button', { name: 'Open menu' }).click()
  await expectFamily(page, 'Menu')
  for (const l of await family(page, 'Menu').getByRole('link').all()) expect((await l.boundingBox())!.height).toBeGreaterThanOrEqual(44)
  await expectFamily(page, 'contentinfo')
})

test('the market section shows each part with the tag lib/market.ts reads from the status data', async ({ page }) => {
  await page.goto('/marketplace')
  const section = page.locator('#market')
  await expect(section.getByRole('heading', { level: 2 })).toHaveText('hanzo.market and the network.')
  for (const area of AREAS) {
    const col = section.locator(`[data-area="${area.name}"]`)
    await expect(col.getByText(area.name, { exact: true })).toBeVisible()
    await expect(col.locator('[data-part]')).toHaveCount(area.parts.length)
    for (const p of area.parts) {
      const card = col.locator(`[data-part="${p.title}"]`)
      await expect(card.getByRole('heading', { level: 3 })).toHaveText(p.title)
      await expect(card.getByText(p.text)).toBeVisible()
      await expect(card.getByText(/^(Live|In progress|Designed)$/)).toHaveText(p.tag)
    }
  }
  await expect(section.getByText('People (experts) and agents are hired through the same job flow, with the same escrow.')).toBeVisible()
  const flows = section.getByRole('list', { name: 'On hanzo.market' }).getByRole('link')
  await expect(flows).toHaveCount(FLOWS.length)
  for (const [i, f] of FLOWS.entries()) await expect(flows.nth(i)).toHaveAttribute('href', f.href)
  await expect(page.locator('a[href*="hanzo.market/apps"]')).toHaveCount(0)
})

test('the market section links within the site to Proof of AI and the settlement design', async ({ page }) => {
  await page.goto('/marketplace')
  await page.locator('#market').getByRole('link', { name: 'Architecture' }).click()
  await expect(page).toHaveURL(/\/network#settlement$/)
})

for (const colorScheme of ['light', 'dark'] as const)
  for (const width of [1440, 390])
    test(`the market section is clean at ${width}px in ${colorScheme}: axe, no sideways scroll`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/marketplace#market')
      await expect(page.locator('#market [data-part]').first()).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
      expect(await axeViolations(page)).toEqual([])
    })
