// Prerenders every page into dist/ so a crawler (or a browser with scripts off) reads the page, not an empty root.
// Runs after `vite build` (pnpm build does both). Steps:
//   1. build src/entry-server.tsx for node into .prerender/ (react-dom/server in a StaticRouter);
//   2. for each page that has a component, render it into dist/index.html's shell, with that page's own head,
//      and write it where the static host looks first: `<path>.html` (index.html for /), nested for nested paths;
//   3. write dist/404.html (the NotFound page, for a host configured with errorPage404) and dist/sitemap.xml.
// <html> is marked data-path="<path>". public/prerender.js hides the document at once when that is not the address
// (the host answers an unknown or redirected path with index.html, the home page's markup), and main.tsx hydrates
// only when it matches, otherwise clears the root and renders fresh.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = 'dist'
const tmp = '.prerender'
const START = '<!--head-->'
const END = '<!--/head-->'

fs.rmSync(tmp, { recursive: true, force: true })
execFileSync('node_modules/.bin/vite', ['build', '--ssr', 'src/entry-server.tsx', '--outDir', tmp, '--logLevel', 'warn'], { stdio: 'inherit' })
const { paths, render, sitemapXml } = await import(pathToFileURL(path.resolve(tmp, 'entry-server.js')).href)

const shell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const head = shell.indexOf(START)
const headEnd = shell.indexOf(END)
if (head < 0 || headEnd < head) throw new Error('dist/index.html has no <!--head--> markers')
if (!shell.includes('<html lang="en">')) throw new Error('dist/index.html has no <html lang="en"> to mark')
if (!shell.includes('<div id="root"></div>')) throw new Error('dist/index.html has no empty root to fill')

const page = (url, mark) => {
  const { body, head: tags } = render(url)
  return shell
    .replace(shell.slice(head, headEnd + END.length), () => `${START}\n    ${tags}\n    ${END}`)
    .replace('<html lang="en">', () => `<html lang="en" data-path="${mark}">`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
}

const write = (file, html) => {
  fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true })
  fs.writeFileSync(path.join(dist, file), html)
}

for (const url of paths) write(render(url).file, page(url, url))
// A path no page owns renders the 404; "/404" never equals an address, so the client renders it fresh.
write('404.html', page('/404', '/404'))
write('sitemap.xml', sitemapXml())
fs.rmSync(tmp, { recursive: true, force: true })
console.log(`prerendered ${paths.length} pages, 404.html and sitemap.xml`)
