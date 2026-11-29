import { expect, test, type Page } from '@playwright/test'
import { PARTS, STAGES } from '../src/lib/governance'
import { axeViolations } from './helpers'

const open = async (page: Page, size?: { width: number; height: number }) => {
  if (size) await page.setViewportSize(size)
  await page.goto('/governance')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
}

const scrollThrough = async (page: Page) => {
  await page.evaluate(async () => {
    for (let y = 0; y <= document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 30))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(500)
}

test('the head and the six stages of the HIP lifecycle, in order', async ({ page }) => {
  await open(page)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('How the network decides.')
  const steps = page.getByRole('list', { name: 'Proposal lifecycle' }).getByRole('listitem')
  await expect(steps).toHaveCount(STAGES.length)
  for (const [i, s] of STAGES.entries()) {
    await expect(steps.nth(i).getByRole('heading', { level: 3 })).toHaveText(s.name)
    await expect(steps.nth(i)).toContainText(s.text)
  }
})

test('each part is a card with a status, a name, one sentence and one link', async ({ page }) => {
  await open(page)
  const group = page.locator('main section').filter({ has: page.getByRole('heading', { level: 2, name: 'Where it is decided.' }) })
  const cards = group.getByRole('listitem')
  await expect(cards).toHaveCount(PARTS.length)
  for (const [i, p] of PARTS.entries()) {
    const card = cards.nth(i)
    await expect(card.getByRole('heading', { level: 3 })).toHaveText(p.name)
    await expect(card.getByText(p.tag, { exact: true })).toBeVisible()
    await expect(card).toContainText(p.text)
    await expect(card.getByRole('link')).toHaveAttribute('href', p.href)
  }
})

test('only the three status words, and none of the forbidden words, a figure for the treasury or a Zoo claim', async ({ page }) => {
  await open(page)
  const tags = await page.locator('main span.font-mono.uppercase.rounded-full').allTextContents()
  expect(tags.length).toBe(PARTS.length)
  for (const t of tags) expect(['Live', 'In progress', 'Designed']).toContain(t)
  const text = await page.locator('main').innerText()
  expect(text).not.toMatch(/\bbeta\b|\bsoon\b|coming|\bsale\b|staking|reward|trillion|\b[12]T\b|zoo|invest|airdrop/i)
  expect(await page.locator('main').innerHTML(), 'the page itself (the header carries the Foundation link)').not.toMatch(/github\.com\/luxfi|zoo\.ngo/i)
})

test('the head and the first section paint without an entrance animation', async ({ page }) => {
  await page.goto('/governance')
  for (const loc of [page.getByRole('heading', { level: 1 }), page.getByRole('heading', { level: 2 }).first()]) {
    await expect(loc).toBeVisible()
    expect(await loc.evaluate((el) => getComputedStyle(el.closest('[style]') ?? el).opacity)).toBe('1')
  }
})

for (const colorScheme of ['dark', 'light'] as const) {
  for (const size of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    test(`governance is readable in ${colorScheme} at ${size.width} (axe, WCAG 2.2 AA) and does not scroll sideways`, async ({ page }) => {
      await page.emulateMedia({ colorScheme })
      await open(page, size)
      await scrollThrough(page)
      expect(await axeViolations(page)).toEqual([])
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    })
  }
}
