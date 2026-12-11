import type { Status } from './status'
import { SITE } from './links'

/** The home page's headline, once: the hero prints it and public/llms.txt carries it. */
export const HEADLINE = 'Co-create and co-own superintelligence.'

export type Foundation = {
  name: string
  tag: Status
  text: string
  /** Pages of this site that hold the detail; the first is the one public/llms.txt links. */
  links: { label: string; to: string }[]
}

/**
 * The five things the headline rests on, once: the home page draws them and a test holds public/llms.txt to the same
 * names, statuses and sentences. Each sentence repeats what a page of this site already shows, and each tag is the
 * one that page carries: nothing here is claimed for the first time.
 */
export const FOUNDATIONS: Foundation[] = [
  {
    name: 'Compute',
    tag: 'Live',
    text: 'Inference runs through one OpenAI-compatible API at api.hanzo.ai, and GPU machines are launched in the Hanzo console with an account. Bringing your own machine is in progress and earns nothing yet.',
    links: [
      { label: 'Deploy', to: '/deploy' },
      { label: 'Providers', to: '/providers' },
    ],
  },
  {
    name: 'Models',
    tag: 'Live',
    text: 'The models Hanzo serves, the open-weight Zen models among them, are read from api.hanzo.ai/v1/models when a page loads. No model count is typed into this site.',
    links: [
      { label: 'Inference', to: '/inference' },
      { label: 'Pricing', to: '/pricing' },
    ],
  },
  {
    name: 'Tools',
    tag: 'Live',
    text: "An agent connects to Hanzo's MCP server with one command, and the agents and MCP tools that sellers list publicly are read live from the marketplace.",
    links: [
      { label: 'Build', to: '/build' },
      { label: 'Marketplace', to: '/marketplace' },
    ],
  },
  {
    name: 'Independent replication',
    tag: 'Designed',
    text: "Proof of AI is designed so that ordinary CPUs check a provider's work and independent watchers can reconstruct and challenge it. None of that runs on the network yet: the watchers and an independent provider are gates on the roadmap. What is published today is a Go verifier for the matrix checks.",
    links: [
      { label: 'Proof of AI', to: '/proof-of-ai' },
      { label: 'Roadmap', to: '/roadmap' },
    ],
  },
  {
    name: 'Voluntary sharing',
    tag: 'In progress',
    text: "Nothing is shared automatically. A machine joins only when its owner links it, and it joins that organization's own fleet, not a public pool. The validator is opt-in, and the current release does not start one yet.",
    links: [{ label: 'Providers', to: '/providers' }],
  },
]

/** What "co-own" means today, in one sentence. It promises nothing a page of this site does not mark Live. */
export const CO_OWN =
  'What exists today behind "co-own" is open-weight Zen models, source code published on GitHub and a public proposal process, the Hanzo Improvement Proposals; it confers no equity, no token entitlement and no governance right unless a page of this site marks that part Live.'

/** The one line public/llms.txt carries for a foundation; a test holds the file to it. */
export const llmsLine = (f: Foundation) => `- [${f.name}](${SITE}${f.links[0].to}): ${f.tag}. ${f.text}`
