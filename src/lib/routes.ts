/**
 * Every page this site owns, once: its path, browser and share title, description,
 * and where it sits in the header and footer. Shell sets the title from it, the
 * prerender writes each page's <head> and the sitemap from it, and Nav and Footer
 * list it. A page is added here and in pages/index.ts, nowhere else. A page listed here
 * but not yet wired in App.tsx does not exist: no route, no sitemap entry, no link.
 * LEGACY below is every old path that is answered by something other than a page
 * or the 404.
 */

import { EXPLORER, HANZO, STATUS } from './links'

export type Group = 'Compute' | 'Network' | 'Developers' | 'Ecosystem' | 'Resources'

export interface Page {
  path: string
  /** The short name in menus. */
  label: string
  /** The browser tab and share title. */
  title: string
  /** The meta and share description: what the page holds, in one sentence. */
  description: string
  /** The header group; the home page has none. */
  group?: Group
}

const SUFFIX = ' · Hanzo Network'

export const PAGES: readonly Page[] = [
  {
    path: '/',
    label: 'Home',
    title: 'Hanzo Network: co-create and co-own superintelligence',
    description:
      'Deploy AI workloads, provide compute and build on Hanzo Network. Inference runs through one API today; Proof of AI is designed to verify open-model work on ordinary CPUs.',
  },
  {
    path: '/deploy',
    label: 'Deploy',
    title: `Deploy${SUFFIX}`,
    description: 'Run AI workloads on Hanzo: the inference API today, and machines launched from the Hanzo console with an account.',
    group: 'Compute',
  },
  {
    path: '/inference',
    label: 'Inference',
    title: `Inference${SUFFIX}`,
    description: 'The models Hanzo serves right now, read live from api.hanzo.ai, and how to make a first call.',
    group: 'Compute',
  },
  {
    path: '/providers',
    label: 'Providers',
    title: `Provide compute${SUFFIX}`,
    description: 'What a compute provider can run on Hanzo today, and what Proof of AI rewards are designed to add.',
    group: 'Compute',
  },
  {
    path: '/providers/join',
    label: 'Become a provider',
    title: `Become a provider${SUFFIX}`,
    description: 'The steps to bring a machine to Hanzo, using only commands that exist today.',
    group: 'Compute',
  },
  {
    path: '/marketplace',
    label: 'Marketplace',
    title: `Marketplace${SUFFIX}`,
    description: 'Agents and tools listed publicly on the Hanzo marketplace, read live from api.hanzo.ai.',
    group: 'Compute',
  },
  {
    path: '/pricing',
    label: 'Pricing',
    title: `Pricing${SUFFIX}`,
    description: 'Live per-model prices for the Hanzo inference API, read from api.hanzo.ai.',
    group: 'Compute',
  },
  {
    path: '/network',
    label: 'Architecture',
    title: `Network architecture${SUFFIX}`,
    description: 'How Hanzo Network fits together, with live block heights from each public chain.',
    group: 'Network',
  },
  {
    path: '/proof-of-ai',
    label: 'Proof of AI',
    title: `Proof of AI${SUFFIX}`,
    description: 'How Proof of AI is designed to verify real AI work on ordinary CPUs, and which parts are implemented today.',
    group: 'Network',
  },
  {
    path: '/security',
    label: 'Security',
    title: `Security${SUFFIX}`,
    description: 'The post-quantum handshake, validator identities and the soundness bounds of Proof of AI checks.',
    group: 'Network',
  },
  {
    path: '/economics',
    label: 'Economics',
    title: `Economics of the AI coin${SUFFIX}`,
    description: 'The designed supply of the AI coin: the cap, the halving eras and the fee burn, with an illustrative calculator.',
    group: 'Network',
  },
  {
    path: '/build',
    label: 'Build',
    title: `Build on Hanzo Network`,
    description: 'Connect an agent, read the network details and the validator status, and make a first API call.',
    group: 'Developers',
  },
  {
    path: '/ecosystem',
    label: 'Ecosystem',
    title: `Ecosystem${SUFFIX}`,
    description: 'What exists around Hanzo Network today, each entry tagged by what its own page shows.',
    group: 'Ecosystem',
  },
  {
    path: '/governance',
    label: 'Governance',
    title: `Governance${SUFFIX}`,
    description: 'How changes to Hanzo are proposed and decided: Hanzo Improvement Proposals, voting and the DAO.',
    group: 'Ecosystem',
  },
  {
    path: '/research',
    label: 'Research',
    title: `Research${SUFFIX}`,
    description: 'The papers and improvement proposals behind Hanzo Network.',
    group: 'Resources',
  },
  {
    path: '/roadmap',
    label: 'Roadmap',
    title: `Roadmap${SUFFIX}`,
    description: 'What is live, in progress and designed on Hanzo Network, as gates rather than dates.',
    group: 'Resources',
  },
]

export const page = (path: string): Page | undefined => PAGES.find((p) => p.path === path)

/**
 * Old paths, each answered once and explicitly. Anything not here and not in PAGES is the 404.
 * - home: this site's own old pages (and /early, the removed invite gate) replace themselves with `/`;
 * - leave: the chain's own paths stay with the chain (a full-page jump, drawn outside the page frame);
 * - account: /login and /signup go to hanzo.ai's sign-in carrying the visitor's id (Away);
 * - hanzo: old hanzo.ai copy paths that still hand off to the same path on hanzo.ai.
 * A trailing `/*` matches everything below it.
 */
export type Legacy = { path: string } & (
  | { kind: 'home' }
  | { kind: 'leave'; to: string }
  | { kind: 'account' }
  | { kind: 'hanzo'; to: string }
)

export const LEGACY: readonly Legacy[] = [
  { path: '/early', kind: 'home' },
  { path: '/index', kind: 'home' },
  { path: '/home2', kind: 'home' },
  { path: '/original', kind: 'home' },
  { path: '/blockchain', kind: 'home' },
  { path: '/blockchain/*', kind: 'home' },
  { path: '/web3', kind: 'home' },
  { path: '/status', kind: 'leave', to: STATUS },
  { path: '/explorer', kind: 'leave', to: EXPLORER },
  { path: '/login', kind: 'account' },
  { path: '/signup', kind: 'account' },
  ...['/team', '/zen', '/contact', '/dashboard'].map((path) => ({ path, kind: 'hanzo' as const, to: `${HANZO}${path}` })),
]
