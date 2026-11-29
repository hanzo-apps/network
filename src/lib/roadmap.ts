import type { Status } from './status'
import { EXPLORER, GO_VERIFIER, MODELS_URL, WHITEPAPER_PDF } from './links'

export type Item = {
  /** Short label above the title ("Running today", "Phase 0"). */
  label: string
  title: string
  tag: Status
  text: string
  /** What must pass before it counts. Empty for a Live item: nothing is waiting on it. */
  gates: string[]
  source: { name: string; href: string }
  also?: { name: string; href: string }
}

/** The tests in the published Go verifier (luxfi/crypto, poi), counted once: the roadmap and /proof-of-ai both say it. */
export const GO_VERIFIER_TESTS = 22

/** What runs today. Each is read live somewhere on this site. */
export const RUNNING: Item[] = [
  { label: 'Running today', title: 'The Hanzo chain', tag: 'Live', text: 'Mainnet answers on chain RPC; the home page reads its block height.', gates: [], source: { name: 'Explorer', href: EXPLORER } },
  { label: 'Running today', title: 'The OpenAI-compatible API and model catalog', tag: 'Live', text: 'api.hanzo.ai serves chat and the model catalog that /pricing lists.', gates: [], source: { name: 'Model catalog', href: MODELS_URL } },
]

/** Proof of AI activation, in the whitepaper's order. Gates are its words, shortened; no dates. */
export const GATED: Item[] = [
  {
    label: 'Phase 0',
    title: 'Arithmetic and wire freeze',
    tag: 'In progress',
    text: `Freeze the field, formats and challenge rules. A Go verifier for the matrix checks is published, with ${GO_VERIFIER_TESTS} tests.`,
    gates: [
      'Field, serialization, domain tags, accumulator and overflow rules, graph operations and challenge derivation frozen.',
      'Byte-identical CPU and GPU vectors for every activated operation.',
      'A production Zen model emits the complete integer graph and transcript on its normal path.',
      'A-Chain job, commitment, nullifier, receipt and root formats frozen, with the A-to-Z settlement statement.',
    ],
    source: { name: 'Whitepaper, section 10.1', href: WHITEPAPER_PDF },
    also: { name: 'Go verifier', href: GO_VERIFIER },
  },
  {
    label: 'Phase 1',
    title: 'Exact replay and shadow proofs',
    tag: 'Designed',
    text: 'Small jobs are replayed exactly. Larger jobs produce shadow evidence, which has no mint authority.',
    gates: ['Proof-capture overhead, CPU validation cost, transcript size, data availability, challenge latency and cross-backend divergence measured under production load.'],
    source: { name: 'Whitepaper, section 10.2', href: WHITEPAPER_PDF },
  },
  {
    label: 'Phase 2',
    title: 'Optimistic Proof of AI',
    tag: 'Designed',
    text: 'Optimistic proof authority activates only after every gate below passes.',
    gates: [
      'Honest CPU and GPU commitments agree byte for byte.',
      'Fabricated operations are objectively caught and honest work is never falsely rejected.',
      'Independent watchers can reconstruct and challenge all committed data.',
      'No receipt authorizes irreversible issuance before challenge finality.',
      'Metering and anti-self-dealing rules withstand adversarial tests.',
      'One global nullifier and one halving allowance stay correct across reorganization and failure.',
      'A receipt is checkpointed through the fail-closed Z-Chain path and consumed exactly once by at least two destination environments.',
    ],
    source: { name: 'Whitepaper, section 10.3', href: WHITEPAPER_PDF },
  },
  {
    label: 'Phase 3',
    title: 'Cloud-provider pilot',
    tag: 'Designed',
    text: 'One existing cloud scheduler and one independent provider run the same job adapter.',
    gates: [
      'Proof capture adds acceptable cost to ordinary paid inference or training.',
      'CPU validators do not repeat the full GPU workload.',
      'Confidential jobs fail closed when TEE collateral is stale.',
      'Customer privacy and authorization are preserved.',
    ],
    source: { name: 'Whitepaper, section 10.4', href: WHITEPAPER_PDF },
  },
  {
    label: 'Phase 4',
    title: 'Succinct-proof authority',
    tag: 'Designed',
    text: 'P3Q replaces the optimistic path as the Z-Chain settlement rollup. Until then Z-Chain only checkpoints an already-final A-Chain receipt root.',
    gates: [
      'The exact Proof of AI AIR, its parameters and the recursive batch policy are complete.',
      'A-to-Z state-transition binding, the verifier and node integration are complete, within resource bounds.',
      'Audits are complete and the protocol is activated.',
      'Shadow parity with the already active policy: P3Q accepts exactly the same finalized receipt transitions.',
    ],
    source: { name: 'Whitepaper, section 10.5', href: WHITEPAPER_PDF },
  },
  {
    label: 'Governance',
    title: 'Monetary activation',
    tag: 'Designed',
    text: 'Mining and the supply policy stay off until governance fixes the parameters.',
    gates: [
      'Governance fixes the genesis DAO address and controls, the activation height, the halving interval, the miner and validator split, reward normalization, per-epoch caps, the fee-burn fraction and the emergency back-off policy.',
      'The halving interval and the reward formula are fixed before activation, keyed to finalized A-Chain height.',
    ],
    source: { name: 'Whitepaper, section 10.6', href: WHITEPAPER_PDF },
  },
]
