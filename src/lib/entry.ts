import type { Status } from './status'
import { SITE } from './links'

/** One card on /governance or /research: a status, a name, what it says of itself, one sentence and one link. */
export type Item = { tag: Status; name: string; meta?: string; text: string; host: string; href: string }

/** An address on this site, not another. */
export const isInternal = (href: string) => href.startsWith('/')

/** The one line public/llms.txt carries for an item; tests hold the file to it. */
export const llmsLine = (i: Item) => `- [${i.name}](${isInternal(i.href) ? SITE + i.href : i.href}): ${i.tag}. ${i.meta ? `${i.meta}. ` : ''}${i.text}`
