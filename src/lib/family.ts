import { APPS, MARKET, SITE } from './links'

/**
 * The Hanzo family, once: the three sites a visitor moves between, in the words
 * hanzo.ai, hanzo.market and hanzo.network all print (hanzo-inc/site#64). This
 * site is Network; the header, the drawer and the footer draw this list.
 */
export type Member = { label: 'Apps' | 'Market' | 'Network'; blurb: string; href: string }

export const FAMILY: readonly Member[] = [
  { label: 'Apps', blurb: "Hanzo's own apps. Open one, and see what your plan includes.", href: APPS },
  { label: 'Market', blurb: 'Find, install, hire and sell work from people, bots and agents.', href: MARKET },
  { label: 'Network', blurb: 'The open network underneath: compute, verification and settlement.', href: SITE },
]

/** The member this site is. */
export const HERE: Member['label'] = 'Network'
