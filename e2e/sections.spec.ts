import { expect, test, type Locator, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { failModels, serveChain, serveModels } from './helpers'
import { CO_OWN, FOUNDATIONS } from '../src/lib/foundations'
import { DOCS, HIPS, POAI_PDF, TOKEN_SITE, WHITEPAPER } from '../src/lib/links'

// Everything here belongs to the home page sections below the hero: Foundations, Ways, Architecture, Around, Research, Closing.
// The network is mocked, so no test depends on the internet.
test.beforeEach(async ({ page }) => {
  await serveChain(page)
  await serveModels(page)
})

/** Scroll the whole page in steps so every reveal fires, then let the animations end (axe skips faded-in elements). */
async function scrollThrough(page: Page) {
  const h = await page.evaluate(() => document.scrollingElement!.scrollHeight)
  for (let y = 0; y <= h; y += 400) {
    await page.evaluate((top) => window.scrollTo(0, top), y)
    await page.waitForTimeout(60)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(1200)
}

/** Axe over the sections this spec owns (every section of the page after the hero). */
async function axe(page: Page) {
  await page.waitForLoadState('networkidle')
  const { violations } = await new AxeBuilder({ page })
    .include('main > section:not(:first-child)')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  return violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)
}

const section = (page: Page, id: string) => page.locator(`section#${id}`)
const item = (root: Locator, title: string) => root.locator('li').filter({ has: root.page().getByRole('heading', { level: 3, name: title, exact: true }) })
const tags = (root: Locator) => root.locator('span.h-6.rounded-full')

// ---------------------------------------------------------------- What the headline rests on
test.describe('What the headline rests on', () => {
  const ROWS = [
    { name: 'Compute', tag: 'Live', links: [['Deploy', '/deploy'], ['Providers', '/providers']] },
    { name: 'Models', tag: 'Live', links: [['Inference', '/inference'], ['Pricing', '/pricing']] },
    { name: 'Tools', tag: 'Live', links: [['Build', '/build'], ['Marketplace', '/marketplace']] },
    { name: 'Independent replication', tag: 'Designed', links: [['Proof of AI', '/proof-of-ai'], ['Roadmap', '/roadmap']] },
    { name: 'Voluntary sharing', tag: 'In progress', links: [['Providers', '/providers']] },
  ] as const

  test('five rows in order, each with its status word, its sentence and links to this site only', async ({ page }) => {
    await page.goto('/')
    const s = section(page, 'foundations')
    await expect(s.getByRole('heading', { level: 2 })).toHaveText('What that rests on.')
    await expect(s.getByRole('heading', { level: 3 })).toHaveText(ROWS.map((r) => r.name))
    for (const [i, r] of ROWS.entries()) {
      const row = item(s, r.name)
      await expect(tags(row)).toHaveText([r.tag])
      await expect(row).toContainText(FOUNDATIONS[i].text)
      const links = row.getByRole('link')
      await expect(links).toHaveText(r.links.map(([label]) => label))
      expect(await links.evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual(r.links.map(([, href]) => href))
    }
  })

  test('says what is not running: replication is Designed, sharing is opt-in and earns nothing', async ({ page }) => {
    await page.goto('/')
    const s = section(page, 'foundations')
    await expect(item(s, 'Independent replication')).toContainText('None of that runs on the network yet')
    await expect(item(s, 'Voluntary sharing')).toContainText('Nothing is shared automatically.')
    await expect(item(s, 'Compute')).toContainText('earns nothing yet')
  })

  test('"co-own" is explained once, and grants no equity, token or governance right', async ({ page }) => {
    await page.goto('/')
    const s = section(page, 'foundations')
    await expect(s.getByText(CO_OWN, { exact: true })).toHaveCount(1)
    await expect(s).toContainText('it confers no equity, no token entitlement and no governance right unless a page of this site marks that part Live.')
    await expect(s.getByText(/\b(stak\w*|bridge|airdrop|dividend|yield|invest\w*|rewards?)\b/i)).toHaveCount(0)
  })

  test('it was added, not swapped in: the hero paths, the four telemetry cells and the three ways are all still there, in that order', async ({ page }) => {
    await page.goto('/')
    const hero = page.locator('main > section').first()
    const paths = hero.getByRole('link', { name: /^(Deploy|Provide|Build)$/ })
    expect(await paths.evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual(['/deploy', '/providers', '/build'])
    await expect(hero.getByRole('group', { name: 'Network telemetry' }).locator('dt')).toHaveText(['Mainnet 36963', 'Testnet 36962', 'Models served', 'Status'])
    expect(await page.locator('main > section').evaluateAll((els) => els.map((e) => e.id))).toEqual(['', 'foundations', 'ways', 'architecture', 'ecosystem', 'research', 'start'])
    await expect(tags(section(page, 'ways'))).toHaveText(['Live', 'In progress', 'Designed', 'Live', 'In progress'])
  })

  test('every link is 44px tall, and on a phone each row is one column inside the screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    const s = section(page, 'foundations')
    await scrollThrough(page)
    for (const a of await s.getByRole('link').all()) expect((await a.boundingBox())!.height).toBeGreaterThanOrEqual(44)
    for (const li of await s.locator(':scope > div > ul > li').all()) {
      const b = (await li.boundingBox())!
      expect(b.x).toBeGreaterThanOrEqual(0)
      expect(b.x + b.width).toBeLessThanOrEqual(390)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  })
})

// ---------------------------------------------------------------- Three ways in
test.describe('Three ways in', () => {
  const WAYS = [
    { title: 'Deploy', link: 'Deploy on Hanzo', href: '/deploy', tags: ['Live'] },
    { title: 'Provide', link: 'Provide compute', href: '/providers', tags: ['In progress', 'Designed'] },
    { title: 'Build', link: 'Start building', href: '/build', tags: ['Live', 'In progress'] },
  ]

  test('heading and three cards, each with its tags and one link to its page', async ({ page }) => {
    await page.goto('/')
    const s = section(page, 'ways')
    await expect(s.getByRole('heading', { level: 2 })).toHaveText('Use it, feed it, build on it.')
    await expect(s.getByRole('heading', { level: 3 })).toHaveText(WAYS.map((w) => w.title))
    for (const w of WAYS) {
      const card = item(s, w.title)
      await expect(tags(card)).toHaveText(w.tags)
      await expect(card.getByRole('link')).toHaveCount(1)
      await expect(card.getByRole('link', { name: w.link, exact: true })).toHaveAttribute('href', w.href)
    }
  })

  test('says what is true: one API live, machines in the console, own-machine earns nothing yet, rewards Designed', async ({ page }) => {
    await page.goto('/')
    const s = section(page, 'ways')
    await expect(item(s, 'Deploy')).toContainText('OpenAI-compatible API')
    await expect(item(s, 'Deploy')).toContainText('console')
    await expect(item(s, 'Provide')).toContainText('earns nothing yet')
    const rewards = item(s, 'Provide').locator('li', { hasText: 'Proof of AI rewards' })
    await expect(tags(rewards)).toHaveText(['Designed'])
  })

  test('three columns on desktop with even heights, one column on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    const cards = section(page, 'ways').locator(':scope > div > ul > li')
    await expect(cards).toHaveCount(3)
    await scrollThrough(page)
    const boxes = await Promise.all((await cards.all()).map((c) => c.boundingBox()))
    expect(new Set(boxes.map((b) => Math.round(b!.y))).size).toBe(1)
    expect(new Set(boxes.map((b) => Math.round(b!.height))).size).toBe(1)
    await page.setViewportSize({ width: 375, height: 812 })
    await page.waitForTimeout(200)
    const phone = await Promise.all((await cards.all()).map((c) => c.boundingBox()))
    expect(new Set(phone.map((b) => Math.round(b!.x))).size).toBe(1)
  })
})

// ---------------------------------------------------------------- Architecture
test.describe('Architecture', () => {
  test('three parts, each with a status word, and links to /network and /proof-of-ai', async ({ page }) => {
    await page.goto('/')
    const s = section(page, 'architecture')
    await expect(s.getByRole('heading', { level: 3 })).toHaveText(['hanzod', 'The Hanzo chain', 'Proof of AI settlement'])
    await expect(tags(s)).toHaveText(['Live', 'Live', 'Designed'])
    await expect(s.getByRole('link', { name: 'The network', exact: true })).toHaveAttribute('href', '/network')
    await expect(s.getByRole('link', { name: 'Proof of AI', exact: true })).toHaveAttribute('href', '/proof-of-ai')
  })

  test('the chain is named from networks.ts and Proof of AI is not written as live', async ({ page }) => {
    await page.goto('/')
    const s = section(page, 'architecture')
    await expect(s).toContainText(/chain 36963/i)
    await expect(s).not.toContainText('sovereign')
    await expect(item(s, 'Proof of AI settlement')).toContainText('Rewards stay off until the launch gates pass')
    await expect(s.getByText(/subnet|fabric|open[- ]source/i)).toHaveCount(0)
  })
})

// ---------------------------------------------------------------- Ecosystem
test.describe('Ecosystem strip', () => {
  test('four live entries, each one full-card link, and a link to /ecosystem', async ({ page }) => {
    await page.goto('/')
    const s = section(page, 'ecosystem')
    await expect(s.getByRole('heading', { level: 3 })).toHaveText(['Hanzo AI', 'Zen models', 'Docs', 'Chain explorer'])
    await expect(tags(s)).toHaveText(['Live', 'Live', 'Live', 'Live'])
    await expect(s.getByRole('link', { name: 'Docs', exact: true })).toHaveAttribute('href', DOCS)
    await expect(s.getByRole('link', { name: 'All of the ecosystem' })).toHaveAttribute('href', '/ecosystem')
    // The whole card is the target: the lower middle of each card lands on its own link.
    for (const li of await s.locator(':scope > div > ul > li').all()) {
      await li.scrollIntoViewIfNeeded()
      const hit = await li.evaluate((el) => { const r = el.getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height - 12)?.closest('a') === el.querySelector('h3 a') })
      expect(hit).toBe(true)
    }
  })
})

// ---------------------------------------------------------------- Research
test.describe('Research', () => {
  test('three rows to the whitepaper, the Proof of AI paper and the HIPs, and a link to /research', async ({ page }) => {
    await page.goto('/')
    const s = section(page, 'research')
    const rows = s.getByRole('listitem').getByRole('link')
    await expect(rows).toHaveCount(3)
    expect(await rows.evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual([WHITEPAPER, POAI_PDF, HIPS])
    await expect(s.getByRole('link', { name: 'All research' })).toHaveAttribute('href', '/research')
    for (const a of await rows.all()) expect((await a.boundingBox())!.height).toBeGreaterThanOrEqual(44)
  })

  test('does not say Proof of AI is formally proved', async ({ page }) => {
    await page.goto('/')
    await expect(section(page, 'research').getByText(/formally proved|machine-checked/i)).toHaveCount(0)
  })
})

// ---------------------------------------------------------------- Closing and genesis
test.describe('Closing', () => {
  test('Deploy, Provide, Build and Docs', async ({ page }) => {
    await page.goto('/')
    const s = section(page, 'start')
    const links = s.getByRole('link', { name: /^(Deploy|Provide|Build|Docs)$/ })
    await expect(links).toHaveText(['Deploy', 'Provide', 'Build', 'Docs'])
    expect(await links.evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual(['/deploy', '/providers', '/build', DOCS])
  })

  test('genesis is one quiet text link on the whole page, never a button, with no sale words', async ({ page }) => {
    await page.goto('/')
    const genesis = page.locator('main').locator(`a[href="${TOKEN_SITE}"]`)
    await expect(genesis).toHaveCount(1)
    await expect(genesis).toHaveText('ico.hanzo.network')
    const looksLikeButton = await genesis.evaluate((el) => getComputedStyle(el).backgroundColor !== 'rgba(0, 0, 0, 0)' || getComputedStyle(el).borderTopWidth !== '0px')
    expect(looksLikeButton).toBe(false)
    const line = page.getByText(/Genesis participation for the AI coin is on/)
    await expect(line).toHaveCount(1)
    const main = page.locator('main')
    await expect(main.getByText(/lockup|lock-up|price|auction|countdown|sale|discount|allocation|purchase|buy|\$\d/i)).toHaveCount(0)
  })
})

// ---------------------------------------------------------------- all sections
test.describe('all sections', () => {
  test('use only the three status words', async ({ page }) => {
    await page.goto('/')
    const body = page.locator('main > section:not(:first-child)')
    const texts = await tags(body).allTextContents()
    expect(texts).toHaveLength(5 + 5 + 3 + 4)
    for (const t of texts) expect(['Live', 'In progress', 'Designed']).toContain(t)
    await expect(body.getByText(/\b(Proposed|Beta|Soon|Coming)\b/)).toHaveCount(0)
  })

  test('the sections come in order, and none of the old ones remain', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('main').getByRole('heading', { level: 2 })).toHaveText(['What that rests on.', 'Use it, feed it, build on it.', 'One daemon, one chain, one check.', 'Around the network.', 'Read the sources.', 'Start with the work you have.'])
    await expect(page.getByText(/Mining is gated|Compute once\. Earn twice|Six parts, one loop|Five things you can do/)).toHaveCount(0)
  })

  test('copy has no em dashes and no hype', async ({ page }) => {
    await page.goto('/')
    const text = await page.locator('main > section:not(:first-child)').allInnerTexts()
    for (const t of text) {
      expect(t).not.toMatch(/—/)
      expect(t).not.toMatch(/revolutionary|seamless|unlock|game-chang/i)
    }
  })

  for (const hash of ['foundations', 'ways', 'architecture', 'ecosystem', 'research', 'start']) {
    test(`#${hash} exists and lands below the sticky nav`, async ({ page }) => {
      await page.goto('/')
      await page.evaluate((h) => { location.hash = h }, hash)
      const target = page.locator('#' + hash)
      await expect(target).toHaveCount(1)
      const nav = (await page.locator('header').first().boundingBox())!
      await expect.poll(async () => (await target.boundingBox())!.y).toBeGreaterThanOrEqual(nav.y + nav.height - 1)
    })
  }

  test('the home page works with the catalog down', async ({ page }) => {
    await page.unroute('https://api.hanzo.ai/v1/models')
    await failModels(page)
    await page.goto('/')
    await expect(section(page, 'ways')).toBeVisible()
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })

  for (const width of [375, 768, 1440, 2560]) {
    test(`no sideways scroll at ${width}px, even after scrolling through`, async ({ page }) => {
      await page.setViewportSize({ width, height: 812 })
      await page.goto('/')
      await scrollThrough(page)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    })
  }
})

// ---------------------------------------------------------------- axe: dark and light, 1440 and 375, scrolled and reduced motion
for (const scheme of ['dark', 'light'] as const) {
  for (const width of [1440, 375]) {
    test.describe(`${scheme} at ${width}`, () => {
      test.beforeEach(async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await page.emulateMedia({ colorScheme: scheme })
      })

      test('sections are readable after scrolling through them (axe, WCAG 2.2 AA)', async ({ page }) => {
        await page.goto('/')
        await scrollThrough(page)
        expect(await axe(page)).toEqual([])
      })

      test('sections are readable with reduced motion (axe, WCAG 2.2 AA)', async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' })
        await page.goto('/')
        expect(await axe(page)).toEqual([])
      })
    })
  }
}
