import { expect, test, type Page } from '@playwright/test'
import { axeViolations, serveChain, serveModels } from './helpers'

test.beforeEach(async ({ page }) => {
  await serveChain(page)
  await serveModels(page)
  await page.route(/api\.hanzo\.ai\/v1\/(event|project\/tags)/, (route) => route.abort())
})

const GROUPS = ['Compute', 'Network', 'Developers', 'Ecosystem', 'Resources']

const desktop = async (page: Page, width = 1440) => {
  await page.setViewportSize({ width, height: 900 })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  return page.getByRole('navigation', { name: 'Main' })
}

test('the groups are buttons that open one panel each, by click alone', async ({ page }) => {
  const nav = await desktop(page)
  await expect(nav.getByRole('button')).toHaveText(GROUPS)
  const compute = nav.getByRole('button', { name: 'Compute' })
  await expect(compute).toHaveAttribute('aria-expanded', 'false')
  await expect(compute).toHaveAttribute('aria-controls', 'panel-Compute')
  await compute.click()
  await expect(compute).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#panel-Compute').getByRole('link', { name: /Deploy/ })).toBeVisible()
  await nav.getByRole('button', { name: 'Network' }).click()
  await expect(compute).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('[aria-expanded="true"]')).toHaveCount(1)
  await nav.getByRole('button', { name: 'Network' }).click()
  await expect(page.locator('[aria-expanded="true"]')).toHaveCount(0)
})

test('keyboard: Tab reaches the groups, ArrowDown and Enter open, Tab enters the panel, Escape returns focus', async ({ page }) => {
  const nav = await desktop(page)
  const compute = nav.getByRole('button', { name: 'Compute' })
  await page.getByRole('link', { name: 'Hanzo home' }).focus()
  await page.keyboard.press('Tab')
  await expect(compute).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(compute).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Tab')
  await expect(page.locator('#panel-Compute a').first()).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(compute).toHaveAttribute('aria-expanded', 'false')
  await expect(compute).toBeFocused()
  await page.keyboard.press('Space')
  await expect(compute).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await page.keyboard.press('ArrowDown')
  await expect(compute).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#panel-Compute a').first()).toBeFocused()
})

test('tabbing out of the panel, or clicking outside, closes it; a route change closes it', async ({ page }) => {
  const nav = await desktop(page)
  const compute = nav.getByRole('button', { name: 'Compute' })
  await compute.click()
  const count = await page.locator('#panel-Compute a').count()
  await page.locator('#panel-Compute a').last().focus()
  expect(count).toBeGreaterThan(1)
  await page.keyboard.press('Tab')
  await expect(compute).toHaveAttribute('aria-expanded', 'false')
  await expect(nav.getByRole('button', { name: 'Network' })).toBeFocused()
  await compute.click()
  await page.mouse.click(700, 600)
  await expect(compute).toHaveAttribute('aria-expanded', 'false')
  await compute.click()
  await page.evaluate(() => history.pushState({}, '', '/pricing'))
  await page.locator('#panel-Compute').getByRole('link', { name: /Pricing/ }).click()
  await expect(page).toHaveURL(/\/pricing$/)
  await expect(page.locator('[aria-expanded="true"]')).toHaveCount(0)
})

test('Console and Foundation are links; the header and footer say nothing of invites', async ({ page }) => {
  await desktop(page)
  const header = page.locator('header')
  await expect(header.getByRole('link', { name: 'Console' })).toHaveAttribute('href', 'https://platform.hanzo.ai')
  await expect(header.getByRole('link', { name: 'Foundation' })).toHaveAttribute('href', 'https://zoo.ngo')
  await expect(header.getByText(/invite/i)).toHaveCount(0)
  await expect(page.getByRole('contentinfo').getByText(/invite/i)).toHaveCount(0)
  await expect(header.getByRole('link', { name: 'Hanzo home' })).toHaveText('hanzo')
})

test('the panels list real destinations', async ({ page }) => {
  const nav = await desktop(page)
  await nav.getByRole('button', { name: 'Developers' }).click()
  const panel = page.locator('#panel-Developers')
  await expect(panel.getByRole('link', { name: /^Docs/ })).toHaveAttribute('href', 'https://docs.hanzo.ai')
  await expect(panel.getByRole('link', { name: /llms\.txt/ })).toHaveAttribute('href', '/llms.txt')
})

for (const width of [375, 768, 1024, 1280, 1440, 2560]) {
  test(`the header fits at ${width}px: no sideways scroll, nothing outside the window or overlapping`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    const boxes = await page
      .locator('header a:visible, header button:visible')
      .evaluateAll((els) =>
        els.map((e) => {
          const r = e.getBoundingClientRect()
          return { name: (e.textContent || e.getAttribute('aria-label') || '').trim(), x: r.x, y: r.y, right: r.right, bottom: r.bottom }
        }),
      )
    expect(boxes.length).toBeGreaterThan(1)
    for (const b of boxes) {
      expect(b.x, b.name).toBeGreaterThanOrEqual(0)
      expect(b.right, b.name).toBeLessThanOrEqual(width)
    }
    for (let i = 0; i < boxes.length; i++)
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i]!
        const b = boxes[j]!
        const apart = a.right <= b.x + 0.5 || b.right <= a.x + 0.5 || a.bottom <= b.y + 0.5 || b.bottom <= a.y + 0.5
        expect(apart, `${a.name} and ${b.name} overlap`).toBe(true)
      }
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible({ visible: width < 1024 })
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible({ visible: width >= 1024 })
  })
}

test('phone: the drawer opens each group as a disclosure, ends with Foundation and Console, and Escape returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Open menu' })
  await toggle.click()
  const menu = page.getByRole('navigation', { name: 'Menu' })
  await expect(menu.getByRole('button')).toHaveText(GROUPS)
  const compute = menu.getByRole('button', { name: 'Compute' })
  await expect(compute).toHaveAttribute('aria-expanded', 'false')
  await compute.click()
  await expect(compute).toHaveAttribute('aria-expanded', 'true')
  await expect(menu.getByRole('link', { name: /Deploy/ })).toBeVisible()
  await expect(menu.getByRole('link', { name: 'Foundation' })).toHaveAttribute('href', 'https://zoo.ngo')
  await expect(menu.getByRole('link', { name: 'Console' })).toHaveAttribute('href', 'https://platform.hanzo.ai')
  for (const l of await menu.getByRole('link').filter({ visible: true }).all()) expect((await l.boundingBox())!.height).toBeGreaterThanOrEqual(44)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  await page.keyboard.press('Escape')
  await expect(menu).toHaveCount(0)
  await expect(toggle).toBeFocused()
})

for (const scheme of ['light', 'dark'] as const) {
  test(`axe is clean with a panel open (${scheme}) and with the drawer open`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme })
    const nav = await desktop(page)
    await nav.getByRole('button', { name: 'Network' }).click()
    expect(await axeViolations(page)).toEqual([])
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/')
    await page.getByRole('button', { name: 'Open menu' }).click()
    await page.getByRole('navigation', { name: 'Menu' }).getByRole('button', { name: 'Developers' }).click()
    expect(await axeViolations(page)).toEqual([])
  })
}

test('footer: the groups, Genesis as one small link in Resources, no hanzo.ai product columns', async ({ page }) => {
  await page.goto('/')
  const footer = page.getByRole('contentinfo')
  await expect(footer.getByRole('navigation', { name: 'Resources' }).getByRole('link', { name: 'Genesis: ico.hanzo.network' })).toHaveAttribute('href', 'https://ico.hanzo.network')
  for (const gone of ['Models', 'Apps', 'Creative AI', 'API Platform', 'Cloud', 'Solutions', 'Teams', 'Industries', 'Programs', 'Learn', 'Company'])
    await expect(footer.getByRole('navigation', { name: gone })).toHaveCount(0)
  for (const l of await footer.getByRole('link').all()) {
    const b = (await l.boundingBox())!
    expect(b.height, await l.innerText()).toBeGreaterThanOrEqual(24)
  }
})

test('footer: the small Hanzo group links hanzo.app and hanzo.market beside hanzo.ai, each in a new tab', async ({ page }) => {
  await page.goto('/')
  const hanzo = page.getByRole('contentinfo').getByRole('navigation', { name: 'Hanzo', exact: true })
  await expect(hanzo.getByRole('link')).toHaveText(['hanzo.ai \u2197', 'hanzo.app \u2197', 'hanzo.market \u2197', 'Hanzo Chat \u2197', 'API keys \u2197', 'Plans \u2197'])
  for (const [name, href] of [['hanzo.app', 'https://hanzo.app'], ['hanzo.market', 'https://hanzo.market']] as const) {
    const a = hanzo.getByRole('link', { name })
    await expect(a).toHaveAttribute('href', href)
    await expect(a).toHaveAttribute('target', '_blank')
    await expect(a).toHaveAttribute('rel', 'noopener noreferrer')
  }
})

test('choosing an item in a panel leaves focus on its group button, never on the page body', async ({ page }) => {
  const nav = await desktop(page)
  const dev = nav.getByRole('button', { name: 'Developers' })
  await dev.click()
  await page.locator('#panel-Developers').getByRole('link', { name: /^Build/ }).click()
  await expect(page).toHaveURL(/\/build$/)
  await expect(dev).toBeFocused()
  await expect(dev).toHaveAttribute('aria-expanded', 'false')
})
