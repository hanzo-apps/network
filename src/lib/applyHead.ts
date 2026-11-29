import { headTags, keyOf, OWNED, selectorOf, type Head, type Tag } from './head'

/** Client move (never on the server): make the document's head say `h` (the title, the description, the canonical and share tags, robots). */
export const applyHead = (h: Head): void => {
  const next = headTags(h)
  const want = new Set(next.map(keyOf))
  const find = (t: Tag) => document.head.querySelector(selectorOf(t))
  for (const t of OWNED) if (!want.has(keyOf(t))) find(t)?.remove()
  for (const t of next) {
    if (t.tag === 'title') {
      document.title = t.text
      continue
    }
    let el = find(t)
    if (!el) {
      el = document.createElement(t.tag)
      document.head.appendChild(el)
    }
    for (const [k, v] of Object.entries(t.attrs)) el.setAttribute(k, v)
  }
}
