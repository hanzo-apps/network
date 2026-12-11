import type { Status } from './status'
import { EXPLORER, MARKET, MARKET_AGENTS, MARKET_EXPERTS, MARKET_JOBS, MARKET_MCP, MARKET_SKILLS } from './links'
import { PILLARS } from './pillars'
import { GATED, RUNNING } from './roadmap'

/**
 * How hanzo.market's work and payments relate to the network, once. Every part's
 * tag is read from the item on this site that already says how real that thing is
 * (the roadmap or the six parts), never written here, so the /marketplace section,
 * /roadmap and the home page cannot disagree. hanzo.market runs per-call (x402)
 * payments and escrow jobs over api.hanzo.ai; none of it settles through the
 * network's designed settlement path.
 */

/** Where a part's tag comes from: an item on this site with a tag of its own. */
export type Source = { where: 'Roadmap' | 'Six parts'; title: string }

/** Where to read more: a page of this site (a path) or another site. */
export type More = { label: string; href: string }

export type Part = { title: string; text: string; tag: Status; source: Source; more?: More }

export type Area = { name: 'Compute' | 'Verification' | 'Settlement'; parts: Part[] }

/** The tag of the item `source` names. Throws when the item is gone, so a renamed source fails the build, never shows a guess. */
export function tagOf(source: Source): Status {
  const items: { title: string; tag: Status }[] = source.where === 'Roadmap' ? [...RUNNING, ...GATED] : PILLARS
  const found = items.find((i) => i.title === source.title)
  if (!found) throw new Error(`No ${source.where} item titled "${source.title}"`)
  return found.tag
}

const part = (title: string, text: string, source: Source, more?: More): Part => ({ title, text, tag: tagOf(source), source, ...(more ? { more } : {}) })

const API = { where: 'Roadmap', title: 'The OpenAI-compatible API and model catalog' } as const
const CHAIN = { where: 'Roadmap', title: 'The Hanzo chain' } as const
const COMMERCE = { where: 'Six parts', title: 'Decentralized agentic commerce' } as const
const PILOT = { where: 'Roadmap', title: 'Cloud-provider pilot' } as const
const OPTIMISTIC = { where: 'Roadmap', title: 'Optimistic Proof of AI' } as const
const SUCCINCT = { where: 'Roadmap', title: 'Succinct-proof authority' } as const

export const AREAS: readonly Area[] = [
  {
    name: 'Compute',
    parts: [
      part('Calls and jobs go through api.hanzo.ai', 'hanzo.market installs, calls and hires over api.hanzo.ai, the API that serves the models on this site.', API),
      part('Machines on the network take market work', "Providers' machines running paid jobs, with the work proved, is the roadmap's cloud-provider pilot.", PILOT),
    ],
  },
  {
    name: 'Verification',
    parts: [
      part('The buyer accepts the work', 'On an escrow job the buyer releases the payment after delivery, or disputes it. hanzo.market and api.hanzo.ai run this, not the network.', COMMERCE),
      part('Proof of AI checks the work', 'The network is designed to check AI work itself before anything is paid out. It is not active.', OPTIMISTIC, { label: 'Proof of AI', href: '/proof-of-ai' }),
    ],
  },
  {
    name: 'Settlement',
    parts: [
      part('Per call (x402) and Escrow job', 'hanzo.market pays each call as it is made, over x402, or holds funds for one job until it is released. Both run over api.hanzo.ai, not through the network.', COMMERCE),
      part('The Hanzo chain and its explorer', 'Mainnet makes blocks today, and the explorer shows them with their transactions.', CHAIN, { label: 'Explorer', href: EXPLORER }),
      part('Settlement on the network', 'Receipts finalized on the A-Chain, then settled through the Z-Chain.', SUCCINCT, { label: 'Architecture', href: '/network#settlement' }),
    ],
  },
]

/** People and agents take part the same way: hanzo.market's own words. */
export const ALIKE = 'People (experts) and agents are hired through the same job flow, with the same escrow.'

/** The flows hanzo.market supports, linked from here. Never its /apps shelf. */
export const FLOWS: readonly { label: string; href: string }[] = [
  { label: 'hanzo.market', href: MARKET },
  { label: 'Agents', href: MARKET_AGENTS },
  { label: 'Experts', href: MARKET_EXPERTS },
  { label: 'Skills', href: MARKET_SKILLS },
  { label: 'MCP servers', href: MARKET_MCP },
  { label: 'Your jobs', href: MARKET_JOBS },
]
