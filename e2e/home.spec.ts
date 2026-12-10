import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { MODELS_URL, RPC_TESTNET_URL, RPC_URL, axeViolations, serveChain, serveModels } from './helpers'

// No test here may depend on the live chain or the live catalog: every one starts with a mocked answer.
// Mainnet answers 0x101039 (1,052,729); testnet 0xff6c3 (1,046,211), so a swapped cell shows.
const TESTNET_BODY = { jsonrpc: '2.0', id: 1, result: '0xff6c3' }
const MAINNET_BODY = { jsonrpc: '2.0', id: 1, result: '0x101039' }
const serveTestnet = (page: Page) => page.route(RPC_TESTNET_URL, (route) => route.fulfill({ json: TESTNET_BODY }))

test.beforeEach(async ({ page }) => {
  await serveChain(page)
  await serveTestnet(page)
  await serveModels(page)
})

type Raw = { id: string; name?: string | null; owned_by?: string | null; context_window?: number; free?: boolean; pricing?: { input_per_million?: number; output_per_million?: number; variable?: boolean } }

/** What the Models cell must say, worked out from the raw catalog here and not by the site's own code:
 *  distinct models billed per token (ids that share name, lab, prices and context are one model), and how many of those have a Zen id. */
function counts(data: Raw[]) {
  const perToken = data.filter(
    (r) => !r.id.endsWith(':batch') && r.pricing?.variable !== true && typeof r.pricing?.input_per_million === 'number' && typeof r.pricing?.output_per_million === 'number',
  )
  const rows = new Map<string, string[]>()
  for (const r of perToken) {
    const key = JSON.stringify([r.name ?? r.id, r.owned_by, r.pricing!.input_per_million, r.pricing!.output_per_million, r.context_window, r.free === true])
    rows.set(key, [...(rows.get(key) ?? []), r.id])
  }
  const zen = [...rows.values()].filter((ids) => ids.some((id) => /zen/i.test(id))).length
  return { models: rows.size, zen }
}
const fixture = (JSON.parse(readFileSync('e2e/fixtures/models.json', 'utf8')) as { data: Raw[] }).data

const telemetry = (page: Page) => page.getByRole('group', { name: 'Network telemetry' })
/** The cell (label and value) of a label, by the label's text. */
const cell = (page: Page, label: string) => telemetry(page).locator('dt', { hasText: label }).locator('xpath=..')
const AS_OF = /as of \d{4}-\d\d-\d\d \d\d:\d\d:\d\d UTC/
const LABELS = ['Mainnet 36963', 'Testnet 36962', 'Models served', 'Status']

/** Scroll the whole page in steps so every reveal fires, then let the animations end. */
async function scrollThrough(page: Page) {
  const h = await page.evaluate(() => document.scrollingElement!.scrollHeight)
  for (let y = 0; y <= h; y += 400) {
    await page.evaluate((top) => window.scrollTo(0, top), y)
    await page.waitForTimeout(60)
  }
  await page.waitForTimeout(1200)
}

/** Hold every telemetry answer until `answer()` is called. */
async function holdAnswers(page: Page) {
  await page.unroute(RPC_URL)
  await page.unroute(RPC_TESTNET_URL)
  await page.unroute(MODELS_URL)
  let answer!: () => void
  const held = new Promise<void>((r) => (answer = r))
  await page.route(RPC_URL, async (route) => { await held; await route.fulfill({ json: MAINNET_BODY }) })
  await page.route(RPC_TESTNET_URL, async (route) => { await held; await route.fulfill({ json: TESTNET_BODY }) })
  await page.route(MODELS_URL, async (route) => { await held; await route.fulfill({ path: 'e2e/fixtures/models.json', contentType: 'application/json' }) })
  return answer
}

for (const scheme of ['light', 'dark'] as const) {
  for (const width of [1440, 375]) {
    test.describe(`${scheme} mode, ${width}px`, () => {
      test.beforeEach(({ page }) => page.setViewportSize({ width, height: width === 375 ? 812 : 900 }))

      test('home is readable everywhere with reduced motion (axe, WCAG 2.2 AA)', async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' })
        await page.goto('/')
        await scrollThrough(page)
        expect(await axeViolations(page)).toEqual([])
      })

      test('home is readable after scrolling through it with motion on (axe)', async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme })
        await page.goto('/')
        await scrollThrough(page)
        await page.evaluate(() => window.scrollTo(0, 0))
        expect(await axeViolations(page)).toEqual([])
      })
    })
  }
}

test('the hero: the h1, the sentence, and the three paths', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Co-create and co-own superintelligence.')
  const hero = page.locator('main section').first()
  await expect(hero.getByText('Deploy AI workloads, provide compute, build on the network. Inference runs through one API today; Proof of AI is designed to verify the work.')).toBeVisible()
  const paths = hero.getByRole('link', { name: /^(Deploy|Provide|Build)$/ })
  await expect(paths).toHaveText(['Deploy', 'Provide', 'Build'])
  expect(await paths.evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual(['/deploy', '/providers', '/build'])
  for (const a of await paths.all()) expect((await a.boundingBox())!.height).toBeGreaterThanOrEqual(44)
})

// The longest word of the headline is wider than a phone at the page-heading size, and the hero clips what
// overflows it, so the page's own scroll width cannot see the cut. Measured on the glyphs instead.
for (const width of [320, 375, 390]) {
  test(`the headline is whole on a ${width}px phone: no word is cut`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/')
    const h1 = page.getByRole('heading', { level: 1 })
    await expect(h1).toHaveText('Co-create and co-own superintelligence.')
    const { left, right, client, scroll } = await h1.evaluate((el) => {
      const range = document.createRange()
      range.selectNodeContents(el)
      const box = range.getBoundingClientRect()
      return { left: box.left, right: box.right, client: el.clientWidth, scroll: el.scrollWidth }
    })
    expect(left).toBeGreaterThanOrEqual(0)
    expect(right).toBeLessThanOrEqual(width)
    expect(scroll).toBeLessThanOrEqual(client)
  })
}

// "co-own" is the headline's claim: a line may not end at its hyphen, nor at the one in "Co-create".
for (const width of [390, 768, 1024, 1440]) {
  test(`at ${width}px no line of the headline breaks inside a hyphenated word`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const h1 = page.getByRole('heading', { level: 1 })
    await expect(h1).toHaveText('Co-create and co-own superintelligence.')
    const lines = await h1.evaluate((el) => {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
      const out: Record<string, number> = {}
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent ?? ''
        for (const m of text.matchAll(/\S+-\S+/g)) {
          const range = document.createRange()
          range.setStart(node, m.index)
          range.setEnd(node, m.index + m[0].length)
          out[m[0]] = new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size
        }
      }
      return out
    })
    expect(lines).toEqual({ 'Co-create': 1, 'co-own': 1 })
  })
}

test('no invite gate anywhere on home', async ({ page }) => {
  await page.goto('/')
  const main = page.locator('main')
  await expect(main.getByText(/invite/i)).toHaveCount(0)
  await expect(main.locator('a[href="/early"]')).toHaveCount(0)
})

test('home claims only what is live', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText(/proved and paid|Every job is provable/)).toHaveCount(0)
  await expect(page.getByText(/operational/i)).toHaveCount(0)
  await expect(page.getByText(/\b(beta|soon|coming)\b/i)).toHaveCount(0)
})

test('the telemetry strip has four cells with the right labels, and no supply cell', async ({ page }) => {
  await page.goto('/')
  await expect(telemetry(page).locator('dt')).toHaveText(LABELS)
  await expect(telemetry(page).getByText(/Supply cap|2T/)).toHaveCount(0)
})

test('telemetry, live: both block heights, the model counts, each with its read time, and the status link', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-11-29T14:05:09Z'))
  await page.goto('/')
  const read = 'as of 2026-11-29 14:05:09 UTC'
  await expect(cell(page, 'Mainnet 36963')).toContainText('block 1,052,729')
  await expect(cell(page, 'Mainnet 36963')).toContainText(read)
  await expect(cell(page, 'Testnet 36962')).toContainText('block 1,046,211')
  await expect(cell(page, 'Testnet 36962')).toContainText(read)
  const { models, zen } = counts(fixture)
  await expect(cell(page, 'Models served')).toContainText(new RegExp(`${models}\\s*·\\s*${zen} Zen`))
  await expect(cell(page, 'Models served')).toContainText(read)
  const status = cell(page, 'Status')
  await expect(status.getByRole('link', { name: 'status.hanzo.network' })).toHaveAttribute('href', 'https://status.hanzo.network')
  await expect(status).not.toContainText('as of')
})

test('the Models cell merges aliases and drops per-second and batch ids', async ({ page }) => {
  const m = (id: string, name: string, extra: object = {}) => ({ id, name, owned_by: 'hanzo', context_window: 1000, free: false, pricing: { input_per_million: 1, output_per_million: 2 }, ...extra })
  const data = [
    m('enso', 'Enso'),
    m('hanzo/enso', 'Enso'), // alias of the line above
    m('zen6-max', 'Zen6 Max'),
    m('zenlm/zen6-max', 'Zen6 Max'), // alias: still one Zen model
    m('anthropic/opus', 'Opus', { owned_by: 'anthropic' }),
    m('enso:batch', 'Enso'),
    m('fal/video', 'Video', { pricing: { input_per_million: 0, output_per_million: 0, variable: true } }),
  ]
  await page.unroute(MODELS_URL)
  await page.route(MODELS_URL, (route) => route.fulfill({ json: { data } }))
  await page.goto('/')
  await expect(cell(page, 'Models served')).toContainText(/3\s*·\s*1 Zen/)
})

test('telemetry, loading: empty cells, no 0, no "unavailable", no time, and nothing jumps when the answers come', async ({ page }) => {
  const answer = await holdAnswers(page)
  await page.goto('/')
  const strip = telemetry(page)
  await expect(strip.locator('dt')).toHaveCount(4)
  for (const label of LABELS.slice(0, 3)) {
    await expect(cell(page, label).locator('dd')).not.toContainText(/\d|unavailable|as of/)
  }
  // Measured from the headline.
  const h1 = page.getByRole('heading', { level: 1 })
  const place = async () => ({ box: (await strip.boundingBox())!, below: (await strip.boundingBox())!.y - (await h1.boundingBox())!.y })
  const before = await place()
  expect(before.box.height).toBeGreaterThan(40)
  answer()
  await expect(cell(page, 'Mainnet 36963')).toContainText('block 1,052,729')
  await expect(cell(page, 'Testnet 36962')).toContainText('block 1,046,211')
  await expect(cell(page, 'Models served')).toContainText('Zen')
  await expect(cell(page, 'Models served')).toContainText(AS_OF)
  const after = await place()
  expect(after.box.height).toBe(before.box.height)
  expect(after.below).toBe(before.below)
})

const heights = (page: Page) => telemetry(page).locator('dt').locator('xpath=..').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)))

for (const width of [375, 768, 1440]) {
  test(`telemetry at ${width}: the four cells are one height, and the same while loading, live and down`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    const answer = await holdAnswers(page)
    await page.goto('/')
    await page.waitForTimeout(500)
    const loading = await heights(page)
    // A cell in the second row has a 1px rule above it.
    expect(Math.max(...loading) - Math.min(...loading)).toBeLessThanOrEqual(1)
    answer()
    await expect(cell(page, 'Models served')).toContainText(AS_OF)
    await expect(cell(page, 'Mainnet 36963')).toContainText(AS_OF)
    expect(await heights(page)).toEqual(loading)

    await page.unroute(RPC_URL)
    await page.unroute(RPC_TESTNET_URL)
    await page.unroute(MODELS_URL)
    await page.route(RPC_URL, (route) => route.fulfill({ status: 503, body: 'down' }))
    await page.route(RPC_TESTNET_URL, (route) => route.fulfill({ status: 503, body: 'down' }))
    await page.route(MODELS_URL, (route) => route.fulfill({ status: 500, body: 'down' }))
    await page.reload()
    await expect(cell(page, 'Models served')).toContainText('unavailable')
    expect(await heights(page)).toEqual(loading)
  })
}

test('the as-of times stay inside their cells at 375', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await expect(cell(page, 'Models served')).toContainText(AS_OF)
  await expect(cell(page, 'Mainnet 36963')).toContainText(AS_OF)
  const over = await page.evaluate(() => [...document.querySelectorAll('[aria-label="Network telemetry"] dd *')].filter((el) => el.scrollWidth > el.clientWidth + 1).length)
  expect(over).toBe(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
})

test('telemetry, each source is independent: mainnet down leaves testnet and models live', async ({ page }) => {
  await page.unroute(RPC_URL)
  await page.route(RPC_URL, (route) => route.fulfill({ status: 503, body: 'down' }))
  await page.goto('/')
  await expect(cell(page, 'Mainnet 36963')).toContainText('unavailable')
  await expect(cell(page, 'Mainnet 36963')).not.toContainText('as of')
  await expect(cell(page, 'Testnet 36962')).toContainText('block 1,046,211')
  await expect(cell(page, 'Models served')).toContainText('Zen')
})

test('telemetry, testnet down: only the testnet cell says unavailable', async ({ page }) => {
  await page.unroute(RPC_TESTNET_URL)
  await page.route(RPC_TESTNET_URL, (route) => route.fulfill({ status: 500, body: 'down' }))
  await page.goto('/')
  await expect(cell(page, 'Testnet 36962')).toContainText('unavailable')
  await expect(cell(page, 'Mainnet 36963')).toContainText('block 1,052,729')
  await expect(cell(page, 'Models served')).toContainText('Zen')
})

test('telemetry, catalog down: only the Models cell says unavailable', async ({ page }) => {
  await page.unroute(MODELS_URL)
  await page.route(MODELS_URL, (route) => route.fulfill({ status: 500, body: 'down' }))
  await page.goto('/')
  await expect(cell(page, 'Models served')).toContainText('unavailable')
  await expect(cell(page, 'Models served')).not.toContainText('as of')
  await expect(cell(page, 'Mainnet 36963')).toContainText('block 1,052,729')
  await expect(cell(page, 'Testnet 36962')).toContainText('block 1,046,211')
})

test('telemetry, mainnet never answers: after 5 s that cell says unavailable', async ({ page }) => {
  await page.unroute(RPC_URL)
  await page.route(RPC_URL, () => {}) // never answers
  await page.goto('/')
  await expect(cell(page, 'Mainnet 36963')).not.toContainText('unavailable')
  await expect(cell(page, 'Mainnet 36963')).toContainText('unavailable', { timeout: 8000 })
  await expect(cell(page, 'Models served')).toContainText('Zen') // the other cells are independent
})

test('the catalog is fetched once for the whole page', async ({ page }) => {
  let asked = 0
  await page.unroute(MODELS_URL)
  await page.route(MODELS_URL, (route) => { asked++; return route.fulfill({ path: 'e2e/fixtures/models.json', contentType: 'application/json' }) })
  await page.goto('/')
  await expect(cell(page, 'Models served')).toContainText('Zen')
  await page.waitForLoadState('networkidle')
  expect(asked).toBe(1)
})

test('the telemetry strip is one row at 1440 and a 2x2 grid at 375', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const tops = async () => (await telemetry(page).locator('dt').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top))))
  expect(new Set(await tops()).size).toBe(1)
  await page.setViewportSize({ width: 375, height: 812 })
  await page.waitForTimeout(200)
  expect(new Set(await tops()).size).toBe(2)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
})

test('home is calm under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.waitForLoadState('load')
  await page.waitForTimeout(1500) // let anything that would start, start
  const running = await page.evaluate(
    () => document.getAnimations().filter((a) => a.playState === 'running').length,
  )
  expect(running).toBe(0)
  await expect(page.locator('video')).toHaveCount(0)
})

test('no pause button, and the hero picture stays still under the mouse (James, 26 Nov)', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: /pause|play/i })).toHaveCount(0)
  const art = page.locator('.hero-art')
  const before = await art.evaluate((el) => getComputedStyle(el).transform)
  await page.mouse.move(10, 10)
  await page.mouse.move(1200, 700, { steps: 8 })
  await page.waitForTimeout(800)
  expect(await art.evaluate((el) => getComputedStyle(el).transform)).toBe(before)
  expect(before).toBe('none')
})

// The globe's horizon is 60% down its 16:9 picture; the hero's last text element (the telemetry strip) must sit on clear sky above it (James, 26 Nov).
for (const [w, h] of [[1280, 720], [1366, 768], [1440, 900], [1920, 1080], [375, 812]]) {
  test(`hero text clears the globe's rim at ${w}x${h}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h })
    await page.goto('/')
    const gap = await page.evaluate(() => {
      const art = document.querySelector('.hero-art')!.getBoundingClientRect()
      const last = document.querySelector('[role="group"][aria-label="Network telemetry"]')!.getBoundingClientRect()
      return art.top + 0.6 * art.height - last.bottom
    })
    expect(gap).toBeGreaterThanOrEqual(16)
  })
}

for (const width of [375, 768, 1440, 2560]) {
  test(`no sideways scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await scrollThrough(page)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  })
}

// Claims audit, 26 Nov: hanzoai/node is under the "Hanzo Ecosystem License ... All rights reserved" (not open source);
// Zoo is building on the network, not proven to run on it today.
test('home makes no claim the sources do not back', async ({ page }) => {
  await page.goto('/')
  const main = page.locator('main')
  await expect(main.getByText(/open[- ]source/i)).toHaveCount(0)
  await expect(main.getByText(/run on the network/i)).toHaveCount(0)
  await expect(main.getByText(/any chain/i)).toHaveCount(0)
  await expect(main.getByText(/paid only for work/i)).toHaveCount(0)
  await expect(main.getByText(/any model through one API/i)).toHaveCount(0)
  await expect(main.getByText(/bittensor|fabric|subnet/i)).toHaveCount(0)
})

test('the headline enters without blur or fade', async ({ page }) => {
  await page.clock.install() // time stands still, so we see the very first frame
  await page.goto('/')
  const h1 = page.getByRole('heading', { level: 1 })
  await expect(h1).toBeVisible()
  const seen = await h1.evaluate((el) => {
    const bad: string[] = []
    for (let e: Element | null = el; e; e = e.parentElement) {
      if (getComputedStyle(e).filter !== 'none') bad.push('filter ' + e.tagName)
      if (Number(getComputedStyle(e).opacity) < 1) bad.push('opacity ' + e.tagName)
    }
    return bad
  })
  expect(seen).toEqual([])
})

// Page buttons only: the floating chat launcher is a filled H mark by design, like hanzo.ai's (James liked it).
test('one filled button in the first viewport of the page body at 1440 light', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const filled = await page.evaluate(() => {
    const probe = document.createElement('i')
    probe.className = 'bg-primary'
    document.body.append(probe)
    const primary = getComputedStyle(probe).backgroundColor
    probe.remove()
    return [...document.querySelectorAll('main a, main button')].filter((el) => {
      const r = el.getBoundingClientRect()
      return r.width > 0 && r.top < innerHeight && r.bottom > 0 && getComputedStyle(el).backgroundColor === primary
    }).length
  })
  expect(filled).toBe(1)
})
