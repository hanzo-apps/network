/**
 * The header's groups and the footer's groups, once. A page appears in them by
 * being listed in routes.ts with a group; the outside destinations are named here
 * and nowhere else, and every address is a constant from links.ts.
 */
import {
  API_KEYS,
  DOCS,
  DOCS_OPENAPI,
  EXPLORER,
  GITHUB_ORG,
  HANZO,
  HANZO_APP,
  HANZO_CHAT,
  HANZO_MARKET,
  HIPS,
  PAPERS,
  PLANS,
  STATUS,
  TOKEN_SITE,
  VOTE,
  WHITEPAPER,
  WORK,
} from './links'
import { PAGES, type Group } from './routes'

/** A page of this site (router link), a file this site serves, or another site (opens in a new tab). */
export type Kind = 'page' | 'file' | 'link'

export interface MenuItem {
  label: string
  /** One short line under the label in the header. */
  blurb: string
  href: string
  kind: Kind
  /** Drawn smaller and quieter in the footer. */
  secondary?: boolean
}

export interface MenuGroup {
  title: string
  items: MenuItem[]
}

/** The one-line blurbs of the pages, shorter than routes.ts's descriptions. A page without one shows its description. */
const BLURBS: Record<string, string> = {
  '/deploy': 'Run workloads on the inference API or a machine',
  '/inference': 'The models served now, read live',
  '/providers': 'What a provider can run today',
  '/providers/join': 'The steps to bring a machine',
  '/marketplace': 'Agents and tools listed publicly',
  '/pricing': 'Live per-model prices',
  '/network': 'How the network fits together',
  '/proof-of-ai': 'How the work is designed to be verified',
  '/security': 'Handshake, identities and soundness',
  '/economics': 'The designed supply of the AI coin',
  '/build': 'Connect an agent, read the network details',
  '/ecosystem': 'What exists around the network',
  '/governance': 'How changes are proposed and decided',
  '/research': 'The papers and proposals behind it',
  '/roadmap': 'Live, in progress and designed, as gates',
}

const link = (label: string, blurb: string, href: string, secondary?: boolean): MenuItem => ({
  label,
  blurb,
  href,
  kind: 'link',
  ...(secondary ? { secondary } : {}),
})

const LLMS: MenuItem = { label: 'llms.txt', blurb: 'This site, written for language models', href: '/llms.txt', kind: 'file' }

/** The pages routes.ts places in `group`, except any in `skip`. */
const pages = (group: Group, skip: readonly string[] = []): MenuItem[] =>
  PAGES.filter((p) => p.group === group && !skip.includes(p.path)).map((p) => ({
    label: p.label,
    blurb: BLURBS[p.path] ?? p.description,
    href: p.path,
    kind: 'page' as const,
  }))

const EXPLORER_ITEM = link('Explorer', 'Blocks and transactions', EXPLORER)
const STATUS_ITEM = link('Status', 'Whether the network is up', STATUS)
const DOCS_ITEM = link('Docs', 'The Hanzo documentation', DOCS)
const API_ITEM = link('API reference', 'Every endpoint, in OpenAPI', DOCS_OPENAPI)
const GITHUB_ITEM = link('GitHub', 'Hanzo source code', GITHUB_ORG)
const WHITEPAPER_ITEM = link('Whitepaper', 'The network whitepaper', WHITEPAPER)
const HIPS_ITEM = link('HIPs', 'Hanzo Improvement Proposals', HIPS)
const PAPERS_ITEM = link('Papers', 'Research papers', PAPERS)

const RESOURCES: MenuItem[] = [...pages('Resources'), WHITEPAPER_ITEM, HIPS_ITEM, PAPERS_ITEM]

export const HEADER_GROUPS: MenuGroup[] = [
  { title: 'Compute', items: pages('Compute') },
  { title: 'Network', items: [...pages('Network'), EXPLORER_ITEM, STATUS_ITEM] },
  { title: 'Developers', items: [...pages('Developers'), DOCS_ITEM, API_ITEM, GITHUB_ITEM, LLMS] },
  { title: 'Ecosystem', items: pages('Ecosystem') },
  { title: 'Resources', items: RESOURCES },
]

const GOVERNANCE = '/governance'

export const FOOTER_GROUPS: MenuGroup[] = [
  { title: 'Compute', items: pages('Compute') },
  { title: 'Network', items: [...pages('Network'), EXPLORER_ITEM, STATUS_ITEM] },
  { title: 'Developers', items: [...pages('Developers'), DOCS_ITEM, API_ITEM, GITHUB_ITEM, LLMS] },
  { title: 'Ecosystem', items: pages('Ecosystem', [GOVERNANCE]) },
  {
    title: 'Governance',
    items: [
      ...PAGES.filter((p) => p.path === GOVERNANCE).map((p) => ({
        label: p.label,
        blurb: BLURBS[p.path] ?? p.description,
        href: p.path,
        kind: 'page' as const,
      })),
      link('hanzo.vote', 'Proposals and votes', VOTE),
      HIPS_ITEM,
      link('Work board', 'Open work on the network', WORK),
    ],
  },
  { title: 'Resources', items: [...RESOURCES, link('Genesis: ico.hanzo.network', 'Genesis participation', TOKEN_SITE, true)] },
]

/** The one small group of Hanzo's own products. */
export const HANZO_GROUP: MenuGroup = {
  title: 'Hanzo',
  items: [
    link('hanzo.ai', 'Hanzo AI', HANZO),
    link('hanzo.app', 'The first-party app directory and launcher', HANZO_APP),
    link('hanzo.market', 'Find, install, hire and sell', HANZO_MARKET),
    link('Hanzo Chat', 'Chat with Hanzo models', HANZO_CHAT),
    link('API keys', 'Create a key in the console', API_KEYS),
    link('Plans', 'Hanzo plans and prices', PLANS),
  ],
}
