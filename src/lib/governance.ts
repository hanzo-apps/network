import type { Item } from './entry'
import { HIPS, VOTE, WORK } from './links'

/** The HIP lifecycle, in the words of HIP-0000 (a Living Meta proposal, read 29 Nov 2026). */
export const STAGES = [
  { name: 'Idea', text: 'Community discussion and refinement.' },
  { name: 'Draft', text: 'Formal proposal creation.' },
  { name: 'Review', text: 'Technical and community review.' },
  { name: 'Last Call', text: 'Final review period (14 days).' },
  { name: 'Final', text: 'Accepted and ready for implementation.' },
  { name: 'Superseded', text: 'Replaced by newer proposal.' },
]

/** Proposal types and roles, as HIP-0000 lists them. */
export const TYPES = [
  { name: 'Standards Track', text: 'Technical specifications.' },
  { name: 'Meta', text: 'Process and governance.' },
  { name: 'Informational', text: 'Best practices and guidelines.' },
]

export const ROLES = [
  { name: 'Authors', text: 'Propose and maintain HIPs.' },
  { name: 'Editors', text: 'Review and merge proposals.' },
  { name: 'Implementers', text: 'Build HIP specifications.' },
  { name: 'Community', text: 'Provide feedback and consensus.' },
]

/** How HIP-0000 says a decision is made. */
export const DECISION = 'Rough consensus. Technical merit is the primary consideration, and the community gives input through forums and discussions.'

/**
 * The parts of governance, once: /governance draws them and a test holds public/llms.txt to them.
 * Each tag is what the page showed when it was read on 29 Nov 2026: hanzo.vote says no address is on record
 * for the Governor; work.hanzo.network shows no open task in any of its six areas.
 * The treasury is part of the supply design (docs/proof-of-ai.md), so it is Designed and carries no figure.
 */
export const PARTS: Item[] = [
  { tag: 'Live', name: 'Hanzo Improvement Proposals', text: "The written process for changing Hanzo's standards. HIP-0000 describes it, and the HIPs site holds the proposals.", host: 'hips.hanzo.ai', href: HIPS },
  { tag: 'In progress', name: 'Hanzo Vote', text: 'A governance dashboard. It says no address is on record for the Governor.', host: 'hanzo.vote', href: VOTE },
  { tag: 'Designed', name: 'Work board', text: 'A DAO work board for goals and bounties. The board is up and shows no open tasks.', host: 'work.hanzo.network', href: WORK },
  { tag: 'Designed', name: 'DAO treasury', text: 'The supply design sets part of the supply aside for a DAO treasury. The design is on Economics and is not live.', host: 'hanzo.network/economics', href: '/economics' },
]
