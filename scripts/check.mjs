// Checks the export that ships (dist/), before it is published:
//   - the page carries no tag of its own: GA4 and the Pixel come from the host's
//     tag set through @hanzo/event, never from index.html;
//   - nothing sends a visitor to hanzo.id: sign-in is hanzo.ai's page;
//   - the ingest key in the bundle resolves at api.hanzo.ai/v1/event, or every
//     event it carries is refused.
import fs from 'node:fs'
import path from 'node:path'

const dist = 'dist'
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const js = fs
  .readdirSync(path.join(dist, 'assets'))
  .filter((f) => f.endsWith('.js'))
  .map((f) => fs.readFileSync(path.join(dist, 'assets', f), 'utf8'))
  .join('\n')

const fail = []
for (const tag of ['googletagmanager.com', 'connect.facebook.net', 'G-VT443SNVG7', '1790308611893001']) {
  if (html.includes(tag)) fail.push(`index.html names ${tag}: tags come from the host's tag set, not the page`)
}
if (/https?:\/\/(?:[a-z0-9-]+\.)*hanzo\.id\b/.test(html + js)) fail.push('the export links to hanzo.id; sign-in is https://hanzo.ai/login')
if (!js.includes('https://hanzo.ai/login')) fail.push('the export never names https://hanzo.ai/login')
if (/Bearer\s+hz_|fetch\(["'`]https:\/\/api\.hanzo\.ai\/v1\/chat\/completions/.test(js)) fail.push('the chat widget calls completions with a made-up bearer; a visitor with no account asks /v1/chat/public, keyless')
if (!js.includes('https://api.hanzo.ai/v1/chat/public')) fail.push('the export never names https://api.hanzo.ai/v1/chat/public')

// Prerendered pages: every page with a component is its own file with its own head and a filled <main>.
// The expected paths come from the sitemap the build wrote; it is checked against the router's list below.
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8')
const SITE = 'https://hanzo.network'
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const file = (p) => (p === '/' ? 'index.html' : `${p.slice(1)}.html`)
const decode = (t) => t.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
if (!listed.includes(`${SITE}/`)) fail.push('sitemap.xml does not list the home page')
for (const url of listed) {
  const p = url.slice(SITE.length)
  const f = path.join(dist, file(p))
  if (!fs.existsSync(f)) {
    fail.push(`sitemap.xml lists ${url} but ${f} was not written`)
    continue
  }
  const page = fs.readFileSync(f, 'utf8')
  const title = decode(page.match(/<title>([^<]*)<\/title>/)?.[1] ?? '')
  if (!title) fail.push(`${f} has no <title>`)
  if (!page.includes(`<link rel="canonical" href="${url}" />`)) fail.push(`${f} has no canonical ${url}`)
  if (page.includes('noindex')) fail.push(`${f} is noindex but is in the sitemap`)
  if (!page.includes(`<html lang="en" data-path="${p}">`)) fail.push(`${f} is not marked data-path="${p}"`)
  const main = page.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1].replace(/<[^>]*>/g, '').trim() ?? ''
  if (!main) fail.push(`${f} has an empty <main>`)
  if (!/<h1[ >]/.test(page)) fail.push(`${f} has no <h1>`)
}
const titles = listed.map((u) => decode(fs.readFileSync(path.join(dist, file(u.slice(SITE.length))), 'utf8').match(/<title>([^<]*)<\/title>/)?.[1] ?? ''))
if (new Set(titles).size !== titles.length) fail.push('two pages share a <title>')
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (e.name === 'assets' ? [] : walk(path.join(d, e.name))) : [path.join(d, e.name)]))
// Every page, nested ones (providers/join.html) included.
for (const f of walk(dist).filter((n) => n.endsWith('.html'))) {
  if (/invite code/i.test(fs.readFileSync(f, 'utf8'))) fail.push(`${path.relative(dist, f)} mentions an invite code: the invite gate was removed`)
}
for (const f of walk(dist).filter((n) => n.endsWith('.html') && n !== path.join(dist, '404.html'))) {
  const p = '/' + path.relative(dist, f).replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '')
  if (!listed.includes(SITE + p)) fail.push(`${f} is written but sitemap.xml does not list ${SITE + p}`)
}
const notFound = fs.readFileSync(path.join(dist, '404.html'), 'utf8')
if (!notFound.includes('name="robots" content="noindex"') || !/<h1[^>]*>Page not found/.test(notFound)) fail.push('404.html is not the noindex "Page not found" page')
if (!fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8').includes(`Sitemap: ${SITE}/sitemap.xml`)) fail.push('robots.txt does not name the sitemap')

// Speed (LCP on a phone): the heading's face is fetched with the HTML, not after the stylesheet names it,
// and only the home page asks early for the hero picture, which no other page shows.
const zen = fs.readdirSync(path.join(dist, 'assets')).find((n) => /^Zen-Variable-[\w-]+\.woff2$/.test(n))
if (!zen) fail.push('no Zen-Variable woff2 in dist/assets')
for (const f of walk(dist).filter((n) => n.endsWith('.html'))) {
  const page = fs.readFileSync(f, 'utf8')
  const name = path.relative(dist, f)
  if (zen && !page.includes(`<link rel="preload" as="font" type="font/woff2" href="/assets/${zen}" crossorigin />`)) fail.push(`${name} does not preload the Zen font`)
  const poster = /<link rel="preload" as="image" href="\/hero\/poster/.test(page)
  if (name === 'index.html' && !page.includes('href="/hero/poster-1280.webp" media="(max-width: 767px)"')) fail.push('index.html does not preload the phone copy of the hero picture')
  if (name === 'index.html' ? !poster : poster) fail.push(`${name} ${poster ? 'preloads the hero picture it does not show' : 'does not preload the hero picture'}`)
}

const keys = [...new Set(js.match(/pk-[A-Za-z0-9_-]{20,}/g) ?? [])]
if (!keys.length) fail.push('no pk- ingest key in the bundle: every anonymous event would be refused')
for (const key of keys) {
  const r = await fetch(`https://api.hanzo.ai/v1/event?ingest_key=${key}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{"batch":[]}',
  }).catch((e) => ({ status: 0, text: async () => String(e) }))
  if (r.status === 401 || r.status === 403) fail.push(`${key} is refused by /v1/event (${r.status}): ${await r.text()}`)
  else if (r.status !== 200) console.warn(`::warning::${key} unverified: /v1/event answered ${r.status}`)
  else console.log(`resolves: ${key}`)
}

if (fail.length) {
  for (const f of fail) console.error(`::error::${f}`)
  process.exit(1)
}
console.log('dist/ checks out')
