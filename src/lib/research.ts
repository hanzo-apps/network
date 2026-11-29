import type { Item } from './entry'
import { HIP_0000, HIP_0001, HIP_0024, HIP_0901, HIP_1000, HIP_1334, POAI_PDF, WHITEPAPER_PDF } from './links'

/**
 * The papers behind the network, once. Titles and dates are the papers' own (PDFs read 29 Nov 2026);
 * each sentence is from the paper's abstract. The tag says how real what the paper describes is:
 * the chain's Proof of AI rewards and the AI coin are Designed (docs/proof-of-ai.md).
 */
export const PAPERS: Item[] = [
  {
    tag: 'Designed',
    name: 'Hanzo AI Chain (AIVM): Useful-Work Mining, the Native AI Coin, and Post-Quantum Omnichain Settlement on Lux',
    meta: 'Working draft, 18 August 2026',
    text: 'Presents Hanzo Proof of AI, the useful-work consensus of the Lux A-Chain and the economic substrate of Hanzo Network.',
    host: 'papers.hanzo.ai/pdfs/hanzo-ai-chain.pdf',
    href: WHITEPAPER_PDF,
  },
  {
    tag: 'Designed',
    name: 'Proof of AI: Native Execution Proofs in the Hanzo Engine',
    meta: 'June 2026',
    text: "Checks each matrix multiplication of a model with Freivalds' algorithm instead of recomputing it, and says which parts are tested today and which are not yet live.",
    host: 'papers.hanzo.ai/pdfs/hanzo-proof-of-ai.pdf',
    href: POAI_PDF,
  },
]

/**
 * The HIPs this site rests on. The status in `meta` is the one the HIP page shows (read 29 Nov 2026);
 * the tag is how real the thing is. HIP-0001 is held at Designed: its supply differs from the whitepaper's, and no figure is printed here.
 */
export const HIP_ENTRIES: Item[] = [
  { tag: 'Live', name: 'HIP-0000: Hanzo AI Architecture & Framework', meta: 'Living, Meta', text: 'Outlines the Hanzo AI architecture and the Hanzo Improvement Proposal process.', host: 'hips.hanzo.ai', href: HIP_0000 },
  { tag: 'Designed', name: "HIP-0001: AI Token - Hanzo's Native Currency", meta: 'Final, Standards Track', text: "Defines the AI token, Hanzo's native currency. Its supply differs from the whitepaper's design, and neither is live.", host: 'hips.hanzo.ai', href: HIP_0001 },
  { tag: 'Live', name: 'HIP-0024: Hanzo Sovereign L1 Chain Architecture', meta: 'Final, Standards Track', text: 'Hanzo operates as a sovereign L1 chain with its own independent validator set.', host: 'hips.hanzo.ai', href: HIP_0024 },
  { tag: 'Designed', name: 'HIP-0901: Proof of AI (PoAI) - Native Execution Proofs, Canonical Contract & Operator-LLM Governance', meta: 'Draft, Standards Track', text: 'Specifies a proof built into the Hanzo engine so an operator cannot be paid for AI work it did not perform.', host: 'hips.hanzo.ai', href: HIP_0901 },
  { tag: 'In progress', name: 'HIP-1000: Author - A Royalty Bound to a Repository', meta: 'Final, Standards Track', text: 'An author proves control of a repository, and every org that deploys a project built from it generates a royalty against its own metered spend.', host: 'hips.hanzo.ai', href: HIP_1000 },
  { tag: 'In progress', name: 'HIP-1334: Research - The Unified Research Runtime', meta: 'Draft, Standards Track', text: 'Records research (training, evaluation, benchmarks) as five objects: Dataset, Artifact, Run, Evaluation and Claim.', host: 'hips.hanzo.ai', href: HIP_1334 },
]

export const ITEMS = [...PAPERS, ...HIP_ENTRIES]
