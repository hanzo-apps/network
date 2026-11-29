import { expect, test, type Page } from '@playwright/test'
import { axeViolations, RPC_TESTNET_URL, RPC_URL } from './helpers'

const MAIN = 0x101039
const TEST = 0xff6c3
const fmt = (n: number) => n.toLocaleString('en-US')

const serve = async (page: Page, main: number | 'down' | 'abort' = MAIN, test: number | 'down' | 'abort' = TEST) => {
  for (const [url, h] of [[RPC_URL, main], [RPC_TESTNET_URL, test]] as const) {
    await page.route(url, (route) =>
      h === 'down'
        ? route.fulfill({ status: 500, body: 'down' })
        : h === 'abort'
          ? route.abort()
          : route.fulfill({ json: { jsonrpc: '2.0', id: 1, result: '0x' + h.toString(16) } }),
    )
  }
}

const card = (page: Page, name: string) => page.locator('#chains h3', { hasText: name }).locator('xpath=ancestor::div[contains(@class,"glass")][1]')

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

test('the h1 and the live heights with the time they were read', async ({ page }) => {
  await serve(page)
  await page.goto('/network')
  await expect(page.getByRole('heading', { level: 1, name: 'Network architecture.' })).toBeVisible()
  await expect(card(page, 'Mainnet')).toContainText(fmt(MAIN))
  await expect(card(page, 'Mainnet')).toContainText(/as of \d{4}-\d\d-\d\d \d\d:\d\d:\d\d UTC/)
  await expect(card(page, 'Mainnet')).toContainText('36963')
  await expect(card(page, 'Mainnet')).toContainText('AI')
  await expect(card(page, 'Testnet')).toContainText(fmt(TEST))
  await expect(card(page, 'Testnet')).toContainText('36962')
  await expect(card(page, 'Devnet')).toContainText('36964')
  await expect(card(page, 'Devnet')).toContainText('no public RPC: run it locally')
})

test('a chain that answers 500 or not at all reads unavailable, never 0', async ({ page }) => {
  await serve(page, 'down', 'abort')
  await page.goto('/network')
  await expect(card(page, 'Mainnet')).toContainText('unavailable')
  await expect(card(page, 'Testnet')).toContainText('unavailable')
  await expect(page.locator('#chains')).not.toContainText(/as of/)
  await expect(page.locator('#chains')).not.toContainText(/\b0\b/)
})

test('one chain down does not take the other with it', async ({ page }) => {
  await serve(page, 'down', TEST)
  await page.goto('/network')
  await expect(card(page, 'Mainnet')).toContainText('unavailable')
  await expect(card(page, 'Testnet')).toContainText(fmt(TEST))
})

test('settlement is Designed and the sections are in order', async ({ page }) => {
  await serve(page)
  await page.goto('/network')
  const s = page.locator('#settlement')
  await expect(s.getByText('Designed', { exact: true })).toBeVisible()
  await expect(s.getByRole('listitem')).toHaveCount(4)
  await expect(page.locator('#runs')).toContainText('hanzod')
  await expect(page.locator('#runs')).not.toContainText(/open source/i)
})

test('no status word beyond Live, In progress and Designed', async ({ page }) => {
  await serve(page)
  await page.goto('/network')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(await page.locator('main, body').first().innerText()).not.toMatch(/\b(beta|soon|coming)\b/i)
})

for (const size of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
  test(`axe is clean and nothing overflows at ${size.width}`, async ({ page }) => {
    await page.setViewportSize(size)
    await serve(page)
    await page.goto('/network')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await scrollThrough(page)
    expect(await axeViolations(page)).toEqual([])
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  })
}
