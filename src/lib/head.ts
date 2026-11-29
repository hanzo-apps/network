import { OG_IMAGE, SITE, SITEMAP_NS } from './links'
import { page } from './routes'

/**
 * The head of every page, built once from routes.ts: the title, the description,
 * the canonical address and the share tags. Shell applies it on a client move
 * and the prerender writes it into each page's HTML, so both say the same thing.
 * Pure: nothing here reads the document (applyHead.ts does, on the client).
 */

export interface Head {
  title: string
  description: string
  /** Absolute address of the page; none for a page that must not be indexed. */
  canonical?: string
  noindex?: boolean
}

export type Tag =
  | { tag: 'title'; text: string }
  | { tag: 'meta' | 'link'; attrs: Record<string, string> }

/** `/build/` and `/build` are one page. */
export const normalize = (path: string): string => (path.length > 1 ? path.replace(/\/+$/, '') || '/' : path)

/** The address a page is known by: no trailing slash, except the home page. */
export const canonical = (path: string): string => `${SITE}${normalize(path)}`

export const NOT_FOUND: Head = {
  title: 'Page not found · Hanzo Network',
  description: 'This page does not exist on Hanzo Network.',
  noindex: true,
}

/** The head of `path`, if it is one of `routed` (the pages that have a component); otherwise the 404's. */
export const headOf = (path: string, routed: readonly string[]): Head => {
  const p = normalize(path)
  const entry = routed.includes(p) ? page(p) : undefined
  return entry ? { title: entry.title, description: entry.description, canonical: canonical(p) } : NOT_FOUND
}

export const headTags = (h: Head): Tag[] => {
  const tags: Tag[] = [
    { tag: 'title', text: h.title },
    { tag: 'meta', attrs: { name: 'description', content: h.description } },
  ]
  if (h.noindex) return [...tags, { tag: 'meta', attrs: { name: 'robots', content: 'noindex' } }]
  const url = h.canonical!
  return [
    ...tags,
    { tag: 'link', attrs: { rel: 'canonical', href: url } },
    { tag: 'meta', attrs: { property: 'og:title', content: h.title } },
    { tag: 'meta', attrs: { property: 'og:description', content: h.description } },
    { tag: 'meta', attrs: { property: 'og:url', content: url } },
    { tag: 'meta', attrs: { property: 'og:image', content: OG_IMAGE } },
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', attrs: { name: 'twitter:title', content: h.title } },
    { tag: 'meta', attrs: { name: 'twitter:description', content: h.description } },
    { tag: 'meta', attrs: { name: 'twitter:image', content: OG_IMAGE } },
  ]
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** The tags as HTML, for the prerender. */
export const tagsHtml = (tags: readonly Tag[]): string =>
  tags
    .map((t) =>
      t.tag === 'title'
        ? `<title>${esc(t.text)}</title>`
        : `<${t.tag} ${Object.entries(t.attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')} />`,
    )
    .join('\n    ')

/** The key that names a tag, so a client move replaces the one tag rather than adding another. */
export const keyOf = (t: Tag): string => (t.tag === 'title' ? 'title' : t.tag === 'link' ? `link:${t.attrs.rel}` : `meta:${t.attrs.name ?? t.attrs.property}`)

export const selectorOf = (t: Tag): string =>
  t.tag === 'title' ? 'title' : t.tag === 'link' ? `link[rel="${t.attrs.rel}"]` : `meta[${t.attrs.name ? 'name' : 'property'}="${t.attrs.name ?? t.attrs.property}"]`

/** Every tag headTags can write, so a move to a page that writes fewer removes the rest. */
export const OWNED = [...headTags({ title: '', description: '', canonical: SITE, noindex: false }), ...headTags(NOT_FOUND)]

/** Where a prerendered page is written under dist/: `/` is index.html, `/build` is build.html, `/providers/join` is providers/join.html. */
export const fileOf = (path: string): string => {
  const p = normalize(path)
  return p === '/' ? 'index.html' : `${p.slice(1)}.html`
}

/** sitemap.xml for the given paths. */
export const sitemap = (paths: readonly string[]): string =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="${SITEMAP_NS}">\n${paths
    .map((p) => `  <url><loc>${esc(canonical(p))}</loc></url>\n`)
    .join('')}</urlset>\n`
