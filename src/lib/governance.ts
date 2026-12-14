import type { Item } from './entry'
import { entry } from './ecosystem'
import { HIPS } from './links'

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
 * Hanzo Vote and the work board are the ecosystem entries (lib/ecosystem.ts), written once there.
 * The treasury gets no AI at genesis and is funded by fees (HIP-0001). That is a design, so it is Designed and carries no figure.
 */
export const PARTS: Item[] = [
  { tag: 'Live', name: 'Hanzo Improvement Proposals', text: "The written process for changing Hanzo's standards. HIP-0000 describes it, and the HIPs site holds the proposals.", host: 'hips.hanzo.ai', href: HIPS },
  entry('Hanzo Vote'),
  entry('Work board'),
  { tag: 'Designed', name: 'DAO treasury', text: 'The DAO treasury gets no AI at genesis and is designed to be funded only by a governed share of protocol fees. The design is on Economics and is not live.', host: 'hanzo.network/economics', href: '/economics' },
]
