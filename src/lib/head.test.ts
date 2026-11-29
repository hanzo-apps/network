import { describe, expect, it } from 'vitest'
import { canonical, fileOf, headOf, headTags, NOT_FOUND, normalize, sitemap, tagsHtml } from './head'
import { LEGACY, PAGES } from './routes'

describe('paths', () => {
  it('normalizes a trailing slash and nothing else', () => {
    expect(normalize('/')).toBe('/')
    expect(normalize('/build/')).toBe('/build')
    expect(normalize('/providers/join//')).toBe('/providers/join')
  })

  it('canonical has no trailing slash except the home page', () => {
    expect(canonical('/')).toBe('https://hanzo.network/')
    expect(canonical('/build/')).toBe('https://hanzo.network/build')
  })

  it('maps a path to the file the static host tries first', () => {
    expect(fileOf('/')).toBe('index.html')
    expect(fileOf('/build')).toBe('build.html')
    expect(fileOf('/providers/join')).toBe('providers/join.html')
  })
})

describe('head', () => {
  it('uses the routes table for a page that exists', () => {
    const build = PAGES.find((p) => p.path === '/build')!
    expect(headOf('/build', ['/', '/build'])).toEqual({ title: build.title, description: build.description, canonical: 'https://hanzo.network/build' })
    expect(headOf('/build/', ['/', '/build']).canonical).toBe('https://hanzo.network/build')
  })

  it('treats a listed page with no component, and an unknown path, as the 404', () => {
    expect(headOf('/deploy', ['/', '/build'])).toBe(NOT_FOUND)
    expect(headOf('/nope', ['/', '/build'])).toBe(NOT_FOUND)
  })

  it('writes title, description, canonical, og and twitter for a page, absolute', () => {
    const html = tagsHtml(headTags(headOf('/', ['/'])))
    for (const needle of ['<title>', 'name="description"', 'rel="canonical" href="https://hanzo.network/"', 'property="og:url" content="https://hanzo.network/"', 'property="og:image" content="https://hanzo.network/og-image.png"', 'name="twitter:card"', 'name="twitter:title"', 'name="twitter:description"', 'name="twitter:image" content="https://hanzo.network/og-image.png"']) {
      expect(html).toContain(needle)
    }
    expect(html).not.toContain('noindex')
  })

  it('the 404 is noindex and has no canonical', () => {
    const html = tagsHtml(headTags(NOT_FOUND))
    expect(html).toContain('<meta name="robots" content="noindex" />')
    expect(html).not.toContain('canonical')
    expect(NOT_FOUND.title).toBe('Page not found · Hanzo Network')
  })

  it('escapes what it writes', () => {
    expect(tagsHtml(headTags({ title: 'a "b" <c> & d', description: 'x"y', canonical: 'https://hanzo.network/' }))).toContain('<title>a &quot;b&quot; &lt;c&gt; &amp; d</title>')
  })

  it('every page has a distinct title, description and a sentence-length description', () => {
    expect(new Set(PAGES.map((p) => p.title)).size).toBe(PAGES.length)
    expect(new Set(PAGES.map((p) => p.description)).size).toBe(PAGES.length)
    for (const p of PAGES) expect(p.description.length).toBeGreaterThan(40)
  })
})

describe('sitemap', () => {
  it('lists every path absolutely, once', () => {
    const xml = sitemap(['/', '/build'])
    expect(xml).toContain('<loc>https://hanzo.network/</loc>')
    expect(xml).toContain('<loc>https://hanzo.network/build</loc>')
    expect(xml.match(/<url>/g)).toHaveLength(2)
  })
})

describe('legacy paths', () => {
  it('none is also a page', () => {
    for (const l of LEGACY) expect(PAGES.map((p) => p.path)).not.toContain(l.path)
  })

  it('/early is a redirect home, the invite gate is gone', () => {
    expect(LEGACY.find((l) => l.path === '/early')?.kind).toBe('home')
  })

  it('has the explicit hanzo.ai hand-offs and the chain paths', () => {
    const to = (p: string) => (LEGACY.find((l) => l.path === p) as { to?: string } | undefined)?.to
    for (const p of ['/team', '/zen', '/contact', '/dashboard']) expect(to(p)).toBe(`https://hanzo.ai${p}`)
    expect(to('/status')).toBe('https://status.hanzo.network')
    expect(to('/explorer')).toBe('https://explore.hanzo.network')
  })
})
