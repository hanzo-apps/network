import { expect, test, type Page } from '@playwright/test'
import { HIP_ENTRIES, PAPERS } from '../src/lib/research'
import { axeViolations } from './helpers'

const open = async (page: Page, size?: { width: number; height: number }) => {
  if (size) await page.setViewportSize(size)
  await page.goto('/research')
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

test('the head, then the papers and the proposals, each a card with a status, a title, its own status or date, one sentence and one link', async ({ page }) => {
  await open(page)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The research behind the network.')
  await expect(page.locator('main h2')).toHaveText(['Papers.', 'Proposals.'])
  for (const [heading, items] of [['Papers.', PAPERS], ['Proposals.', HIP_ENTRIES]] as const) {
    const group = page.locator('main section').filter({ has: page.getByRole('heading', { level: 2, name: heading, exact: true }) })
    const cards = group.getByRole('listitem')
    await expect(cards).toHaveCount(items.length)
    for (const [i, e] of items.entries()) {
      const card = cards.nth(i)
      await expect(card.getByRole('heading', { level: 3 })).toHaveText(e.name)
      await expect(card.getByText(e.tag, { exact: true })).toBeVisible()
      await expect(card).toContainText(e.meta!)
      await expect(card).toContainText(e.text)
      await expect(card.getByRole('link')).toHaveAttribute('href', e.href)
    }
  }
})

test('only the three status words, and none of the forbidden words or the treasury figure', async ({ page }) => {
  await open(page)
  const tags = await page.locator('main span.font-mono.uppercase.rounded-full').allTextContents()
  expect(tags.length).toBe(PAPERS.length + HIP_ENTRIES.length)
  for (const t of tags) expect(['Live', 'In progress', 'Designed']).toContain(t)
  const text = await page.locator('main').innerText()
  expect(text).not.toMatch(/\bbeta\b|\bsoon\b|coming|\bsale\b|staking|reward|trillion|\b[12]T\b|zoo|invest|airdrop/i)
  expect(await page.locator('main').innerHTML(), 'the page itself (the header carries the Foundation link)').not.toMatch(/github\.com\/luxfi|zoo\.ngo/i)
})

test('the head and the first section paint without an entrance animation', async ({ page }) => {
  await page.goto('/research')
  for (const loc of [page.getByRole('heading', { level: 1 }), page.getByRole('heading', { level: 2 }).first(), page.getByRole('listitem').first()]) {
    await expect(loc).toBeVisible()
    expect(await loc.evaluate((el) => getComputedStyle(el.closest('[style]') ?? el).opacity)).toBe('1')
  }
})

for (const colorScheme of ['dark', 'light'] as const) {
  for (const size of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    test(`research is readable in ${colorScheme} at ${size.width} (axe, WCAG 2.2 AA) and does not scroll sideways`, async ({ page }) => {
      await page.emulateMedia({ colorScheme })
      await open(page, size)
      await scrollThrough(page)
      expect(await axeViolations(page)).toEqual([])
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    })
  }
}
