import type { Status } from './status'
import { HIP_0005, HIP_0084, HIP_0085, HIP_0086, HIP_0088, HIP_0098 } from './links'

export type SecurityHip = {
  id: string
  title: string
  /** What the HIP says about its implementation, in its words; empty when it says nothing. */
  implementation: string
  /** Ours: In progress when the HIP reports an implementation (shipped or partial) we have not confirmed on this chain; Designed when it reports none. */
  tag: Status
  href: string
  /** Ours, when a public source says more than the HIP's own field. */
  note?: string
}

/** The security HIPs that concern the chain, its keys and its transport. Read from hanzoskills.com/skills/hip-XXXX/SKILL.md on 29 Nov 2026. */
export const SECURITY_HIPS: SecurityHip[] = [
  { id: 'HIP-0005', title: 'Post-Quantum Security for AI Infrastructure', implementation: 'Rust partial, Go partial', tag: 'In progress', href: HIP_0005 },
  { id: 'HIP-0084', title: 'Pulsar-M: Threshold ML-DSA DKG and Signing', implementation: 'Go partial', tag: 'In progress', href: HIP_0084 },
  { id: 'HIP-0085', title: 'Wallet PQ Account Type (ML-DSA-65 native, 48-byte AccountID)', implementation: 'Go shipped', tag: 'In progress', href: HIP_0085 },
  { id: 'HIP-0086', title: 'TxAuthEnvelope (typed PQ transaction signing)', implementation: 'Go shipped', tag: 'In progress', href: HIP_0086 },
  { id: 'HIP-0088', title: 'Session KEM (ML-KEM-768/1024 for P2P)', implementation: 'Go shipped, Rust none', tag: 'In progress', href: HIP_0088, note: 'The HIP says Rust none. The Rust validator in hanzoai/node has an ML-KEM-768 session in vendor/lux-node/src/pq.rs, so that field is the HIP\'s own wording, not ours.' },
  { id: 'HIP-0098', title: 'Governance and Upgrade Keys (ML-DSA-87 / SLH-DSA cold roots)', implementation: '', tag: 'Designed', href: HIP_0098 },
]
