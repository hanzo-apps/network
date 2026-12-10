import type { Status } from './status'
import { HANZO_APP, HANZO_MARKET, SITE } from './links'

/** One of the three places, and what it is: its clause of the one sentence that relates them. `href` is absent for this site. */
export type Surface = { name: string; href?: string; is: string }

/**
 * How hanzo.app, hanzo.market and this site relate, once: /marketplace draws the sentence with its links and a test
 * holds public/llms.txt to it. The network's clause points at the tags /proof-of-ai carries (the published verifier
 * In progress, settlement Designed); it claims nothing new.
 */
export const SURFACES: Surface[] = [
  { name: 'hanzo.app', href: HANZO_APP, is: 'the first-party app directory and launcher' },
  { name: 'hanzo.market', href: HANZO_MARKET, is: 'where people, bots and agents find, install, hire and sell' },
  { name: 'hanzo.network', is: 'the open network underneath: compute today, while verification and settlement keep the In progress and Designed tags this site gives them' },
]

/** The sentence as plain text, for public/llms.txt. */
export const RELATION = `${SURFACES.map((s) => `${s.name} is ${s.is}`).join('; ')}.`

export type Mode = { name: string; tag: Status; text: string }

/**
 * The four ways something on hanzo.market is paid for or opened, as the storefront's code (hanzoai/market) shows them.
 * This site exercised none of them with an account, so none is Live here; each sentence says how far it has got.
 */
export const MODES: Mode[] = [
  {
    name: 'Free install',
    tag: 'In progress',
    text: 'Implemented in the hanzo.market storefront: installing a free listing activates it for your organization. This site has not exercised it, so it is not marked Live.',
  },
  {
    name: 'Entitlement',
    tag: 'In progress',
    text: 'What an account may open is decided when it signs in on hanzo.app. Neither this site nor hanzo.market grants it.',
  },
  {
    name: 'Metered, per call',
    tag: 'In progress',
    text: 'Paying a seller per call over x402 is written in the storefront. It is not confirmed served: where the endpoint does not answer, hanzo.market says "Install is not live yet".',
  },
  {
    name: 'Escrow jobs',
    tag: 'In progress',
    text: 'Hiring through a job held in escrow, seller earnings, identity checks and payouts all show as pending on hanzo.market. Nothing is promised to settle.',
  },
]

/** The lines public/llms.txt carries; a test holds the file to them. */
export const llmsLines = (): string[] => [
  RELATION,
  ...SURFACES.map((s) => `- [${s.name}](${s.href ?? SITE}): ${s.is[0].toUpperCase()}${s.is.slice(1)}.`),
  ...MODES.map((m) => `- ${m.name}: ${m.tag}. ${m.text}`),
]
